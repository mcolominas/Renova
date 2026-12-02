import { icons } from "../../../data/icons.js";
import { joinValues } from "../../../utils/joinValues.js";
import styles from "./Icon.module.css";

export default function Icon({ name, className = "", spaced = false }) {
  const icon = icons[name];
  if (!icon) throw new Error(`Icono no encontrado: ${name}`);

  return (
    <svg
      className={joinValues([
        styles.icon,
        spaced ? styles.spaced : "",
        className,
      ])}
      viewBox={icon.viewBox}
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  );
}
