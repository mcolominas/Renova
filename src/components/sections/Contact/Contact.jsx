import { contact } from "../../../data/contact.js";
import { common } from "../../../data/lang/es/common.js";
import { home, ids } from "../../../data/lang/es/home.js";
import Button from "../../ui/Button/Button.jsx";
import Icon from "../../ui/Icon/Icon.jsx";
import SectionIntro from "../../ui/SectionIntro/SectionIntro.jsx";
import QuoteForm from "./QuoteForm/QuoteForm.jsx";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section id={ids.contact} className={styles.contact}>
      <div className={`container ${styles.grid}`}>
        <div>
          <SectionIntro
            title={home.contact.title}
            description={home.contact.text}
            vertical
            light
            boxed
          >
            <div className={styles.links}>
              <Button href={contact.phoneHref} variant="white">
                <Icon name="phone" />
                {contact.phone}
              </Button>
              <Button
                href={contact.whatsappHref}
                variant="whatsapp"
                target="_blank"
                rel="nofollow noopener"
              >
                <Icon name="whatsapp" />
                {common.brand.whatsapp}
              </Button>
            </div>
          </SectionIntro>
          <div className={styles.schedule}>
            <div className={styles.scheduleGrid}>
              <div className={styles.scheduleIcon} aria-hidden="true">
                <Icon name="clock" spaced />
              </div>
              <div>
                <h3 className={styles.scheduleTitle}>
                  {home.contact.scheduleTitle}
                </h3>
                <p className={styles.scheduleDetails}>
                  <strong>{home.contact.scheduleDays}</strong>
                  <span>{home.contact.scheduleHours}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}
