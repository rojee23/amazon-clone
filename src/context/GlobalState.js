import { createContext, useContext, useReducer } from "react";
import AppReducer, { initialState } from "./AppReducer";

// Create a global context to share state across the entire app
const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  // useReducer manages global state (user, basket, etc.)
  // AppReducer = function that updates state based on action type
  // initialState = default values for the global state
  const [state, dispatch] = useReducer(AppReducer, initialState);

  return (
    // Provide state + dispatch to all components in the app
    <GlobalContext.Provider value={{ state, dispatch }}>
      {children} {/* Render the entire application inside the provider */}
    </GlobalContext.Provider>
  );
};

// Custom hook to easily access global state from any component
export const useAuth = () => useContext(GlobalContext);
