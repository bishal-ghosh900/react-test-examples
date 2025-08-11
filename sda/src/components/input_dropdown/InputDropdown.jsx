import React from "react";
import styles from "./InputDropdown.module.css";
import { useExceptionFormData } from "../../store/ExceptionFormContext";
import { useParams } from "react-router";

export default function InputDropdown({ id, label, options, value }) {
  const { type } = useParams();
  const { changeFormData } = useExceptionFormData();

  const handleSelect = (e) => {
    const selectedValue = e.target.value;
    if (selectedValue !== "select") {
      changeFormData(id, selectedValue, [type]);
    }
  };


  return (
    <div className={styles.inputDropdown}>
      <label htmlFor={id}>{label}</label>
      <select
        onChange={handleSelect}
        id={id}
        name={label}
        defaultValue={value.length !== 0 ? value : "select"}
      >
        <option value={"select"} disabled>
          Select a value
        </option>
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.title}
          </option>
        ))}
      </select>
    </div>
  );
}
