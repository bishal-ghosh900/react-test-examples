import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { AuthProvider } from "./store/AuthContext.jsx";
import { OptionTypeProvider } from "./store/OptionTypeContext.jsx";
import { AppContextProvider } from "./store/AppContext.jsx";
import { ExceptionFormDataProvider } from "./store/ExceptionFormContext.jsx";
import StaticDataStoreProvider from "./store/StaticDataStoreContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppContextProvider>
      <ExceptionFormDataProvider>
        <StaticDataStoreProvider>
          <AuthProvider>
            <OptionTypeProvider>
              <BrowserRouter>
                <App />
              </BrowserRouter>
            </OptionTypeProvider>
          </AuthProvider>
        </StaticDataStoreProvider>
      </ExceptionFormDataProvider>
    </AppContextProvider>
  </StrictMode>
);
