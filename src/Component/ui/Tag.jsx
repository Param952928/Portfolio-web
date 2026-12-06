export default function Tag({ children, className = "" }) {
  return (
    <span className={`inline-flex items-center rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted ${className}`}>
      {children}
    </span>
  );
}
