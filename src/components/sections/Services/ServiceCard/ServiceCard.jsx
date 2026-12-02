import Image from "../../../ui/Image/Image.jsx";
import { home } from "../../../../data/lang/es/home.js";
import { joinValues } from "../../../../utils/joinValues.js";
import styles from "./ServiceCard.module.css";

export default function ServiceCard({
  id,
  image,
  title,
  text,
  featured = false,
}) {
  return (
    <article
      id={id}
      className={joinValues([styles.card, featured ? styles.featured : ""])}
    >
      <div className={styles.imageWrap}>
        <Image className={styles.image} src={image} alt={title} />
      </div>
      <div className={styles.body}>
        {featured && (
          <span className={styles.label}>{home.services.labels.featured}</span>
        )}
        <h3>{title}</h3>
        <p>{text}</p>
        <a className={`${styles.link} arrow-right`} href="#">
          {home.services.actions.discover}
        </a>
      </div>
    </article>
  );
}
