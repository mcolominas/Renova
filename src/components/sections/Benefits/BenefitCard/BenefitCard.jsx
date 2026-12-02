import Icon from "../../../ui/Icon/Icon.jsx";
import styles from "./BenefitCard.module.css";

export default function BenefitCard({ icon, title, text }) {
  return (
    <article className={styles.card}>
      <span className={styles.icon}>
        <Icon name={icon} />
      </span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{text}</p>
    </article>
  );
}
