import { home, ids } from "../../../data/lang/es/home.js";
import SectionIntro from "../../ui/SectionIntro/SectionIntro.jsx";
import ServiceCard from "./ServiceCard/ServiceCard.jsx";
import styles from "./Services.module.css";

export default function Services() {
  const [featuredService, ...otherServices] = home.services.items;

  return (
    <section id={ids.services} className="section">
      <div className="container">
        <SectionIntro
          eyebrow={home.services.eyebrow}
          title={home.services.title}
          description={home.services.intro}
        />
        <div className={styles.grid}>
          <ServiceCard key={featuredService.id} {...featuredService} featured />
          {otherServices.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>
        <div className={styles.servicesCta}>
          <p>{home.services.moreText}</p>
          <a className="text-link arrow-right" href={`#${ids.contact}`}>
            {home.services.moreAction}
          </a>
        </div>
      </div>
    </section>
  );
}
