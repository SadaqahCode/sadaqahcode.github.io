import { reportFormEn } from "@/i18n/report-form/en";

export const contentCorrectionEn = {
  ...reportFormEn,
  metaTitle: "Content Correction — Muslim Launcher",
  metaDescription:
    "Report incorrect or inaccurate content, translations, transliterations, or references.",
  title: "Content Correction",
  intro:
    "Thank you for helping improve the accuracy of Muslim Launcher. Please provide the affected content and, where possible, a reliable source or reference supporting the correction.",
  formLabel: "Content correction",
  contributorCredit: {
    ...reportFormEn.contributorCredit,
    recommendation: "If you’re familiar with GitHub, we recommend submitting your correction there.",
    description: "Corrections sent through the web form are excluded from the contributors list.",
  },
  affectedContent: "Affected content",
  correctionDetails: "Correction details",
  supportingInformation: "Supporting information",
  fields: {
    appVersion: { label: "App version", placeholder: "e.g. 0.26.33" },
    contentType: {
      label: "Content type",
      placeholder: "Select content type",
      options: {
        "Arabic text": "Arabic text",
        Translation: "Translation",
        Transliteration: "Transliteration",
        "Islamic reference": "Islamic reference",
        "Application text": "Application text",
        Other: "Other",
      },
    },
    language: { label: "Affected language", placeholder: "e.g. Arabic, Indonesian, English" },
    affectedContent: {
      label: "Where is the content located?",
      placeholder: "e.g. Daily adhkar, Ibadah Mode, Settings",
    },
    currentContent: {
      label: "Current content",
      hint: "Provide the text or content currently displayed in Muslim Launcher.",
    },
    suggestedCorrection: {
      label: "Suggested correction",
      hint: "Provide the corrected text or content, if known.",
    },
    explanation: {
      label: "Reason for correction",
      hint: "Explain why the current content may be incorrect, inaccurate, or misleading.",
    },
    references: {
      label: "Sources or references",
      hint: "Provide relevant sources, publications, or references supporting the correction, if available.",
    },
    attachments: {
      ...reportFormEn.attachments,
      label: "Screenshots",
      hint: "Attach relevant screenshots. Remove personal or sensitive information before uploading.",
    },
    additionalContext: { label: "Additional information" },
  },
  submission: {
    ...reportFormEn.submission,
    sending: "Submitting your correction…",
    success: "Your correction was submitted to GitHub.",
    successWithIssue: "Your correction was submitted to GitHub as issue #{id}.",
  },
  submit: "Submit correction",
};

export type ContentCorrectionCopy = typeof contentCorrectionEn;
