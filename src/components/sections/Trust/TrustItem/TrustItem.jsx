import Icon from "../../../ui/Icon/Icon.jsx";
import styles from "./TrustItem.module.css";

export default function TrustItem({ value, label, icon }) {
  return (
    <div className={styles.item}>
      {value ? (
        <strong className={styles.value}>{value}</strong>
      ) : (
        <strong className={styles.value} aria-hidden="true">
          <Icon name={icon} />
        </strong>
      )}
      <span className={styles.label}>{label}</span>
    </div>
  );
}
