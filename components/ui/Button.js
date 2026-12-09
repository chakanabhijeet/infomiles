import Link from "next/link";

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-sm transition text-center";
  const styles = {
    primary: "bg-[var(--brand)] text-white hover:bg-[var(--brand-dark)]",
    outline:
      "border border-[var(--brand)] text-[var(--brand)] hover:bg-[var(--brand)] hover:text-white",
    light: "bg-white text-[var(--brand)] hover:bg-slate-100",
  };

  const classes = `${base} ${styles[variant]} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}