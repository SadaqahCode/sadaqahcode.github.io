import { reportFormEn } from "./en";
import type { ReportField, ReportGroup } from "./types";

interface ReportDefinition {
  title: string;
  description: string;
  intro: string[];
  submit: string;
  groups: ReportGroup[];
}

const appVersion = {
  kind: "text", name: "app_version", label: "App version", placeholder: "e.g. 0.26.33", required: true,
} satisfies ReportField;

const devices = [
  appVersion,
  { kind: "text", name: "android_version", label: "Android version", placeholder: "e.g. Android 15", required: true },
  { kind: "text", name: "device", label: "Device manufacturer and model", placeholder: "e.g. Samsung Galaxy A55", required: true },
] satisfies ReportField[];

const country = {
  kind: "text", name: "country", label: "Country", placeholder: "e.g. Indonesia", required: true,
} satisfies ReportField;

const provider = {
  kind: "text",
  name: "provider",
  label: "Selected provider",
  hint: "Enter the selected prayer times or Hijri calendar provider, if relevant.",
} satisfies ReportField;

const description = {
  kind: "textarea", name: "description", label: "Describe the issue",
  hint: "Explain what happened or what appears to be incorrect.", required: true,
} satisfies ReportField;

const errorDetails = {
  kind: "textarea", name: "error_details", label: "Error message or error code",
  hint: "Provide any error message displayed by Muslim Launcher, if applicable.",
} satisfies ReportField;

const screenshots = {
  ...reportFormEn.attachments,
  kind: "attachments",
  name: "attachments",
  label: "Screenshots",
  accept: "image/*",
  hint: "Attach relevant screenshots. Remove personal or sensitive information before uploading.",
} satisfies ReportField;

const additionalContext = {
  kind: "textarea", name: "additional_context", label: "Additional information",
} satisfies ReportField;

function options(...values: string[]) {
  return Object.fromEntries(values.map((value) => [value, value]));
}

function issueType(...values: string[]) {
  return {
    kind: "select", name: "issue_type", label: "Issue type",
    placeholder: "Select issue type", required: true, options: options(...values),
  } satisfies ReportField;
}

const frequency = {
  kind: "select",
  name: "frequency",
  label: "How often does this happen?",
  placeholder: "Select frequency",
  required: true,
  options: options("Every time", "Sometimes", "Only once", "Not sure"),
} satisfies ReportField;

const dateDifference = "A difference between two sources does not necessarily indicate an error. Please provide the relevant details to help us investigate.";
const prayerTimesPlaceholder = "Fajr:\nSunrise:\nDhuhr:\nAsr:\nMaghrib:\nIsha:";

export const reportRequestsEn = {
  "crash-report": {
    title: "Crash Report",
    description: "Report an unexpected crash or app closing.",
    intro: [
      "Thank you for reporting a crash in Muslim Launcher. Please provide as much information as possible to help us identify the cause.",
    ],
    submit: "Submit crash report",
    groups: [
      {
        legend: "App and device",
        grid: true,
        fields: [
          ...devices,
          { kind: "text", name: "app_language", label: "App language", placeholder: "e.g. English" },
        ],
      },
      {
        legend: "Crash details",
        fields: [
          { ...description, label: "Describe the crash", hint: "What were you doing immediately before the app crashed?" },
          {
            kind: "textarea", name: "reproduction", label: "Steps to reproduce",
            hint: "Describe how to reproduce the crash, if known.", placeholder: "1.\n2.\n3.",
          },
          { ...frequency, label: "How often does the crash occur?" },
          {
            kind: "select", name: "recovery", label: "Can you reopen Muslim Launcher after the crash?",
            placeholder: "Select recovery status", required: true,
            options: options(
              "Yes, the app works normally",
              "Yes, but it crashes again",
              "No, the app cannot be opened",
              "Not sure",
            ),
          },
        ],
      },
      {
        legend: "Supporting information",
        fields: [
          {
            kind: "textarea", name: "crash_logs", label: "Crash logs or stack trace", monospace: true,
            hint: "If available, paste the relevant crash logs or stack trace. Remove any personal or sensitive information before submitting.",
          },
          {
            ...screenshots,
            label: "Screenshots or screen recordings",
            accept: "image/*,video/*",
            hint: "Attach any relevant screenshots or recordings. Remove personal or sensitive information before uploading.",
            limits: "JPEG and PNG images are compressed on your device when possible. Limit: {imageMax} MB per image and {totalMax} MB for all attachments combined, including video.",
            feedback: {
              ...screenshots.feedback,
              unsupportedType: "“{file}” was left out. Choose an image or a video.",
            },
          },
          { ...additionalContext, hint: "Anything else that may help us investigate the crash." },
        ],
      },
    ],
  },
  hijri: {
    title: "Hijri Calendar Issue",
    description: "Report missing, incorrect, or unexpected Hijri calendar dates.",
    intro: [
      "Thank you for reporting a Hijri calendar issue.",
      "Hijri dates may vary depending on calendar providers, calculation methods, moon sightings, and local Islamic authorities.",
      dateDifference,
    ],
    submit: "Submit Hijri calendar issue",
    groups: [
      {
        legend: "App and calendar settings",
        grid: true,
        fields: [
          appVersion,
          issueType(
            "Incorrect Hijri date", "Missing Hijri date", "Unable to retrieve Hijri calendar data",
            "Hijri date not updated", "Other",
          ),
          country,
          { kind: "text", name: "region", label: "City or region", placeholder: "e.g. Central Java" },
          {
            ...provider, label: "Hijri calendar provider", required: true,
            hint: "Enter the provider currently selected in Muslim Launcher.",
          },
          {
            kind: "text", name: "calendar_method", label: "Calendar method",
            hint: "Enter the selected calendar method, if applicable.",
          },
        ],
      },
      {
        legend: "Affected dates",
        fields: [
          {
            kind: "text", name: "gregorian_date", label: "Affected Gregorian date or date range",
            placeholder: "e.g. 2026-12-11", required: true,
          },
          {
            kind: "text", name: "displayed_date", label: "Hijri date displayed in Muslim Launcher",
            placeholder: "e.g. 1 Rajab 1448 AH",
          },
          {
            kind: "text", name: "expected_date", label: "Expected Hijri date",
            hint: "Provide the expected Hijri date, if known.",
          },
          {
            kind: "textarea", name: "references", label: "Reference or comparison source",
            hint: "Provide the source of the expected Hijri date, such as an official calendar, moon sighting announcement, Islamic authority, or website.",
          },
        ],
      },
      {
        legend: "Issue details",
        fields: [
          description,
          errorDetails,
          {
            ...screenshots,
            hint: "Attach relevant screenshots, preferably showing the Hijri date and selected provider. Remove sensitive information before uploading.",
          },
          additionalContext,
        ],
      },
    ],
  },
  "language-request": {
    title: "Language Request",
    description: "Request support for a new language in Muslim Launcher.",
    intro: [
      "Thank you for helping make Muslim Launcher accessible to more people.",
      "Please provide information about the requested language.",
    ],
    submit: "Submit language request",
    groups: [
      {
        legend: "Requested language",
        grid: true,
        fields: [
          { kind: "text", name: "language_name", label: "Language name", placeholder: "e.g. Turkish", required: true },
          { kind: "text", name: "native_name", label: "Native language name", placeholder: "e.g. Türkçe" },
          {
            kind: "text", name: "language_code", label: "Language code",
            hint: "ISO language code, if known.", placeholder: "e.g. tr",
          },
          {
            kind: "text", name: "country_region", label: "Country or region",
            hint: "Where is this language or language variant commonly used?", placeholder: "e.g. Türkiye",
          },
        ],
      },
      {
        legend: "Supporting information",
        fields: [
          {
            kind: "textarea", name: "language_considerations", label: "Language-specific considerations", dir: "auto",
            hint: "Describe any relevant regional variations, writing systems, terminology, or transliteration conventions.",
          },
          {
            kind: "select", name: "contribution", label: "Would you be interested in contributing?",
            hint: "Contributing is entirely optional.", placeholder: "Select a response",
            options: options(
              "Yes, I can help translate",
              "Yes, I can help review translations",
              "Yes, I can help translate and review",
              "Not at this time",
            ),
          },
          additionalContext,
        ],
      },
    ],
  },
  "location-gps": {
    title: "GPS Location Issue",
    description: "Report problems with automatic location detection using GPS.",
    intro: [
      "Thank you for reporting a GPS location issue.",
      "Automatic location detection involves device location services, geographic data, and location resolution. Problems may occur at different stages of this process.",
      "GitHub issues are public. Do not share your exact address, precise GPS coordinates, or other sensitive location information.",
    ],
    submit: "Submit GPS location issue",
    groups: [
      {
        legend: "App and device",
        grid: true,
        fields: [...devices],
      },
      {
        legend: "Location and issue details",
        fields: [
          issueType(
            "Unable to obtain device location", "Incorrect location detected",
            "Location detected but could not be resolved", "Location permission issue",
            "Location detection takes too long", "Other",
          ),
          {
            kind: "select", name: "affected_feature", label: "Affected feature",
            placeholder: "Select affected feature", required: true,
            options: options("Automatic location setup", "Qibla direction", "Other"),
          },
          country,
          {
            kind: "text", name: "expected_location", label: "Expected city or locality",
            placeholder: "e.g. Ambarawa, Central Java",
          },
          {
            kind: "text", name: "detected_location", label: "Detected city or locality",
            hint: "Enter the location displayed by Muslim Launcher, if available.",
          },
          provider,
          {
            kind: "select", name: "location_permission", label: "Location permission",
            placeholder: "Select location permission",
            options: options("Precise location allowed", "Approximate location allowed", "Location permission denied", "Not sure"),
          },
          frequency,
          { ...description, hint: "Explain what happened when attempting to detect your location automatically." },
        ],
      },
      {
        legend: "Supporting information",
        fields: [
          { ...errorDetails, placeholder: "e.g. LOCATION_NOT_RESOLVED" },
          {
            ...screenshots,
            hint: "Attach relevant screenshots. Remove precise coordinates and other sensitive information before uploading.",
          },
          additionalContext,
        ],
      },
    ],
  },
  "location-manual": {
    title: "Manual Location Issue",
    description: "Report missing, incorrect, or unavailable locations when selecting a location manually.",
    intro: [
      "Thank you for reporting a manual location issue.",
      "Location availability may depend on the location directory, administrative boundaries, and supported data providers.",
      "Please provide the relevant location details to help us investigate.",
    ],
    submit: "Submit manual location issue",
    groups: [
      {
        legend: "App and location",
        grid: true,
        fields: [
          appVersion,
          issueType(
            "Country not listed", "City or locality not listed", "Incorrect location name",
            "Incorrect administrative region", "Duplicate location", "Unable to select or save location",
            "Location not supported by the provider", "Other",
          ),
          country,
          {
            kind: "text", name: "administrative_region", label: "State, province, or administrative region",
            placeholder: "e.g. Central Java",
          },
          { kind: "text", name: "city", label: "City or locality", placeholder: "e.g. Ambarawa" },
          provider,
        ],
      },
      {
        legend: "Issue details",
        fields: [
          { ...description, hint: "Explain what happened when searching for or selecting the location." },
          {
            kind: "textarea", name: "expected_location", label: "Expected location information",
            hint: "Provide the correct location name, administrative region, or other expected information, if known.",
          },
          {
            kind: "textarea", name: "references", label: "Sources or references",
            hint: "Provide relevant geographic references, official administrative data, or public map links, if available.",
          },
        ],
      },
      {
        legend: "Supporting information",
        fields: [errorDetails, screenshots, additionalContext],
      },
    ],
  },
  "prayer-times": {
    title: "Prayer Times Issue",
    description: "Report missing, inaccurate, or unexpected prayer times.",
    intro: [
      "Thank you for reporting a prayer times issue.",
      "Prayer times may vary depending on location, calculation methods, data providers, and local Islamic authorities.",
      dateDifference,
    ],
    submit: "Submit prayer times issue",
    groups: [
      {
        legend: "App and prayer time settings",
        grid: true,
        fields: [
          appVersion,
          issueType(
            "Incorrect prayer times", "Missing prayer times", "Unable to retrieve prayer times",
            "Incorrect prayer countdown", "Other",
          ),
          country,
          {
            kind: "text", name: "city", label: "City or locality",
            placeholder: "e.g. Semarang, Central Java", required: true,
          },
          {
            ...provider, label: "Prayer times provider", hint: "Enter the provider currently selected in Muslim Launcher.",
            placeholder: "e.g. MyQuran, Diyanet, AlAdhan", required: true,
          },
          {
            kind: "text", name: "calculation_method", label: "Calculation method",
            hint: "Enter the selected calculation method, if applicable.",
          },
        ],
      },
      {
        legend: "Affected date and times",
        fields: [
          {
            kind: "text", name: "affected_date", label: "Affected date or date range",
            placeholder: "e.g. 2026-12-11", required: true,
          },
          {
            kind: "checkboxes", name: "affected_prayer", label: "Affected prayer",
            options: ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha", "All prayer times", "Not applicable"],
          },
          description,
          {
            kind: "textarea", name: "displayed_times", label: "Prayer times displayed in Muslim Launcher",
            rows: 6, placeholder: prayerTimesPlaceholder,
          },
          {
            kind: "textarea", name: "expected_times", label: "Expected prayer times", rows: 6,
            hint: "Provide the expected times, if known.", placeholder: prayerTimesPlaceholder,
          },
        ],
      },
      {
        legend: "Supporting information",
        fields: [
          {
            kind: "textarea", name: "references", label: "Reference or comparison source",
            hint: "Provide the source of the expected prayer times, such as a local mosque, Islamic authority, official timetable, or website.",
          },
          errorDetails,
          {
            ...screenshots,
            hint: "Attach relevant screenshots, preferably showing the prayer times and selected provider. Remove sensitive information before uploading.",
          },
          additionalContext,
        ],
      },
    ],
  },
  "tools-request": {
    title: "Islamic Tool Request",
    description: "Suggest a new Islamic tool or an improvement to an existing tool.",
    intro: [
      "Thank you for sharing your suggestion.",
      "Muslim Launcher aims to provide practical Islamic tools that support Muslims in their daily lives.",
      "Please describe the need behind your suggestion. Submitting a request does not necessarily guarantee its implementation.",
    ],
    submit: "Submit tool request",
    groups: [
      {
        legend: "Suggested tool",
        grid: true,
        fields: [
          { kind: "text", name: "tool_name", label: "Tool name", placeholder: "e.g. Zakat Calculator", required: true },
          {
            kind: "select", name: "request_type", label: "Request type", placeholder: "Select request type",
            required: true, options: options("New Islamic tool", "Improvement to an existing tool"),
          },
        ],
      },
      {
        legend: "Request details",
        fields: [
          {
            kind: "textarea", name: "purpose", label: "Purpose and need", required: true,
            hint: "What need would this tool address, and how would it benefit Muslims in their daily lives?",
          },
          {
            kind: "textarea", name: "functionality", label: "Suggested functionality",
            hint: "Describe how you would expect the tool to work.",
          },
          {
            kind: "textarea", name: "use_cases", label: "Use cases",
            hint: "Describe situations in which this tool would be useful.",
          },
          {
            kind: "textarea", name: "references", label: "Islamic sources or references",
            hint: "Provide relevant Islamic sources, scholarly references, or authoritative resources, if applicable.",
          },
          {
            kind: "textarea", name: "considerations", label: "Special considerations",
            hint: "Describe any relevant differences in Islamic jurisprudence, regional practices, languages, or data sources.",
          },
          { ...additionalContext, hint: "Include any examples, screenshots, or other relevant information." },
        ],
      },
    ],
  },
} satisfies Record<string, ReportDefinition>;
