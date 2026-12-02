import { useEffect, useState } from "react";
import { home, ids } from "../../../data/lang/es/home.js";
import { common } from "../../../data/lang/es/common.js";
import { joinValues } from "../../../utils/joinValues.js";
import Button from "../../ui/Button/Button.jsx";
import Dropdown from "../../ui/Dropdown/Dropdown.jsx";
import Icon from "../../ui/Icon/Icon.jsx";
import Image from "../../ui/Image/Image.jsx";
import styles from "./Header.module.css";

const DESKTOP_QUERY = "(min-width: 1280px)";
const SCROLL_THRESHOLD = 40;

function isScrolled() {
  return window.scrollY > SCROLL_THRESHOLD;
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(isScrolled);
  const [transitionsEnabled, setTransitionsEnabled] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    let pageLoaded = document.readyState === "complete";
    let animationFrame = 0;

    const enableTransitions = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        animationFrame = requestAnimationFrame(() => {
          if (pageLoaded) setTransitionsEnabled(true);
        });
      });
    };

    const handleLoad = () => {
      pageLoaded = true;
      setScrolled(isScrolled());
      enableTransitions();
    };

    const handleScroll = () => setScrolled(isScrolled());

    const handleViewportChange = (event) => {
      setTransitionsEnabled(false);
      if (event.matches) {
        setMenuOpen(false);
      }
      enableTransitions();
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    if (pageLoaded) {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad, { once: true });
    }

    desktop.addEventListener("change", handleViewportChange);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("load", handleLoad);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", handleViewportChange);
    };
  }, []);

  return (
    <header
      id="header"
      className={joinValues([
        styles.header,
        transitionsEnabled ? "" : styles.noTransitions,
        menuOpen ? styles.menuOpen : "",
        scrolled ? styles.scrolled : "",
      ])}
    >
      <div className={styles.container}>
        <div className={styles.bar}>
          <a
            className={styles.logo}
            href={`#${ids.home}`}
            aria-label={common.accessibility.goHome}
          >
            <Image
              className={styles.logoImage}
              src={home.logo}
              alt={home.logoAlt}
              loading="eager"
            />
          </a>

          <nav
            className={joinValues([styles.nav, menuOpen ? styles.navOpen : ""])}
            id="main-menu"
            aria-label={common.navigation.mainLabel}
            onClick={(event) => {
              if (event.target.closest("a")) setMenuOpen(false);
            }}
          >
            <div className={styles.navCard}>
              <div className={styles.navLinks}>
                <a href={`#${ids.home}`}>{common.navigation.home}</a>
                <a href={`#${ids.about}`}>{common.navigation.about}</a>
                <div className={styles.navbarDropdown}>
                  <Dropdown label={common.navigation.services}>
                    {home.services.items.map((service) => (
                      <a
                        className={styles.dropdownLink}
                        href={`#${service.id}`}
                        key={service.id}
                      >
                        {service.title}
                      </a>
                    ))}
                  </Dropdown>
                </div>
                <a href={`#${ids.projects}`}>{common.navigation.projects}</a>
                <a href={`#${ids.contact}`}>{common.navigation.contact}</a>
              </div>
              <Button className={styles.mobileCta} href={`#${ids.contact}`}>
                {common.actions.requestQuote}
              </Button>
            </div>
          </nav>

          <div className={styles.actions}>
            <Button className={styles.cta} href={`#${ids.contact}`} arrow>
              {common.actions.requestQuote}
            </Button>
            <button
              className={styles.burger}
              type="button"
              aria-label={
                menuOpen
                  ? common.accessibility.closeMenu
                  : common.accessibility.openMenu
              }
              aria-expanded={menuOpen}
              aria-controls="main-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name={menuOpen ? "xmark" : "bars"} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
