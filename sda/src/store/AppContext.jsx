import { createContext, use, useState } from "react";

const AppContext = createContext({
  appName: "Exception Static Data Automation",
});

export const AppContextProvider = ({ children }) => {
  const appName = "Exception Static Data Automation";

  return <AppContext value={{ appName }}>{children}</AppContext>;
};

export const useAppContext = () => use(AppContext);
