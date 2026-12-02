import { useState } from "react";
import Icon from "../../../ui/Icon/Icon.jsx";
import Stars from "../../../ui/Stars/Stars.jsx";
import { home } from "../../../../data/lang/es/home.js";
import { joinValues } from "../../../../utils/joinValues.js";
import styles from "./ReviewCard.module.css";

export default function ReviewCard({ author, kind, stars, quote, highlight }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = quote.length > 150;

  return (
    <figure
      className={joinValues([styles.card, highlight ? styles.highlight : ""])}
    >
      <Icon name="quote" className={styles.quoteIcon} />
      <Stars
        count={stars}
        className={styles.stars}
        variant={highlight ? "light" : "default"}
        label={home.reviews.starsLabel.replace("{count}", stars)}
      />
      <blockquote
        className={joinValues([styles.quote, expanded ? styles.expanded : ""])}
      >
        “{quote}”
      </blockquote>
      {isLong && (
        <button
          className={styles.expandButton}
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
        >
          <span>
            {expanded ? home.reviews.showLess : home.reviews.showMore}
          </span>
        </button>
      )}
      <figcaption className={styles.author}>
        <span className={styles.avatar}>{author[0]}</span>
        <span>
          <strong>{author}</strong>
          <small>{kind}</small>
        </span>
      </figcaption>
    </figure>
  );
}
