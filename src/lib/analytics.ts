declare global {
  interface Window {
    umami?: {
      track: (event: string, data: Record<string, string>) => void;
    };
  }
}

export function trackUnavailableAction(action: "contact-form-submit") {
  window.umami?.track("backend-action-unavailable", {
    action,
    locale: document.documentElement.lang,
    path: window.location.pathname,
  });
}
