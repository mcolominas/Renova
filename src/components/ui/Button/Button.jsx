import { joinValues } from "../../../utils/joinValues.js";
import styles from "./Button.module.css";

// Variants: "primary", "outline", "outlineDark", "dark", "white", "whatsapp".
export default function Button({
  href,
  variant = "primary",
  arrow = false,
  className = "",
  children,
  ...props
}) {
  const classes = joinValues([
    styles.button,
    styles[variant],
    arrow ? "arrow-right" : "",
    className,
  ]);

  return href ? (
    <a className={classes} href={href} {...props}>
      {children}
    </a>
  ) : (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
