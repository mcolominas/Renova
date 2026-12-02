import Icon from "../../../ui/Icon/Icon.jsx";
import Image from "../../../ui/Image/Image.jsx";
import { home } from "../../../../data/lang/es/home.js";
import { joinValues } from "../../../../utils/joinValues.js";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({
  image,
  title,
  type,
  location,
  description,
  featured = false,
}) {
  return (
    <article>
      <a
        className={joinValues([styles.card, featured ? styles.featured : ""])}
        href="#"
      >
        <div className={styles.imageWrap}>
          <Image className={styles.image} src={image} alt={title} />
        </div>
        <div className={styles.body}>
          <div className={styles.meta}>
            <span className={styles.tag}>{type}</span>
            <span>
              <Icon name="map-pin" spaced className={styles.locationIcon} />
              {location}
            </span>
          </div>
          <h3>{title}</h3>
          <p>{description}</p>
          <span className={`${styles.link} arrow-right`}>
            {home.projects.viewAction}
          </span>
        </div>
      </a>
    </article>
  );
}
