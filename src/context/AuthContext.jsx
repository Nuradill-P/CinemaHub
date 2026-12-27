import PropTypes from "prop-types";
import { createContext, useContext, useState } from "react";
import { readPreference, savePreference } from "./preferenceStorage";

const AuthContext = createContext(null);
const sessionKey = "cinemahub-demo-user";

function loadUser() {
  const name = readPreference(sessionKey, null)?.name;
  return typeof name === "string" && [...name.trim()].length >= 2
    ? { name: name.trim() }
    : null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser);

  function login(name, email) {
    const demoUser = { name: name.trim() };
    setUser({ ...demoUser, email: email?.trim() });
    savePreference(sessionKey, demoUser);
  }

  function logout() {
    setUser(null);
    try {
      localStorage.removeItem(sessionKey);
    } catch {
      // При заблокированном хранилище завершаем сессию в памяти.
    }
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: user !== null, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

AuthProvider.propTypes = { children: PropTypes.node.isRequired };

export function useAuth() {
  return useContext(AuthContext);
}
