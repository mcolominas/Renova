import { joinValues } from "../../../utils/joinValues.js";
import SectionHeading from "../SectionHeading/SectionHeading.jsx";
import styles from "./SectionIntro.module.css";

export default function SectionIntro({
  eyebrow,
  title,
  description,
  vertical = false,
  compact = false,
  light = false,
  boxed = false,
  centered = false,
  children,
}) {
  const hasDetails = Boolean(description || children);

  return (
    <div
      className={joinValues([
        styles.intro,
        vertical ? "" : styles.horizontal,
        centered ? styles.centered : "",
      ])}
    >
      <div className={styles.heading}>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          compact={compact}
          light={light}
          boxed={boxed}
        />
      </div>
      {hasDetails && (
        <div className={styles.details}>
          {description && (
            <p
              className={joinValues([
                styles.description,
                light ? styles.lightDescription : "",
              ])}
            >
              {description}
            </p>
          )}
          {children}
        </div>
      )}
    </div>
  );
}
