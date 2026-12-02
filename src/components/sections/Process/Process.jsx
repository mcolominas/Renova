import { home, ids } from "../../../data/lang/es/home.js";
import { common } from "../../../data/lang/es/common.js";
import Button from "../../ui/Button/Button.jsx";
import SectionIntro from "../../ui/SectionIntro/SectionIntro.jsx";
import ProcessStep from "./ProcessStep/ProcessStep.jsx";
import styles from "./Process.module.css";

export default function Process() {
  return (
    <section className={`${styles.process} section`}>
      <div className="container">
        <SectionIntro
          eyebrow={home.process.eyebrow}
          title={home.process.title}
          vertical
          centered
        />
        <ol className={styles.steps} role="list">
          {home.process.steps.map((step) => (
            <ProcessStep key={step.title} {...step} />
          ))}
        </ol>
        <div className={styles.cta}>
          <p>{home.process.callout}</p>
          <Button href={`#${ids.contact}`} arrow>
            {common.actions.quoteCallout}
          </Button>
        </div>
      </div>
    </section>
  );
}
