import { home } from "../../../data/lang/es/home.js";
import Icon from "../../ui/Icon/Icon.jsx";
import SectionIntro from "../../ui/SectionIntro/SectionIntro.jsx";
import BenefitCard from "./BenefitCard/BenefitCard.jsx";
import styles from "./Benefits.module.css";

export default function Benefits() {
  return (
    <section className="section">
      <div className="container">
        <SectionIntro
          eyebrow={home.benefits.eyebrow}
          title={home.benefits.title}
        />
        <div className={styles.grid}>
          {home.benefits.items.map((benefit) => (
            <BenefitCard key={benefit.title} {...benefit} />
          ))}
        </div>
        <div className={styles.promises}>
          {home.benefits.promises.map((promise) => (
            <div className={styles.promise} key={promise}>
              <Icon name="check" className={styles.promiseIcon} />
              {promise}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
