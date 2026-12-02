import { joinValues } from "../../../../utils/joinValues.js";
import styles from "./Field.module.css";

export default function Field({ label, hint, className = "", children }) {
  return (
    <label className={joinValues([styles.field, className])}>
      {label} {hint && <span>{hint}</span>}
      {children}
    </label>
  );
}
