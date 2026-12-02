import Field from "../Field/Field.jsx";
import styles from "./Select.module.css";

export default function Select({
  label,
  name,
  options,
  placeholder,
  className = "",
  ...props
}) {
  return (
    <Field label={label} className={className}>
      <select className={styles.control} name={name} {...props}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}
