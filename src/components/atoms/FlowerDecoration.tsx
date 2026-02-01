type Props = {
  className?: string;
  size?: number;
};

export default function FlowerDecoration({ className = "", size = 48 }: Props) {
  return (
    <span className={`flower-corner ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="4" fill="var(--flower)" opacity="0.8" />
        <ellipse cx="24" cy="14" rx="3" ry="6" fill="var(--flower)" opacity="0.6" />
        <ellipse cx="24" cy="34" rx="3" ry="6" fill="var(--flower)" opacity="0.6" />
        <ellipse cx="14" cy="24" rx="6" ry="3" fill="var(--flower)" opacity="0.6" />
        <ellipse cx="34" cy="24" rx="6" ry="3" fill="var(--flower)" opacity="0.6" />
        <ellipse cx="17" cy="17" rx="2.5" ry="5" fill="var(--flower)" opacity="0.5" transform="rotate(-45 17 17)" />
        <ellipse cx="31" cy="31" rx="2.5" ry="5" fill="var(--flower)" opacity="0.5" transform="rotate(-45 31 31)" />
        <ellipse cx="31" cy="17" rx="2.5" ry="5" fill="var(--flower)" opacity="0.5" transform="rotate(45 31 17)" />
        <ellipse cx="17" cy="31" rx="2.5" ry="5" fill="var(--flower)" opacity="0.5" transform="rotate(45 17 31)" />
      </svg>
    </span>
  );
}
