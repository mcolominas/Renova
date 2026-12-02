import { joinValues } from "../../../utils/joinValues.js";
import { richText } from "../../../utils/richText.js";
import styles from "./SectionHeading.module.css";

export default function SectionHeading({
  eyebrow,
  title,
  compact = false,
  light = false,
  boxed = false,
  className = "",
}) {
  return (
    <>
      {eyebrow && (
        <p
          className={joinValues([styles.eyebrow, light && styles.lightEyebrow])}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={joinValues([
          styles.heading,
          compact ? styles.small : "",
          light ? styles.light : "",
          boxed ? styles.boxed : "",
          className,
        ])}
        dangerouslySetInnerHTML={{ __html: richText(title) }}
      />
    </>
  );
}
