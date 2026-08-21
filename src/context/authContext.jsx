// import React, { createContext, useState, useEffect, useContext } from 'react';
// import axios from 'axios';
// import { navContext } from './navContext';

// export const authContext = createContext({
//   isAuthenticated: false,
//   refreshAuth: () => {}
// });

// export const AuthProvider = ({ children }) => {
//   const { Endpoint } = useContext(navContext);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);

//   const refreshAuth = async () => {
//     try {
//       const res = await axios.get(`${Endpoint}admin/get/A_checksession.php`);
//       setIsAuthenticated(res.data.authenticated);
//     } catch (e) {
//       setIsAuthenticated(false);
//     }
//   };

//   // Run once on mount to initialise auth state
//   useEffect(() => {
//     refreshAuth();
//   }, []);

//   return (
//     <authContext.Provider value={{ isAuthenticated, refreshAuth }}>
//       {children}
//     </authContext.Provider>
//   );
// };

import React, { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import { navContext } from "./navContext";

export const authContext = createContext({
  isAuthenticated: false,
  refreshAuth: () => { },
  logout: () => { },
});

export const AuthProvider = ({ children }) => {
  const { Endpoint } = useContext(navContext);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const refreshAuth = async () => {
    try {
      const res = await axios.get(
        `${Endpoint}admin/get/A_checksession.php`,
        {
          withCredentials: true,
        }
      );

      setIsAuthenticated(res.data.authenticated);
    } catch (e) {
      setIsAuthenticated(false);
    }
  };

  const logout = async () => {
    try {
      await axios.post(
        `${Endpoint}admin/put/A_logout.php`,
        {},
        {
          withCredentials: true,
        }
      );
    } catch (e) {
      console.error("Logout request failed:", e);
    } finally {
      setIsAuthenticated(false);
    }
  };

  useEffect(() => {
    refreshAuth();
  }, []);

  return (
    <authContext.Provider
      value={{ isAuthenticated, refreshAuth, logout }}
    >
      {children}
    </authContext.Provider>
  );
};