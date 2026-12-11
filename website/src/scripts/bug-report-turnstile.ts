const scriptUrl = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

interface Turnstile {
  render(
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      language: string;
      size: "normal" | "compact";
      theme: "auto" | "light" | "dark";
      retry: "never";
      "refresh-expired": "never";
      "refresh-timeout": "never";
      callback: () => void;
      "error-callback": () => boolean;
      "expired-callback": () => void;
      "timeout-callback": () => void;
      "unsupported-callback": () => void;
    },
  ): string;
  reset(widgetId: string): void;
}

interface VerificationCopy {
  checking: string;
  verified: string;
  failed: string;
  expired: string;
  unsupported: string;
}

async function loadTurnstile(): Promise<Turnstile> {
  const browser = window as Window & { turnstile?: Turnstile };
  if (browser.turnstile) return browser.turnstile;

  const script = document.createElement("script");
  script.src = scriptUrl;
  script.async = true;

  try {
    await new Promise<void>((resolve, reject) => {
      script.addEventListener("load", () => resolve(), { once: true });
      script.addEventListener("error", () => reject(new Error("Turnstile failed to load")), {
        once: true,
      });
      document.head.append(script);
    });
    if (browser.turnstile) return browser.turnstile;
    throw new Error("Turnstile API unavailable");
  } catch (error) {
    script.remove();
    throw error;
  }
}

export function setupBugReportTurnstile(
  widget: HTMLElement,
  status: HTMLElement,
  retry: HTMLButtonElement,
  submit: HTMLButtonElement,
  siteKey: string,
  action: string,
  copy: VerificationCopy,
) {
  let widgetId: string | undefined;

  function showStatus(message: string, { canRetry = false, verified = false } = {}) {
    status.textContent = message;
    retry.hidden = !canRetry;
    submit.disabled = !verified || submit.getAttribute("aria-busy") === "true";
  }

  async function verify() {
    showStatus(copy.checking);
    try {
      const turnstile = await loadTurnstile();
      if (widgetId !== undefined) {
        turnstile.reset(widgetId);
        return;
      }

      const { lang, dataset } = document.documentElement;
      const theme = dataset.theme === "dark" || dataset.theme === "light" ? dataset.theme : "auto";
      widgetId = turnstile.render(widget, {
        sitekey: siteKey,
        action,
        language: lang || "auto",
        size: widget.clientWidth < 300 ? "compact" : "normal",
        theme,
        retry: "never",
        "refresh-expired": "never",
        "refresh-timeout": "never",
        callback: () => showStatus(copy.verified, { verified: true }),
        "error-callback": () => {
          showStatus(copy.failed, { canRetry: true });
          return true;
        },
        "expired-callback": () => showStatus(copy.expired, { canRetry: true }),
        "timeout-callback": () => showStatus(copy.failed, { canRetry: true }),
        "unsupported-callback": () => showStatus(copy.unsupported),
      });
    } catch {
      showStatus(copy.failed, { canRetry: true });
    }
  }

  retry.addEventListener("click", verify);
  void verify();
  return verify;
}
