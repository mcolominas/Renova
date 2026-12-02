import { contact } from "../../../data/contact.js";
import { home, ids } from "../../../data/lang/es/home.js";
import Button from "../../ui/Button/Button.jsx";
import Icon from "../../ui/Icon/Icon.jsx";
import SectionHeading from "../../ui/SectionHeading/SectionHeading.jsx";
import AreaPlace from "./AreaPlace/AreaPlace.jsx";
import styles from "./Area.module.css";

export default function Area() {
  const [primaryPlace, ...otherPlaces] = home.area.places;

  return (
    <section className="section-bottom">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.content}>
            <SectionHeading
              eyebrow={home.area.eyebrow}
              title={home.area.title}
              compact
              className={styles.title}
            />
            <p>{home.area.text}</p>
            <div className={styles.places}>
              <AreaPlace key={primaryPlace} place={primaryPlace} primary />
              {otherPlaces.map((place) => (
                <AreaPlace key={place} place={place} />
              ))}
            </div>
            <p>
              <Icon name="building" spaced />
              {home.address}
            </p>
            <Button href={`#${ids.contact}`} variant="dark" arrow>
              {home.area.contactAction}
            </Button>
          </div>
          <div className={styles.map}>
            <iframe
              className={styles.mapFrame}
              src={contact.mapsEmbed}
              title={home.area.mapTitle}
              width="600"
              height="450"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
