import "./App.css";

import { Routes, Route, Navigate } from "react-router";

import LoginPage from "./pages/login_page/LoginPage";
import HomePage from "./pages/home_page/HomePage";

import { useAuth } from "./store/AuthContext";
import Navbar from "./components/navbar/Navbar";
import ExceptionFormPage from "./pages/exception_form_page/ExceptionFormPage";
import ErrorPage from "./pages/error_page/ErrorPage";
import StaticDataHistoryPage from "./pages/static_data_history_page/StaticDataHistoryPage";

function App() {
  const { auth } = useAuth();

  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            !auth ? (
              <Navigate to="/login" replace />
            ) : (
              <Navigate to="/home" replace />
            )
          }
        />
        <Route
          path="/login"
          element={!auth ? <LoginPage /> : <Navigate to="/home" replace />}
        />
        <Route
          path="/home"
          element={auth ? <HomePage /> : <Navigate to="/login" replace />}
        />

        <Route
          path="/exceptionForm/:type"
          element={auth ? <ExceptionFormPage /> : <Navigate to="/error" repleace/>}
        />
        <Route
          path="/history/:type"
          element={auth ? <StaticDataHistoryPage /> : <Navigate to="/error" repleace/>}
        />
        <Route path="/error" element={<ErrorPage />} />
        <Route path="/*" element={<ErrorPage />} />
      </Routes>
    </>
  );
}

export default App;
