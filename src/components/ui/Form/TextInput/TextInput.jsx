import Field from "../Field/Field.jsx";
import styles from "./TextInput.module.css";

export default function TextInput({ label, name, type = "text", ...props }) {
  return (
    <Field label={label}>
      <input className={styles.control} name={name} type={type} {...props} />
    </Field>
  );
}
