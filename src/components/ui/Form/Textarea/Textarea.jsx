import Field from "../Field/Field.jsx";
import styles from "./Textarea.module.css";

export default function Textarea({
  label,
  hint,
  name,
  className = "",
  ...props
}) {
  return (
    <Field label={label} hint={hint} className={className}>
      <textarea className={styles.control} name={name} {...props} />
    </Field>
  );
}
