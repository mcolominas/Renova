import AccordionItem from "./AccordionItem/AccordionItem.jsx";
import styles from "./Accordion.module.css";

export default function Accordion({ items, name, initiallyOpen = 0 }) {
  return (
    <div className={styles.list}>
      {items.map((item, index) => (
        <AccordionItem
          key={item.question}
          {...item}
          name={name}
          isInitiallyOpen={index === initiallyOpen}
        />
      ))}
    </div>
  );
}
