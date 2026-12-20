declare global {
  interface Window {
    umami?: {
      track: (event: string, data: Record<string, string>) => void;
    };
  }
}

export function trackUnavailableAction(action: "contact-form-submit") {
  const data = {
    action,
    locale: document.documentElement.lang,
    path: window.location.pathname,
  };
  const send = () => window.umami?.track("backend-action-unavailable", data);

  if (window.umami) {
    send();
  } else {
    document.getElementById("umami")?.addEventListener("load", send, {
      once: true,
    });
  }
}
