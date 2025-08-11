import styles from "./HomePage.module.css";

import { useOptionsContext } from "../../store/OptionTypeContext";
import DropdownBar from "../../components/dropdown_bar/DropdownBar";
import Overlay from "../../components/overlay/Overlay";
import { useAppContext } from "../../store/AppContext";


export default function HomePage() {
  const { anyOptionActive, setDropdownInActive } = useOptionsContext();
  const { appName } = useAppContext();

  return (
    <div className={styles.homepage}>
      <Overlay
        condition={anyOptionActive()}
        onOverlayClick={setDropdownInActive}
      />
      <DropdownBar />
      <div className={styles.welcomeMessage}>
        <h2>Welcome to </h2>
        <h1>{appName}</h1>
      </div>
    </div>
  );
}
