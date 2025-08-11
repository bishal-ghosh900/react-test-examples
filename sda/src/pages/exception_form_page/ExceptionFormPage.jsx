import styles from "./ExceptionFormPage.module.css";
import InputTextfield from "../../components/input_textfield/InputTextfield";
import InputDropdown from "../../components/input_dropdown/InputDropdown";
import { useExceptionFormData } from "../../store/ExceptionFormContext";
import { useNavigate, useParams } from "react-router";
import { useStaticDataStore } from "../../store/StaticDataStoreContext";
import { useAuth } from "../../store/AuthContext";
import { useState } from "react";

export default function ExceptionFormPage() {
  const { type } = useParams();
  const { auth } = useAuth();
  const [ requiredText, setRequiredText ] = useState('');
  const { pushEntry } = useStaticDataStore();
  const { formData, clearFormDataExcept } = useExceptionFormData();
  const [ fileList, setFileList ] = useState([]);
  const navigate = useNavigate();
  const url = 'http://192.168.176.26:8080/api';

  const handleBack = () => {
    clearFormDataExcept(["id", "checksum"]);
    navigate(-1);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const newFormData = structuredClone(formData);
    const formEntry = Object.fromEntries(
      Object.entries(newFormData[type]).map(([key, val]) => [key, val.value])
    );
    const entry = {
      type,
      createdBy: auth.username,
      createdAt: new Date(),
      ...formEntry,
      id: auth.username,
    };

    for(const key in entry) {
      if(!entry[key]) {
        setRequiredText('*All fields should be filled*')
        return;
      }
    }

    pushEntry(entry);
    const res = await fetch(url + '/exp', {
      method: 'POST',
      body: JSON.stringify(entry),
      headers: { "Content-Type": "application/json" }
    });
    await res.json();

    
    const fileRes = await fetch(url + '/getFiles');
    const list = await fileRes.json();
    console.log(list);
    setFileList([...list])
  };

  return (
    <div className={styles.exceptionFormPage}>
      <form onSubmit={handleSave}>
        <div className={styles.inputFieldsContainer}>
          <InputTextfield
            id={formData[type].id.id}
            label={formData[type].id.label}
            value={formData[type].id.value}
            disabled={true}
          />
          <InputDropdown
            id={formData[type].spVer.id}
            label={formData[type].spVer.label}
            value={formData[type].spVer.value}
            options={structuredClone(formData[type].spVer.options)}
          />

          <InputDropdown
            id={formData[type].expCat.id}
            label={formData[type].expCat.label}
            value={formData[type].expCat.value}
            options={structuredClone(formData[type].expCat.options)}
          />
          <InputTextfield
            id={formData[type].expCode.id}
            label={formData[type].expCode.label}
            value={formData[type].expCode.value}
          />
          <InputDropdown
            id={formData[type].solCode.id}
            label={formData[type].solCode.label}
            value={formData[type].solCode.value}
            options={structuredClone(formData[type].solCode.options)}
          />
          <InputTextfield
            id={formData[type].bussKey.id}
            label={formData[type].bussKey.label}
            value={formData[type].bussKey.value}
          />
          <InputDropdown
            id={formData[type].expType.id}
            label={formData[type].expType.label}
            value={formData[type].expType.value}
            options={structuredClone(formData[type].expType.options)}
          />
          <InputTextfield
            id={formData[type].fieldName.id}
            label={formData[type].fieldName.label}
            value={formData[type].fieldName.value}
          />
          <InputTextfield
            id={formData[type].expText.id}
            label={formData[type].expText.label}
            value={formData[type].expText.value}
          />
          <InputTextfield
            id={formData[type].description.id}
            label={formData[type].description.label}
            value={formData[type].description.value}
          />
          <InputTextfield
            id={formData[type].checksum.id}
            label={formData[type].checksum.label}
            value={formData[type].checksum.value}
          />
        </div>
        <div className={styles.required}><p>{requiredText}</p></div>
        <div className={styles.btnContainer}>
          <button type="button" onClick={handleBack} className={styles.back}>
            Back
          </button>
          <button type="submit" className={styles.save}>
            Save
          </button>
        </div>

        <ul className={styles.fileList}>
          {
            fileList.map(file => (
              <li key={file} className={styles.file}><a key={file} href={`${url}/download/${file}`} target="_blank">{file}</a></li>
            ))
          }
        </ul>
      </form>
    </div>
  );
}
