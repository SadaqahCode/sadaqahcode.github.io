import compass from "@tabler/icons/outline/compass.svg?raw";
import hash from "@tabler/icons/outline/hash.svg?raw";
import book2 from "@tabler/icons/outline/book-2.svg?raw";
import heart from "@tabler/icons/outline/heart.svg?raw";
import sunMoon from "@tabler/icons/outline/sun-moon.svg?raw";
import calendarTime from "@tabler/icons/outline/calendar-time.svg?raw";
import book from "@tabler/icons/outline/book.svg?raw";
import calculator from "@tabler/icons/outline/calculator.svg?raw";

const path = "/muslim-launcher/";
const repo = "https://github.com/SadaqahCode/muslim-launcher";

export const product = {
  name: "Muslim Launcher",
  path,
  repo,
  downloads: {
    googlePlay: "https://play.google.com/store/apps/details?id=com.sadaqahcode.muslimlauncher",
    github: `${repo}/releases/latest`,
  },
  forms: `${path}forms/`,
  policy: `${path}privacy/`,
  contributors: `${path}contributors/`,
  localization: `${path}localization/`,
  title: "Muslim Launcher — An Intentional Android Launcher",
  description: "Muslim Launcher is an open-source Android launcher with prayer times, Hijri dates, Ibadah Mode, intentional app opening, and Islamic tools. No ads or analytics.",
};

export const screens = {
  opening: {
    phone: { name: "ss4", alt: "YouTube opening prompt in the app drawer with a reflection and Go back and Open app buttons" },
    tablet: { name: "ss3_t", alt: "An app opening confirmation shown over the landscape app drawer on a tablet" },
  },
  categories: {
    phone: { name: "ss3", alt: "YouTube app settings with the Dunya Optional category selected" },
    tablet: { name: "ss4_t", alt: "The app category picker in the tablet app drawer" },
  },
  ibadah: {
    phone: { name: "ss5", alt: "Ibadah Mode with a clock, next prayer countdown, selected apps, and Tools" },
    tablet: { name: "ss2_t", alt: "The simplified Ibadah Mode home screen centered on a tablet" },
  },
  tools: {
    phone: { name: "ss6", alt: "Muslim Launcher's grid of eight Islamic tools on a phone" },
    tablet: { name: "ss5_t", alt: "The Islamic Tools grid using the tablet’s landscape layout" },
  },
  settings: {
    phone: { name: "ss7", alt: "Settings for appearance, wallpaper, the home screen, icons, and opening apps" },
  },
  languages: {
    phone: { name: "ss2", alt: "Language settings showing the six available languages in their native names" },
  },
};

export const categories = [
  ["Deen", "Worship, Islamic education, and religious knowledge."],
  ["Dunya · Necessary", "Work, study, communication, and everyday responsibilities."],
  ["Dunya · Optional", "Entertainment, shopping, news, or leisure."],
  ["Fitnah Risk", "Apps you choose to approach with greater care."],
  ["Uncategorized", "Apps with no category assigned yet."],
];

export const tools = [
  { name: "Qibla", group: "Worship", icon: compass, text: "Find the direction of the Ka’bah from your location." },
  { name: "Tasbih", group: "Worship", icon: hash, text: "Keep a local count as you make dhikr." },
  { name: "Dua Collection", group: "Worship", icon: book2, text: "Find supplications for everyday situations." },
  { name: "Salawat", group: "Worship", icon: heart, text: "Read salawat upon the Prophet Muhammad." },
  { name: "Morning & Evening Adhkar", group: "Worship", icon: sunMoon, text: "Access daily morning and evening remembrances." },
  { name: "Islamic Countdown", group: "Seasonal", icon: calendarTime, text: "See upcoming occasions such as Ramadan and Eid al-Fitr." },
  { name: "Asmaul Husna", group: "Knowledge", icon: book, text: "Explore the beautiful names of Allah and their meanings." },
  { name: "Islamic Calculator", group: "Finance", icon: calculator, text: "Explore educational calculators for income and wealth zakat, zakat al-fitr, fidya, and kaffarah." },
];

export const languages = [
  { code: "en", name: "English" },
  { code: "id", name: "Bahasa Indonesia" },
  { code: "ar", name: "العربية" },
  { code: "ms", name: "Bahasa Melayu" },
  { code: "ur", name: "اردو" },
  { code: "hi", name: "हिन्दी" },
];

export const faq = [
  ["What is Muslim Launcher?", "It’s an open-source Android launcher. Once set as the default launcher, it provides the Home screen and app drawer you use to find and open apps."],
  ["How does it differ from a regular Android launcher?", "Prayer times and the Hijri date can appear on Home. You can also add a reflection before opening selected apps, switch to Ibadah Mode, and use built-in Islamic tools."],
  ["Does Muslim Launcher contain advertisements?", "No. Muslim Launcher has no advertisements, advertising trackers, or analytics."],
  ["Do I need an account?", "The launcher and its built-in Islamic tools work without a Sadaqah Code account."],
  ["Does it work offline?", "Core launcher functions, locally operated tools, and previously downloaded prayer or calendar data are available offline. Some content, provider setup, updates, and refreshes need a connection."],
  ["What is Ibadah Mode?", "It’s an optional, simplified Home screen with a clock, prayer information, the apps you select, and access to Islamic tools. You decide when to enter and exit."],
  ["Does Muslim Launcher block other apps?", "The opening rules you configure apply to the launcher. You can pause before opening an app or continue when ready. Android can still open apps through other paths."],
  ["Why does it request location permission?", "Optional location access helps identify your area for local prayer times, regional calendar data, and Qibla direction."],
  ["Why does it provide optional Accessibility Services?", "On supported devices, you can enable an Accessibility Service to open the notification shade or lock the screen through a launcher action such as double-tapping."],
  ["Can I select my location manually?", "Yes. You can choose a supported country and city when setting up location manually."],
  ["Can I contribute without a GitHub account?", "Yes. The website’s anonymous contribution forms let you report problems, suggest tools, and submit corrections without an account."],
];
