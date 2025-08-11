import React from "react";
import styles from "./Navbar.module.css";
import { useAuth } from "../../store/AuthContext";
import { FaUser } from "react-icons/fa";
import ingLogo from "../../assets/ing-logo.jpg";
import { useAppContext } from "../../store/AppContext";

export default function Navbar() {
  const { auth } = useAuth();
  const { appName } = useAppContext();
  return (
    <div className={styles.navbar}>
      <div className={styles.appTitle}>
        <img className={styles.ingLogo} src={ingLogo} alt="ing logo" />
        <p>{appName}</p>
      </div>
      {auth ? (
        <div className={styles.username}>
          <FaUser className={styles.userIcon} /> {auth.username}
        </div>
      ) : (
        <div className={styles.username}>Sign in</ div>
      )}
    </div>
  );
}
