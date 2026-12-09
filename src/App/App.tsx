import { Router } from "~/Router/Router";
import { Providers } from "./Providers/Providers";
import { AuthPopover } from "./AuthPopover/AuthPopover";
import { SessionInitializer } from "./SessionInitializer/SessionInitializer";

export function App() {
  return (
    <Providers>
      <SessionInitializer>
        <Router />
        <AuthPopover />
      </SessionInitializer>
    </Providers>
  );
}
