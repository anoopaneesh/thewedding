import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/our-story", label: "Our Story" },
  { to: "/marriage", label: "Marriage" },
  { to: "/gallery", label: "Gallery" },
  { to: "/directions", label: "Directions" },
];

export default function Nav() {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-10 bg-[var(--cream)]/95 backdrop-blur border-b border-[var(--beige)]">
      <div className="max-w-[900px] mx-auto px-4 py-3 flex justify-center gap-6 text-sm">
        {links.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className={
              location.pathname === to
                ? "text-[var(--text)] font-medium border-b border-[var(--text)] pb-0.5"
                : "text-[var(--text-muted)] hover:text-[var(--text)]"
            }
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
