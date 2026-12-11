const apiOrigin =
  import.meta.env.PUBLIC_MUSLIM_LAUNCHER_REPORT_API_ORIGIN?.trim().replace(/\/+$/, "") ||
  (import.meta.env.DEV ? "" : "https://api.sadaqahcode.com");

export function reportApiUrl(endpoint: string) {
  return `${apiOrigin}/v1/muslim-launcher/forms/${endpoint}`;
}
