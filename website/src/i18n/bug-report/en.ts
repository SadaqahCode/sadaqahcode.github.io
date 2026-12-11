import { reportFormEn } from "@/i18n/report-form/en";

export const bugReportEn = {
  ...reportFormEn,
  metaTitle: "Bug Report — Muslim Launcher",
  metaDescription: "Report unexpected behavior or a problem in Muslim Launcher.",
  title: "Bug Report",
  intro:
    "Thank you for helping improve Muslim Launcher. Please include enough detail for us to understand and reproduce the issue.",
  formLabel: "Bug report",
  appAndDevice: "App and device",
  issueDetails: "Issue details",
  supportingInformation: "Supporting information",
  fields: {
    appVersion: { label: "App version", placeholder: "e.g. 0.26.33" },
    androidVersion: { label: "Android version", placeholder: "e.g. Android 15" },
    device: {
      label: "Device manufacturer and model",
      placeholder: "e.g. Samsung Galaxy A55",
    },
    appLanguage: { label: "App language", placeholder: "e.g. English" },
    affectedFeature: {
      label: "Affected feature",
      placeholder: "e.g. Home screen, App drawer, Ibadah Mode",
    },
    description: {
      label: "Describe the issue",
      hint: "What happened, and what did you expect to happen instead?",
    },
    reproduction: {
      label: "Steps to reproduce",
      hint: "Describe how to reproduce the issue, if known.",
    },
    frequency: {
      label: "How often does this happen?",
      placeholder: "Select frequency",
      options: {
        "Every time": "Every time",
        "Sometimes": "Sometimes",
        "Only once": "Only once",
        "Not sure": "Not sure",
      },
    },
    attachments: {
      ...reportFormEn.attachments,
      label: "Screenshots or screen recordings",
      limits:
        "JPEG and PNG images are compressed on your device when possible. Limit: {imageMax} MB per image and {totalMax} MB for all attachments combined, including video.",
      feedback: {
        ...reportFormEn.attachments.feedback,
        unsupportedType: "“{file}” was left out. Choose an image or a video.",
      },
    },
    additionalContext: {
      label: "Additional information",
      hint: "Anything else that may help us investigate the issue.",
    },
  },
  submit: "Submit bug report",
};

export type BugReportCopy = typeof bugReportEn;
