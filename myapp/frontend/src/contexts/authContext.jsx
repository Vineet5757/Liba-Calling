import axios from "axios";
import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

export const authContext = createContext(null);

const client = axios.create({
  baseURL: "http://localhost:5000/api/v1/users",
});

export const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

  const handleRegister = async (name, email, password) => {
    try {
      const request = await client.post("/register", {
        name,
        email,
        password,
      });

      if (request.status === 201) {
        setUserData(request.data.user ?? null);
        navigate("/auth");
        return request.data.message || "User registered successfully";
      }

      return request.data.message || "Registration failed";
    } catch (error) {
      const message = error?.response?.data?.message || "Registration failed";
      throw new Error(message);
    }
  };

  const handleLogin = async (email, password) => {
    try {
        const request = await client.post("/login", {
            email,
            password,
        });

        if (request.status === 200) {
          localStorage.setItem("token", request.data.token);
          setUserData(request.data.user ?? null);
          navigate("/");
          return request.data.message;
        }

        return request.data.message || "Login failed";
    } catch (error) {
        throw error;
    }
  };

  const data = {
    userData,
    setUserData,
    handleRegister,
    handleLogin,
  };

  return <authContext.Provider value={data}>{children}</authContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(authContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
