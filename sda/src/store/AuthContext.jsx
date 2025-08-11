import React, { createContext, use, useState } from "react";

const AuthContext = createContext({
  auth: {
    username: "",
    password: "",
  },
  login: () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(null);

  const login = ({ username, password }) => {
    if(username.toLowerCase('oh17ue') && password === '1234') {
        setAuth({ username, password });
        return true;
    }
    setAuth(null);
    return false;
  };

  const logout = () => setAuth(null);

  return (
    <AuthContext
      value={{
        auth,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext>
  );
};

export const useAuth = () => use(AuthContext); 
