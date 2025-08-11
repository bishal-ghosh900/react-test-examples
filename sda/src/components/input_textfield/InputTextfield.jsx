import React, { useState } from "react";
import styles from "./InputTextfield.module.css";
import { useExceptionFormData } from "../../store/ExceptionFormContext";
import { useParams } from "react-router";

export default function InputTextfield({ id, label, value, disabled }) {
  const [fieldVal, setFieldVal] = useState(value);
  const { changeFormData } = useExceptionFormData();
  const { type } = useParams();

  const handleChange = (e) => {
    const val = e.target.value;
    setFieldVal(val);
    changeFormData(id, val, [type]);
  };

  return (
    <div className={styles.inputTextfield}>
      <label htmlFor={id}>{label}</label>
      <input
        type="text"
        id={id}
        name={label}
        placeholder={label}
        value={fieldVal}
        onChange={handleChange}
        disabled={disabled}
      />
    </div>
  );
}
