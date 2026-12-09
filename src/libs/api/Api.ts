type RequestOptions = RequestInit & { handleUnauthorized?: boolean };

type ResponseInterceptor = (
  response: Response,
  context: { url: RequestInfo | URL; options: RequestOptions },
) => void | Promise<void>;

export class Api {
  private readonly interceptors = new Set<ResponseInterceptor>();

  registerInterceptor(interceptor: ResponseInterceptor) {
    this.interceptors.add(interceptor);
    return () => {
      this.interceptors.delete(interceptor);
    };
  }

  async request(
    url: RequestInfo | URL,
    { handleUnauthorized = true, ...options }: RequestOptions = {},
  ): Promise<Response> {
    const response = await fetch(url, { credentials: "include", ...options });
    await Promise.all(
      [...this.interceptors].map(async (interceptor) =>
        interceptor(response, {
          url,
          options: { ...options, handleUnauthorized },
        }),
      ),
    );
    return response;
  }
}

export const api = new Api();
