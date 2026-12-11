export const reportFormEn = {
  requiredLabel: "Required",
  optionalLabel: "Optional",
  contributorCredit: {
    heading: "Contributor credit",
    recommendation: "If you’re familiar with GitHub, we recommend reporting bugs there.",
    description: "Web bug reports are excluded from the contributors list.",
    action: "Report on GitHub",
  },
  attachments: {
    previewLabel: "Selected attachments",
    hint: "Remove personal or sensitive information before attaching files.",
    limits:
      "JPEG and PNG images are compressed on your device when possible. Limit: {imageMax} MB per image and {totalMax} MB for all attachments combined.",
    feedback: {
      processing: "Preparing attachments…",
      unsupportedType: "“{file}” was left out. Choose an image.",
      imageTooLarge:
        "“{file}” was left out because it still exceeds {imageMax} MB. Try a smaller image.",
      totalTooLarge:
        "“{file}” was left out because it would put your attachments over {totalMax} MB. Try a smaller file or choose fewer attachments.",
      ready: "Attachments ready ({size} MB total).",
      selectionFailed: "Your attachments could not be prepared. Try selecting them again.",
    },
  },
  verification: {
    checking: "Verifying your browser…",
    verified: "Verification complete.",
    failed: "Verification failed. Try again or report on GitHub.",
    expired: "Verification expired. Please verify again.",
    unsupported: "Verification is unavailable in this browser. Report on GitHub instead.",
    retry: "Retry verification",
  },
  submission: {
    sending: "Submitting your bug report…",
    success: "Your bug report was submitted to GitHub.",
    successWithIssue: "Your bug report was submitted to GitHub as issue #{id}.",
    verificationRejected:
      "Your report couldn’t be verified. Once verification completes, try submitting again.",
    failed: "Your report couldn’t be submitted. Try again or report on GitHub.",
    unconfirmed:
      "We couldn’t confirm whether your report was submitted. Check GitHub before trying again.",
  },
};

export type ReportFormCopy = typeof reportFormEn;
