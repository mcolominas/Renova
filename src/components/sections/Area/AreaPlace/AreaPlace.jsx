import Icon from "../../../ui/Icon/Icon.jsx";
import { joinValues } from "../../../../utils/joinValues.js";
import styles from "./AreaPlace.module.css";

export default function AreaPlace({ place, primary = false }) {
  return (
    <span className={joinValues([styles.place, primary ? styles.primary : ""])}>
      {primary && <Icon name="map-pin" spaced />}
      {place}
    </span>
  );
}
