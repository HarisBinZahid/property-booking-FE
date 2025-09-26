export default function Button({
  as: Comp = "button",
  className = "",
  variant = "primary",
  ...props
}) {
  const base =
    variant === "primary"
      ? "btn-primary"
      : variant === "ghost"
      ? "btn-ghost"
      : variant === "danger"
      ? "btn-danger"
      : "btn";
  return <Comp className={`${base} ${className}`} {...props} />;
}
