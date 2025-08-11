import React from "react";
import { useNavigate } from "react-router";
import { useExceptionFormData } from "../../store/ExceptionFormContext";
import { useStaticDataStore } from "../../store/StaticDataStoreContext";
import { convertDateToString } from "../../utils/methods";
import styles from "./StaticDataHistoryPage.module.css";

export default function StaticDataHistoryPage() {
  const { staticDataStore } = useStaticDataStore();
  const navigate = useNavigate();
  const { changeFormDataBatch } = useExceptionFormData();

  const handleUseClick = (index) => {
    const store = structuredClone(staticDataStore[index]);
    if (store) {
      changeFormDataBatch(store);
      navigate(`/exceptionForm/${store.type}`);
    }
  };

  return (
    <div className={styles.staticDataPage}>
      <table className={styles.historyTable}>
        <thead>
          <tr>
            <th className={styles.header}>Created By</th>
            <th className={styles.header}>Created At</th>
            <th className={styles.header}>Exception Type</th>
            <th className={styles.header}>Use Template</th>
          </tr>
        </thead>
        <tbody>
          {staticDataStore.map((data, index) => (
            <tr key={`${data.createdAt} ${index}`}>
              <td className={styles.data}>{data.createdBy}</td>
              <td className={styles.data}>
                {convertDateToString(data.createdAt)}
              </td>
              <td className={styles.data}>{data.type}</td>
              <td className={styles.data}>
                <button
                  onClick={() => handleUseClick(index)}
                  className={styles.useBtn}
                >
                  Use
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
