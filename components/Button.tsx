type Props = {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
};

export default function Button({ label, href, variant = "primary" }: Props) {
  const base = "btn";
  const classes = variant === "primary" ? "btn-primary" : "btn-secondary";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${classes}`}
    >
      {label}
    </a>
  );
}