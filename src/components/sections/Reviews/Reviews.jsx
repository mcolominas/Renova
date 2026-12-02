import { home } from "../../../data/lang/es/home.js";
import { common } from "../../../data/lang/es/common.js";
import Button from "../../ui/Button/Button.jsx";
import Icon from "../../ui/Icon/Icon.jsx";
import SectionIntro from "../../ui/SectionIntro/SectionIntro.jsx";
import Stars from "../../ui/Stars/Stars.jsx";
import ReviewCard from "./ReviewCard/ReviewCard.jsx";
import styles from "./Reviews.module.css";

const SCROLL_TOLERANCE = 4;
const DEFAULT_GAP = 24;

export default function Reviews() {
  const move = (event, direction) => {
    const element = event.currentTarget
      .closest("section")
      ?.querySelector("[data-reviews-slider]");

    if (!element) return;

    const firstCard = element.querySelector("figure");
    const gap =
      Number.parseFloat(getComputedStyle(element).columnGap) || DEFAULT_GAP;

    const amount = Number(firstCard?.offsetWidth || element.clientWidth) + gap;

    const atEnd =
      element.scrollLeft + element.clientWidth >=
      element.scrollWidth - SCROLL_TOLERANCE;

    const atStart = element.scrollLeft <= SCROLL_TOLERANCE;

    const next =
      direction > 0
        ? atEnd
          ? 0
          : element.scrollLeft + amount
        : atStart
          ? element.scrollWidth
          : element.scrollLeft - amount;

    element.scrollTo({ left: next, behavior: "smooth" });
  };

  return (
    <section className="section">
      <div className="container">
        <SectionIntro eyebrow={home.reviews.eyebrow} title={home.reviews.title}>
          <div className={styles.score}>
            <strong>{home.hero.rating}</strong>
            <div>
              <Stars
                className={styles.stars}
                label={home.reviews.starsLabel.replace(
                  "{count}",
                  home.reviews.items.length ? 5 : 0,
                )}
              />
              <small>
                <Icon name="google" spaced />
                {home.reviews.ratingLabel}
              </small>
            </div>
          </div>
        </SectionIntro>
        <div className={styles.slider} data-reviews-slider>
          {home.reviews.items.map((review, index) => (
            <ReviewCard
              key={review.author}
              {...review}
              highlight={index % 2 === 1}
            />
          ))}
        </div>
        <div className={styles.sliderFooter}>
          <div className={styles.sliderArrows}>
            <Button
              variant="outlineDark"
              aria-label={common.accessibility.previous}
              onClick={(event) => move(event, -1)}
            >
              <Icon name="chevron-left" />
            </Button>
            <Button
              aria-label={common.accessibility.next}
              onClick={(event) => move(event, 1)}
            >
              <Icon name="chevron-right" />
            </Button>
          </div>
          <a className="text-link" href="#">
            {home.reviews.viewAll}
            <Icon name="arrow-up-right" />
          </a>
        </div>
      </div>
    </section>
  );
}
