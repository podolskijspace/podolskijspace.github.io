import { createPortal } from "react-dom";
import { useNotificationStore } from "~/stores/notificationStore";
import { Toast } from "./Toast/Toast";
import styles from "./Notifications.module.css";

export function Notifications() {
  const notifications = useNotificationStore((state) => state.notifications);

  const removeNotification = useNotificationStore(
    (state) => state.removeNotification,
  );

  return (
    notifications.length > 0 &&
    createPortal(
      <div className={styles.container}>
        {notifications.map(({ id, ...notification }) => (
          <Toast
            key={id}
            {...notification}
            id={id}
            onClose={removeNotification}
          />
        ))}
      </div>,
      document.body,
    )
  );
}
