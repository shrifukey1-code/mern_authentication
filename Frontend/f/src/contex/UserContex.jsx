import { createContext } from "react";
import { useState } from "react";

export const dataContext = createContext(null);

export const UserContext = ({ children }) => {
      const [newdata, setnewdata] = useState(null);
  const value = {newdata, setnewdata};

  return <dataContext.Provider value={value}>
                     {children}
            </dataContext.Provider>;
};

