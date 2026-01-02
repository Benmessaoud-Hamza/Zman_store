import React, { useState, createContext, useContext, useEffect } from "react";
import { UserDTO } from "@/types/user.type";
import { tokenToUser } from "@/utils/token.utils";
import { cities } from "morocco-cities";
import { City } from "@/types/city.type";

interface AppContextType {
  user: UserDTO | null;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<UserDTO | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    if (token) {
      const user = tokenToUser(token);
      console.log("user", user);
      if (user) {
        setUser(user);
      }
    }
  }, []);

  return (
    <AppContext.Provider value={{ user, setUser, cities: cities as City[] }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
};
