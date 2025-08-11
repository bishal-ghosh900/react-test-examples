import React from "react";
import styles from "./Dropdown.module.css";
import { FaCaretDown } from "react-icons/fa";
import { Link } from "react-router";

export default function Dropdown({
  title,
  name,
  active,
  options,
  handleClick,
  to,
}) {
  return (
    <div
      onClick={handleClick}
      title={title}
      className={
        active ? styles.dropdownOptionActive : styles.dropdownOptionInActive
      }
    >
      <div className={styles.optionTitle}>
        {name}
        <FaCaretDown className={styles.optionCaret} />
      </div>

      <div className={
          active ? styles.dropdownContentActive : styles.dropdownContentInActive
        }
      >
        {options.map(({ title, to }) => (
          <Link key={title} to={to} className={styles.options}>
            {title}
          </Link>
        ))}
      </div>
    </div>
  );
}
