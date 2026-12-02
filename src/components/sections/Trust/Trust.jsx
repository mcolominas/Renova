import { home } from "../../../data/lang/es/home.js";
import TrustItem from "./TrustItem/TrustItem.jsx";
import styles from "./Trust.module.css";

export default function Trust() {
  return (
    <section className={styles.trust} aria-label={home.trustLabel}>
      <div className="container">
        <div className={styles.grid}>
          {home.trust.map((item) => (
            <TrustItem key={item.label} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
