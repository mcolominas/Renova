import { joinValues } from "../../../utils/joinValues.js";
import Icon from "../Icon/Icon.jsx";
import styles from "./Stars.module.css";

export default function Stars({
  count = 5,
  variant = "default",
  className = "",
  label,
}) {
  return (
    <span
      className={joinValues([styles.stars, styles[variant], className])}
      role="img"
      aria-label={label}
    >
      {Array.from({ length: count }, (_, index) => (
        <Icon key={index} name="star" />
      ))}
    </span>
  );
}
