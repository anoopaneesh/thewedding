type Props = {
  isOpen: boolean;
  onToggle: () => void;
};

export default function HamburgerButton({ isOpen, onToggle }: Props) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="relative z-30 p-2 -m-2 text-[var(--text)] hover:bg-[var(--beige)]/50 rounded-lg transition-colors"
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
    >
      {isOpen ? (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      ) : (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      )}
    </button>
  );
}
