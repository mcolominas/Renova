import styles from "./AccordionItem.module.css";

export default function AccordionItem({
  question,
  answer,
  name,
  isInitiallyOpen,
}) {
  return (
    <details
      className={styles.item}
      name={name}
      open={isInitiallyOpen}
      itemProp="mainEntity"
      itemScope
      itemType="https://schema.org/Question"
    >
      <summary className={styles.summary}>
        <span itemProp="name">{question}</span>
        <span className={styles.icon} aria-hidden="true" />
      </summary>
      <div
        itemProp="acceptedAnswer"
        itemScope
        itemType="https://schema.org/Answer"
      >
        <p className={styles.answer} itemProp="text">
          {answer}
        </p>
      </div>
    </details>
  );
}
