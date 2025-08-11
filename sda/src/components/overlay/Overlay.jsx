import React from "react";
import styles from './Overlay.module.css';

export default function Overlay({ condition, onOverlayClick }) {
  return (
    <div
      onClick={onOverlayClick}
      className={
        condition
          ? styles.dropdownContainerActive
          : styles.dropdownContainerInActive
      }
    ></div>
  );
}
