import Link from "next/link";

const styles = {
  primary:
    "bg-fg text-bg hover:opacity-90 shadow-[0_8px_30px_-12px_color-mix(in_oklab,var(--fg)_60%,transparent)]",
  accent: "bg-gradient-accent text-white hover:brightness-110 shadow-[0_10px_30px_-10px_var(--accent)]",
  ghost: "border border-line bg-surface/60 backdrop-blur text-fg hover:bg-surface-2",
};

export default function Button({ href, variant = "primary", className = "", children, external, ...props }) {
  const cls = `group inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-all duration-200 active:scale-[0.98] ${styles[variant]} ${className}`;
  if (href && (external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:") || props.download !== undefined)) {
    return (
      <a href={href} className={cls} {...(external || href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} {...props}>
        {children}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={cls} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}
