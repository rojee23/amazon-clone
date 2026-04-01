import { React, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Login from "./components/Login";
import { auth } from "./firebase";
import { useAuth } from "./context/GlobalState";
import Home from "./components/Home";
import Checkout from "./components/Checkout";
import Payment from "./components/Payment";
import Orders from "./components/Orders";

const App = () => {
  // Get dispatch function from Context API
  // This allows us to update global state (user, basket, etc.)
  const { dispatch } = useAuth();

  // Listen for Firebase Authentication state changes
  // This runs once when the app loads
  useEffect(() => {
    auth.onAuthStateChanged((authUser) => {
      // Update global user state
      dispatch({
        type: "SET_USER",
        user: authUser || null, // If logged out → user = null
      });
    });
  }, [dispatch]);

  return (
    <div className="App">
      {/* Define all application routes */}
      <Routes>

        <Route
          path="/"
          element={
            <>
              <Header />  {/* Always show header */}
              <Home />
            </>
          }
        />

        <Route
          path="/payment"
          element={
            <>
              <Header />
              <Payment />
            </>
          }
        />

        <Route
          path="/orders"
          element={
            <>
              <Header />
              <Orders />
            </>
          }
        />

        <Route path="/login" element={<Login />} />

        <Route
          path="/checkout"
          element={
            <>
              <Header />
              <Checkout />
            </>
          }
        />

      </Routes>
    </div>
  );
};

export default App;