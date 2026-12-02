import { home, ids } from "../../../data/lang/es/home.js";
import { common } from "../../../data/lang/es/common.js";
import { richText } from "../../../utils/richText.js";
import Button from "../../ui/Button/Button.jsx";
import Icon from "../../ui/Icon/Icon.jsx";
import Image from "../../ui/Image/Image.jsx";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id={ids.home} className={styles.hero}>
      <Image
        className={styles.image}
        src={home.hero.image}
        alt={home.hero.imageAlt}
        loading="eager"
        fetchPriority="high"
      />
      <div className={styles.overlay} />
      <div className={styles.container}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>{home.hero.eyebrow}</p>
          <h1
            className={styles.title}
            dangerouslySetInnerHTML={{ __html: richText(home.hero.title) }}
          />
          <div className={styles.actions}>
            <Button href={`#${ids.contact}`} arrow>
              {common.actions.requestQuote}
            </Button>
            <Button href={`#${ids.projects}`} variant="outline">
              {common.actions.viewProjects}
            </Button>
          </div>
        </div>
        <div className={styles.rating}>
          <span className={styles.ratingIcon} aria-hidden="true">
            <Icon name="star" />
          </span>
          <div>
            <div className={styles.ratingNumber}>
              {home.hero.rating} <span>/5</span>
            </div>
            <div className={styles.ratingLabel}>{home.hero.ratingLabel}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
