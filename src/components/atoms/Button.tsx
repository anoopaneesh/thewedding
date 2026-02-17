import { Link } from "react-router-dom";

type Props = {
  children: React.ReactNode;
  to?: string;
  href?: string;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
};

export default function Button({ children, to, href, variant = "primary", className = "" }: Props) {
  const base =
    "inline-flex items-center justify-center px-6 py-2.5 rounded-full font-medium transition-all duration-200";
  const variants = {
    primary: "bg-[var(--text)] text-[var(--cream)] hover:bg-[var(--text-muted)]",
    outline: "border border-[var(--text)] text-[var(--text)] hover:bg-[var(--beige)]",
    ghost: "text-[var(--text)] hover:bg-[var(--beige)]",
  };
  const styles = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={styles}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={styles}>
        {children}
      </a>
    );
  }
  return <button type="button" className={styles}>{children}</button>;
}
