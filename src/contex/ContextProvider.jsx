import axios from "axios";
import React, { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

const authContext = createContext();

const ContextProvider = ({ children }) => {
  const [user, setuser] = useState(null);
  const login = (user) => {
    setuser(user);
  };

  const logout=()=>{
    localStorage.removeItem('token')
    setuser(null)
    toast.success("logout successfull")
  }

  useEffect(() => {
    const verifyuser = async () => {
      try {
        const res = await axios.get("https://note-dacr.onrender.com/api/auth/verify",{
          headers:{
            Authorization:`Bearer ${localStorage.getItem("token")}`
          }
        });
        if (res.data.success) {
          setuser(res.data.user);
        } else {
          setuser(null);
        }
      } catch (err) {
        console.log(err);
      }
    };
    verifyuser()
  }, []);
  return (
    <>
      <authContext.Provider value={{ user, login, logout }}>
        {children}
      </authContext.Provider>
    </>
  );
};

export const useAuth = () => useContext(authContext);
export default ContextProvider;
