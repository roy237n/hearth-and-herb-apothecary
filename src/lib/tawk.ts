import { toast } from "sonner";

type TawkApi = {
  maximize?: () => void;
  onLoad?: () => void;
};

declare global {
  interface Window {
    Tawk_API?: TawkApi;
  }
}

/** Use the same Tawk widget as the site's native Tawk launcher. */
export function openTawkChat() {
  const api = window.Tawk_API ?? (window.Tawk_API = {});
  if (api.maximize) {
    api.maximize();
    return;
  }
  const previousOnLoad = api.onLoad;
  api.onLoad = () => {
    previousOnLoad?.();
    api.maximize?.();
    api.onLoad = previousOnLoad ?? (() => {});
  };
  toast.info("Chat is connecting. If it doesn't open, please contact us by WhatsApp or email.");
}