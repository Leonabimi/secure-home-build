interface LogoProps {
  className?: string;
}

/* Mark: a window frame with mullion and transom, one pane glazed in bronze. */
const Logo = ({ className = '' }: LogoProps) => (
  <span className={`inline-flex items-center gap-2 ${className}`}>
    <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
      <rect x="1.5" y="1.5" width="25" height="25" rx="6" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M14 2.5v23M2.5 14h23" stroke="currentColor" strokeWidth="2.5" />
      <path d="M15.5 3h6.5a3 3 0 0 1 3 3v6.5h-9.5z" fill="hsl(var(--accent))" />
    </svg>
    <span className="text-[1.2rem] font-semibold leading-none tracking-[-0.04em]">dekori</span>
  </span>
);

export default Logo;
