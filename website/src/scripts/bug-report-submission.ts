interface SubmissionCopy {
  sending: string;
  success: string;
  successWithIssue: string;
  verificationRejected: string;
  failed: string;
  unconfirmed: string;
}

interface SubmissionResponse {
  success?: boolean;
  code?: string;
  data?: { id?: string | number };
}

export function setupBugReportSubmission(
  form: HTMLFormElement,
  submit: HTMLButtonElement,
  status: HTMLElement,
  copy: SubmissionCopy,
  refreshVerification: () => void,
) {
  function showResult(state: "pending" | "success" | "error", message: string) {
    status.dataset.result = state;
    status.textContent = message;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submit.disabled) return;

    const body = new FormData(form);
    if (!body.get("cf-turnstile-response")) {
      showResult("error", copy.verificationRejected);
      refreshVerification();
      return;
    }

    const fieldsets = form.querySelectorAll<HTMLFieldSetElement>("fieldset:not([disabled])");
    for (const fieldset of fieldsets) fieldset.disabled = true;
    submit.disabled = true;
    submit.setAttribute("aria-busy", "true");
    showResult("pending", copy.sending);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
      });
      const result: SubmissionResponse | null = await response.json();

      if (response.ok && result?.success === true) {
        const issue = result.data?.id;
        const message =
          typeof issue === "string" || typeof issue === "number"
            ? copy.successWithIssue.replace("{id}", () => String(issue))
            : copy.success;
        form.reset();
        showResult("success", message);
      } else if (result?.code === "TURNSTILE_REJECTED") {
        showResult("error", copy.verificationRejected);
      } else {
        showResult("error", result?.success === false ? copy.failed : copy.unconfirmed);
      }
    } catch {
      showResult("error", copy.unconfirmed);
    } finally {
      for (const fieldset of fieldsets) fieldset.disabled = false;
      submit.removeAttribute("aria-busy");
      refreshVerification();
    }
  });
}
