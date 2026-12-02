import { home, ids } from "../../../data/lang/es/home.js";
import Image from "../../ui/Image/Image.jsx";
import SectionHeading from "../../ui/SectionHeading/SectionHeading.jsx";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id={ids.about} className="section-bottom">
      <div className={`container ${styles.grid}`}>
        <div className={styles.images}>
          <Image
            className={styles.mainImage}
            src={home.about.teamImage}
            alt={home.about.teamImageAlt}
          />
          <Image
            className={styles.detailImage}
            src={home.about.detailImage}
            alt={home.about.detailImageAlt}
          />
          <div className={styles.badge}>
            <strong>+20</strong>
            <span>{home.about.years}</span>
          </div>
        </div>
        <div className={styles.content}>
          <SectionHeading
            eyebrow={home.about.eyebrow}
            title={home.about.title}
            compact
            className={styles.title}
          />
          {home.about.paragraphs.map((paragraph) => (
            <p className={styles.paragraph} key={paragraph}>
              {paragraph}
            </p>
          ))}
          <ul>
            {home.about.points.map((point) => (
              <li className={styles.point} key={point}>
                {point}
              </li>
            ))}
          </ul>
          <a className="text-link arrow-right" href={`#${ids.about}`}>
            {home.about.learnMoreAction}
          </a>
        </div>
      </div>
    </section>
  );
}
