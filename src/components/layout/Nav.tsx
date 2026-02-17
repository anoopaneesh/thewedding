import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/marriage", label: "Marriage" },
  { to: "/gallery", label: "Gallery" },
  { to: "/directions", label: "Directions" },
];

export default function Nav() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-10 backdrop-blur transition-colors duration-200 ${
        isScrolled ? "bg-[var(--cream)]/95 border-b border-[var(--beige)]" : "bg-white"
      }`}
    >
      <div className="max-w-[720px] mx-auto px-4 py-3 flex justify-center gap-6 text-sm">
        {links.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className={
              location.pathname === to
                ? "text-[var(--text)] font-medium border-b border-[var(--text)] pb-0.5 transition-colors duration-200"
                : "text-[var(--text-muted)] hover:text-[var(--text)] transition-colors duration-200"
            }
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
