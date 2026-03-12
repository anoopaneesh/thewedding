/** Wedding date for countdown (ISO string) */
export const WEDDING_DATE = "2026-05-08T07:30:00";

/** Display date on home page */
export const WEDDING_DATE_DISPLAY = "08/05/2026";

/** Home page section cards (Gallery) */
export const HOME_SECTIONS = [
  {
    to: "/gallery",
    title: "Gallery",
    quote: "In the end, it's not the years in your life that count. It's the life in your years.",
    label: "View gallery",
    // backgroundImage: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80",
  },
] as const;

/** Main navigation links */
export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/gallery", label: "Gallery" },
  { to: "/directions", label: "Directions" },
] as const;
