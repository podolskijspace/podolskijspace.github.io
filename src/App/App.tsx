import { Router } from "~/Router/Router";
import { Providers } from "./Providers/Providers";
import { AuthPopover } from "./AuthPopover/AuthPopover";
import { SessionInitializer } from "./SessionInitializer/SessionInitializer";
import { ApiInterceptor } from "./ApiInterceptor/ApiInterceptor";
import { Notifications } from "./Notifications/Notifications";

export function App() {
  return (
    <Providers>
      <SessionInitializer>
        <ApiInterceptor />
        <Notifications />
        <Router />
        <AuthPopover />
      </SessionInitializer>
    </Providers>
  );
}
