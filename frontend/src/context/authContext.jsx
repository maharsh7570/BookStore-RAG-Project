// import React, { createContext, useContext, useEffect, useState } from "react";

// const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const saved = localStorage.getItem("bookstore_user");
//     if (saved) {
//       setUser(JSON.parse(saved));
//     }
//     setLoading(false);
//   }, []);

//   const isAuthenticated = !!user;
//   const isAdmin = user?.role === "admin";

//   const login = async (credentials) => {
//     const data = await loginUser(credentials);

//     const userData = {
//       email: data.email,
//       role: data.role,
//       token: data.token,
//     };

//     localStorage.setItem("user", JSON.stringify(userData));
//     setUser(userData);
//   };

//   const logout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//   };
 

//   return (
//     <AuthContext.Provider
//       value={{ user, loading, isAuthenticated, isAdmin, login, logout }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   const ctx = useContext(AuthContext);
//   if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
//   return ctx;
// }



import { createContext, useContext, useState } from "react";
import { loginUser, registerUser } from "../services/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const isAuthenticated = !!user;
  const isAdmin = user?.role?.toLowerCase() === "admin";

  const login = async (credentials) => {
    const response = await loginUser(credentials);
    const data = response.data;

    const userData = {
      email: data.email,
      role: data.role,
      token: data.token,
    };

    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, isAdmin, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
};
