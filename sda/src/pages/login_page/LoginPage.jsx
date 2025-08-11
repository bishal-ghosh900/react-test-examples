import React, { useRef, useState } from "react";
import ingLogo from "../../assets/ing-logo.jpg";
import ctsLogo from "../../assets/cts-logo.jpg";
import styles from "./LoginPage.module.css";
import { useNavigate } from "react-router";
import { useAuth } from "../../store/AuthContext";
import { useExceptionFormData } from "../../store/ExceptionFormContext";
import types from "../../utils/exception_type";

export default function LoginPage() {
  const usernameRef = useRef();
  const passwordRef = useRef();
  const navigate = useNavigate();
  const [isAuthFail, setAuthFail] = useState(false);
  const { login } = useAuth();
  const { changeFormData } = useExceptionFormData();

  const handleClick = (e) => {
    e.preventDefault();
    const loginAuth = {
      username: usernameRef.current.value,
      password: passwordRef.current.value,
    };
    const isAuthenticated = login(loginAuth);
    if (isAuthenticated) {
      setAuthFail(false);
      changeFormData("id", loginAuth.username, [
        types.fieldCheck,
        types.fra,
        types.condition,
        types.coding,
      ]);
      navigate("/home", { replace: true });
    } else {
      usernameRef.current.innerText = "";
      passwordRef.current.innerText = "";
      setAuthFail(true);
    }
  };

  return (
    <div className={styles.loginFormContainer}>
      <form className={styles.loginForm} onSubmit={handleClick}>
        <div className={styles.logoContainer}>
          <img className={styles.ingLogo} src={ingLogo} alt="ing logo" />
          <img className={styles.ctsLogo} src={ctsLogo} alt="cts logo" />
        </div>
        <h1>LOGIN</h1>
        <input ref={usernameRef} type="username" placeholder="Username" />
        <input ref={passwordRef} type="password" placeholder="Password" />
        {isAuthFail && <p>username or password is wrong</p>}
        <input type="submit" className={styles.loginBtn} value="Login" />
        <a href="#">need any help?</a>
      </form>
    </div>
  );
}
