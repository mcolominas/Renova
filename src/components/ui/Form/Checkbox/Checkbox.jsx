import { joinValues } from "../../../../utils/joinValues.js";
import styles from "./Checkbox.module.css";

export default function Checkbox({ name, children, className = "" }) {
  return (
    <label className={joinValues([styles.checkbox, className])}>
      <input type="checkbox" name={name} />
      <span>{children}</span>
    </label>
  );
}
