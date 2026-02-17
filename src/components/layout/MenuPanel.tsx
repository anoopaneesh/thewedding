import { Link, useLocation } from "react-router-dom";
import { NAV_LINKS } from "../../constants/site";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function MenuPanel({ isOpen, onClose }: Props) {
  const location = useLocation();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-10 bg-black/20"
        aria-hidden
        onClick={onClose}
      />
      <div className="fixed inset-0 z-20 flex items-center justify-center md:absolute md:inset-auto md:top-0 md:right-0 md:left-auto md:bottom-auto md:block">
        <div className="font-script flex flex-col items-center justify-start pt-14 gap-2 w-full min-h-screen bg-[var(--cream)] md:pt-12 md:min-h-0 md:w-auto md:min-w-[200px] md:items-stretch md:gap-0 md:bg-white md:border md:border-[var(--beige)] md:shadow-lg md:rounded-none overflow-hidden md:py-0">
          {NAV_LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`block w-full md:w-auto py-4 px-6 md:py-3 md:px-4 text-center text-2xl md:text-left transition-colors ${
                location.pathname === to
                  ? "text-[var(--text)] font-medium bg-[var(--beige)]/30"
                  : "text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--beige)]/20"
              }`}
              onClick={onClose}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
