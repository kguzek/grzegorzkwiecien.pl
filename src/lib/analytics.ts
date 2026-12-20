declare global {
  interface Window {
    umami?: {
      track: (
        event: string,
        data: Record<string, string>,
      ) => void | Promise<unknown>;
    };
  }
}

export function trackUnavailableAction(action: "contact-form-submit") {
  const data = {
    action,
    locale: document.documentElement.lang,
    path: window.location.pathname,
  };
  const send = async () => {
    try {
      const analytics = window.umami;
      if (typeof analytics?.track === "function") {
        await analytics.track("backend-action-unavailable", data);
      }
    } catch {
      // Analytics must not interfere with the submission notice.
    }
  };

  if (typeof window.umami?.track === "function") {
    void send();
  } else {
    document
      .getElementById("umami-tracker")
      ?.addEventListener("load", () => void send(), {
        once: true,
      });
  }
}
