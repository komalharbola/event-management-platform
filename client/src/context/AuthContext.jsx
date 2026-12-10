
import { createContext, useContext, useState, useEffect } from "react";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [organization, setOrganization] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore login when application loads
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;

      api.get("/api/auth/me")
        .then((response) => {
          setOrganization(response.data.organization);
        })
        .catch(() => {
          localStorage.removeItem("token");
          delete api.defaults.headers.common.Authorization;
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  // Login
  const login = async (email, password) => {
    const response = await api.post("/api/auth/login", {
      email,
      password
    });

    const { token, organization } = response.data;

    localStorage.setItem("token", token);

    api.defaults.headers.common.Authorization = `Bearer ${token}`;

    setOrganization(organization);
  };

  // Register
  const register = async (formData) => {
    const response = await api.post("/api/auth/register", formData);

    const { token, organization } = response.data;

    localStorage.setItem("token", token);

    api.defaults.headers.common.Authorization = `Bearer ${token}`;

    setOrganization(organization);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");

    delete api.defaults.headers.common.Authorization;

    setOrganization(null);
  };

  return (
    <AuthContext.Provider
      value={{
        organization,
        loading,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  return useContext(AuthContext);
};
