const VARIANTS = {
  solid: "bg-btn text-paper hover:bg-btnHover shadow-soft",
  gold: "bg-clay text-ink hover:bg-clayDeep shadow-goldGlow",
  ghost:
    "bg-transparent text-paper border border-paper/40 hover:border-paper hover:bg-paper/10",
  outline:
    "bg-transparent text-ink border border-ink/20 hover:border-clay hover:text-clayDeep",
};

export default function Button({
  children,
  variant = "solid",
  className = "",
  ...props
}) {
  return (
    <button
      className={`btn-ripple inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 ease-editorial ${VARIANTS[variant] ?? VARIANTS.solid} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
