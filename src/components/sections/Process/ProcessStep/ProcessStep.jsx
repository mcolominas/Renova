import Icon from "../../../ui/Icon/Icon.jsx";
import styles from "./ProcessStep.module.css";

export default function ProcessStep({ icon, title, text }) {
  return (
    <li className={styles.step}>
      <span className={styles.icon}>
        <Icon name={icon} />
      </span>
      <span className={styles.number} aria-hidden="true" />
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{text}</p>
    </li>
  );
}
