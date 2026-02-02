import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("popx_session"));
    if (user) {
      setCurrentUser(user);
    }
    setLoading(false);
  }, []);

  const signup = (userData) => {
    const users = JSON.parse(localStorage.getItem("popx_users") || "[]");

    if (users.some(u => u.email === userData.email)) {
      throw new Error("Email already registered");
    }

    users.push(userData);
    localStorage.setItem("popx_users", JSON.stringify(users));

    localStorage.setItem("popx_session", JSON.stringify(userData));
    setCurrentUser(userData);
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("popx_users") || "[]");
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem("popx_session", JSON.stringify(user));
      setCurrentUser(user);
    } else {
      throw new Error("Invalid email or password");
    }
  };

  const logout = () => {
    localStorage.removeItem("popx_session");
    setCurrentUser(null);
  };

  const updateUser = (data) => {
    const updatedUser = { ...currentUser, ...data };
    localStorage.setItem("popx_session", JSON.stringify(updatedUser));
    setCurrentUser(updatedUser);

    const users = JSON.parse(localStorage.getItem("popx_users") || "[]");
    const userIndex = users.findIndex(u => u.email === currentUser.email);
    if (userIndex !== -1) {
      users[userIndex] = updatedUser;
      localStorage.setItem("popx_users", JSON.stringify(users));
    }
  }

  const value = {
    currentUser,
    signup,
    login,
    logout,
    updateUser
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
