import { Router } from "~/Router/Router";
import { Providers } from "./Providers/Providers";
import { AuthPopover } from "./AuthPopover/AuthPopover";
import { SessionInitializer } from "./SessionInitializer/SessionInitializer";
import { usePresenter } from "./logic";

export function App() {
  usePresenter();

  return (
    <Providers>
      <SessionInitializer>
        <Router />
        <AuthPopover />
      </SessionInitializer>
    </Providers>
  );
}
