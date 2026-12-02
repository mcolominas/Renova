import { home, ids } from "../../../data/lang/es/home.js";
import { common } from "../../../data/lang/es/common.js";
import Accordion from "../../ui/Accordion/Accordion.jsx";
import SectionIntro from "../../ui/SectionIntro/SectionIntro.jsx";
import styles from "./Faq.module.css";

export default function Faq() {
  return (
    <section
      id="faq"
      className="section-bottom"
      itemScope
      itemType="https://schema.org/FAQPage"
    >
      <div className={`container ${styles.grid}`}>
        <SectionIntro
          eyebrow={home.faq.eyebrow}
          title={home.faq.title}
          description={home.faq.intro}
          vertical
          compact
        >
          <a className="text-link arrow-right" href={`#${ids.contact}`}>
            {common.actions.contact}
          </a>
        </SectionIntro>
        <Accordion items={home.faq.items} name="faq" />
      </div>
    </section>
  );
}
