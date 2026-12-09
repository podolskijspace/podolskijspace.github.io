import { Router } from "~/Router/Router";
import { Providers } from "./Providers/Providers";
import { AuthPopover } from "./AuthPopover/AuthPopover";

export function App() {
  return (
    <Providers>
      <Router />
      <AuthPopover />
    </Providers>
  );
}
