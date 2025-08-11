import { createContext, use, useState } from "react";

import React from "react";

const initialStaticData = [
  {
    type: "fieldCheck",
    createdBy: "oh17ue",
    createdAt: "2025-04-25T13:39:29.336Z",
    id: "oh17ue",
    spVer: "4.0",
    expCat: "LIM",
    expCode: "MISFACOUT",
    solCode: "ZERO",
    bussKey: "asdasdasd",
    expType: "NEG",
    fieldName: "adasds",
    expText: "najflbajbasd",
    description: "asdafbvafsvcdvvavavva",
    checksum: "0.00",
  }
];

const StaticDataStoreContext = createContext({
  staticDataStore: initialStaticData,
  pushEntry: () => {},
  getEntry: () => {},
  deleteEntry: () => {},
});

export default function StaticDataStoreProvider({ children }) {
  const [staticDataStore, setStaticDataStore] = useState(
    structuredClone(initialStaticData)
  );

  const pushEntry = (entry) => {
    const newStaticDataStore = [...structuredClone(staticDataStore), entry];
    setStaticDataStore(newStaticDataStore);
  };

  const getEntry = (createdBy, createdAt) => {
    return staticDataStore.find(
      entry => entry.createdBy === createdBy && entry.createdAt === createdAt
    );
  };

  const deleteEntry = (createdBy, createdAt) => {
    const newstaticDataStore = structuredClone(staticDataStore).filter(
      (entry) => entry.createdBy !== createdBy && entry.createdAt !== createdAt
    );
    setStaticDataStore(newstaticDataStore);
  };

  return (
    <StaticDataStoreContext
      value={{ staticDataStore, pushEntry, getEntry, deleteEntry }}
    >
      {children}
    </StaticDataStoreContext>
  );
}

export const useStaticDataStore = () => use(StaticDataStoreContext);
