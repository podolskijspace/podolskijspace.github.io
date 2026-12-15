import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import { useUserStore } from "~/stores/userStore";
import { api } from "~/libs/api/Api";
import { flushSync } from "react-dom";
import { resetSessionQueries } from "~/tasks/resetSessionQueries";
import { useNotificationStore } from "~/stores/notificationStore";

const { addNotification } = useNotificationStore.getState();

export const usePresenter = () => {
  const navigate = useNavigate();
  // Несколько запросов могут вернуть 401: очищаем сессию и уведомляем только один раз.
  const handled = useRef(false);

  useEffect(() => {
    // После нового входа разрешаем обработку 401 для новой сессии.
    // Очистка пользователя до null не сбрасывает защиту от повторных ответов.
    const unsubscribe = useUserStore.subscribe((state, previous) => {
      if (state.user && state.user !== previous.user) handled.current = false;
    });
    const unregister = api.registerInterceptor(
      async (response, { options }) => {
        // Например, для /auth/me отсутствие сессии нормально: обработка отключена.
        if (response.status !== 401 || !options.handleUnauthorized) return;

        // Перенаправляем и при повторном входе гостя на защищённую страницу.
        // Завершаем переход до сброса кэша, чтобы избранное уже размонтировалось.
        flushSync(() => navigate("/", { replace: true }));

        if (!handled.current) {
          // Устанавливаем флаг до await, чтобы параллельный ответ не начал обработку снова.
          handled.current = true;
          const { user, setUser } = useUserStore.getState();
          setUser(null);
          await resetSessionQueries();
          addNotification({
            view: "error",
            message: user
              ? "Сессия истекла. Войдите снова."
              : "Вы не авторизованы, войдите в аккаунт",
          });
        }
        // Останавливаем каждый неуспешный запрос, даже если уведомление уже показали.
        // По status задача распознаёт 401 и не показывает второе уведомление.
        throw Object.assign(new Error("Требуется авторизация."), {
          status: 401,
        });
      },
    );
    return () => {
      // Убираем обе регистрации, чтобы при повторном запуске эффекта не было дублей.
      unregister();
      unsubscribe();
    };
  }, [navigate]);
};
