import { createContext, use, useEffect, useState } from "react";
import types from "../utils/exception_type";

const initialFormData = {
  [types.fieldCheck]: {
    id: {
      id: "id",
      label: "Id",
      value: "",
    },
    spVer: {
      id: "spVer",
      label: "Starters Package Version",
      value: "",
      options: [{ title: "4.0", value: "4.0" }],
    },
    expCat: {
      id: "expCat",
      label: "Exception category",
      value: "",
      options: [
        { title: "ORG", value: "ORG" },
        { title: "LIM", value: "LIM" },
        { title: "OUT", value: "OUT" },
        { title: "CVA", value: "CVA" },
        { title: "RAT", value: "RAT" },
      ],
    },
    expCode: {
      id: "expCode",
      label: "Exception code",
      value: "",
    },
    solCode: {
      id: "solCode",
      label: "Solution code",
      value: "",
      options: [
        { title: "ZERO", value: "ZERO" },
        { title: "IGNORED", value: "IGNORED" },
      ],
    },
    bussKey: {
      id: "bussKey",
      label: "Business key",
      value: "",
    },
    expType: {
      id: "expType",
      label: "Exception type",
      value: "",
      options: [
        { title: "MISSING", value: "MIS" },
        { title: "NEGATIVE", value: "NEG" },
        { title: "FORMATTING", value: "FOR" },
      ],
    },
    fieldName: {
      id: "fieldName",
      label: "Field name",
      value: "",
    },
    expText: {
      id: "expText",
      label: "Exception text",
      value: "",
    },
    description: {
      id: "description",
      label: "System vortex description",
      value: "",
    },
    checksum: {
      id: "checksum",
      label: "Checksum error percentage",
      value: "0.00",
    },
  },

  [types.fra]: {
    id: {
      id: "id",
      label: "Id",
      value: "",
    },
    spVer: {
      id: "spVer",
      label: "Starters Package Version",
      value: "",
      options: [{ title: "4.0", value: "4.0" }],
    },
    expCat: {
      id: "expCat",
      label: "Exception category",
      value: "",
      options: [
        { title: "ORG", value: "ORG" },
        { title: "LIM", value: "LIM" },
        { title: "OUT", value: "OUT" },
        { title: "CVA", value: "CVA" },
        { title: "RAT", value: "RAT" },
      ],
    },
    expCode: {
      id: "expCode",
      label: "Exception code",
      value: "",
    },
    solCode: {
      id: "solCode",
      label: "Solution code",
      value: "",
      options: [
        { title: "MAPPING", value: "MAPPING" },
        { title: "DEFAULTING", value: "DEFAULTING" },
      ],
    },
    bussKey: {
      id: "bussKey",
      label: "Business key",
      value: "",
    },
    expType: {
      id: "expType",
      label: "Exception type",
      value: "",
      options: [{ title: "FRA", value: "FIELD_RELATED_ACTIVITY" }],
    },
    fieldName: {
      id: "fieldName",
      label: "Field name",
      value: "",
    },
    expText: {
      id: "expText",
      label: "Exception text",
      value: "",
    },
    description: {
      id: "description",
      label: "System vortex description",
      value: "",
    },
    checksum: {
      id: "checksum",
      label: "Checksum error percentage",
      value: "0.00",
    },
  },

  [types.condition]: {
    id: {
      id: "id",
      label: "Id",
      value: "",
    },
  },
  [types.coding]: {
    id: {
      id: "id",
      label: "Id",
      value: "",
    },
  },
};

const ExceptionFormContext = createContext({
  formData: structuredClone(initialFormData),
  changeFormData: () => {},
  clearFormData: () => {},
  changeFormDataBatch: () => {},
});

export const ExceptionFormDataProvider = ({ children }) => {
  const [formData, setFormData] = useState(structuredClone(initialFormData));

  const changeFormData = (prop, newVal, types) => {
    const newFormData = structuredClone(formData);
    for (const type of types) {
      newFormData[type][prop].value = newVal;
    }
    setFormData(newFormData);
  };

  const changeFormDataBatch = (store) => {
    const newFormData = structuredClone(formData);
    const excludes = ["createdAt", "createdBy", "type"];
    for (const key in store) {
      if (store.hasOwnProperty(key) && !excludes.includes(key)) {
        const type = store.type;
        if (newFormData[type]?.[key]) {
          newFormData[type][key] = {
            ...newFormData[type][key],
            value: store[key],
          };
        }
      }
    }
    setFormData(newFormData);
  };

  const clearFormDataExcept = (exceptKeys) => {
    const newFormData = structuredClone(formData);
    const newTypes = [types.fieldCheck, types.fra];
    for (const type of newTypes) {
      for (const key in newFormData[type]) {
        if (!exceptKeys.includes(key)) {
          newFormData[type][key].value = "";
        }
      }
    }
    setFormData(newFormData);
  };

  return (
    <ExceptionFormContext
      value={{
        formData,
        changeFormData,
        clearFormDataExcept,
        changeFormDataBatch,
      }}
    >
      {children}
    </ExceptionFormContext>
  );
};

export const useExceptionFormData = () => use(ExceptionFormContext);
