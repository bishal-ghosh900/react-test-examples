import React from "react";
import styles from "./DropdownBar.module.css";
import Dropdown from "../dropdown/Dropdown";
import { useOptionsContext } from "../../store/OptionTypeContext";

export default function DropdownBar() {
  const { optionsState, setActiveDropdownOption } = useOptionsContext();

  return (
    <div className={styles.contentMenuContainer}>
      {optionsState.map((option, index) => (
        <Dropdown
          handleClick={() => setActiveDropdownOption(index)}
          key={index}
          {...option}
        />
      ))}
    </div>
  );
}
