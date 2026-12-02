import { useEffect, useState } from "react";
import Icon from "../Icon/Icon.jsx";
import styles from "./Dropdown.module.css";

export default function Dropdown({ label, children }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const closeOnOutsideClick = (event) => {
      if (!event.target.closest?.(`.${styles.dropdown}`)) setOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, []);

  return (
    <details
      className={styles.dropdown}
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary className={styles.toggle}>
        {label}
        <Icon name="chevron-down" className={styles.chevron} />
      </summary>
      <div className={styles.menu} onClick={() => setOpen(false)}>
        {children}
      </div>
    </details>
  );
}
