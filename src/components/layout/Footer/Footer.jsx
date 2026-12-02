import { contact } from "../../../data/contact.js";
import { common } from "../../../data/lang/es/common.js";
import { home, ids } from "../../../data/lang/es/home.js";
import Icon from "../../ui/Icon/Icon.jsx";
import Image from "../../ui/Image/Image.jsx";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <Image className={styles.logo} src={home.logo} alt={home.logoAlt} />
            <p>{home.footer.description}</p>
          </div>
          <div>
            <h2>{common.footer.navigationTitle}</h2>
            <ul>
              <li>
                <a href={`#${ids.home}`}>{common.navigation.home}</a>
              </li>
              <li>
                <a href={`#${ids.about}`}>{common.navigation.about}</a>
              </li>
              <li>
                <a href={`#${ids.projects}`}>{common.navigation.projects}</a>
              </li>
              <li>
                <a href={`#${ids.contact}`}>{common.navigation.contact}</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>{common.footer.servicesTitle}</h2>
            <ul>
              {home.services.items.map((service) => (
                <li key={service.id}>
                  <a href={`#${service.id}`}>{service.title}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{common.footer.contactTitle}</h2>
            <ul>
              <li>
                <Icon name="phone" spaced className={styles.contactIcon} />
                <a href={contact.phoneHref}>{contact.phone}</a>
              </li>
              <li>
                <Icon name="whatsapp" spaced className={styles.contactIcon} />
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="nofollow noopener"
                >
                  {common.brand.whatsapp}
                </a>
              </li>
              <li>
                <Icon name="envelope" spaced className={styles.contactIcon} />
                <a href={contact.emailHref}>{contact.email}</a>
              </li>
              <li itemScope itemType="https://schema.org/PostalAddress">
                <Icon name="map-pin" spaced className={styles.contactIcon} />
                <a
                  href={contact.mapsHref}
                  target="_blank"
                  rel="noopener"
                  itemProp="streetAddress"
                >
                  {home.address}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className={styles.bottom}>
          {home.footer.rights}
          <div>
            <a href="#">{common.footer.legalNotice}</a>
            <a href="#">{common.footer.privacyPolicy}</a>
            <a href="#">{common.footer.cookiesPolicy}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
