export type ThemePreference = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "sadaqah-theme";

export const THEME_EVENT = "sadaqah:theme-change";

const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

let preference: ThemePreference = readPreference();

function readPreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored === "light" || stored === "dark" || stored === "system") {
      return stored;
    }
  } catch {
    // Storage may be unavailable.
  }

  return "system";
}

export function getThemePreference(): ThemePreference {
  return preference;
}

export function getResolvedTheme(): ResolvedTheme {
  if (preference === "system") {
    return systemTheme.matches ? "dark" : "light";
  }

  return preference;
}

function applyTheme(): void {
  const theme = getResolvedTheme();

  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.themePreference = preference;

  window.dispatchEvent(
    new CustomEvent(THEME_EVENT, {
      detail: {
        preference,
        theme,
      },
    }),
  );
}

export function setTheme(value: ThemePreference): void {
  preference = value;

  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Theme still works for the current page.
  }

  applyTheme();
}

systemTheme.addEventListener("change", () => {
  if (preference === "system") {
    applyTheme();
  }
});

window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY || event.key === null) {
    preference = readPreference();
    applyTheme();
  }
});

applyTheme();
