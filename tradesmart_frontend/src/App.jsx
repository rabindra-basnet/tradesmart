import React, { useState, useEffect, useCallback } from "react";
import "./App.css";
import { FrappeProvider } from "frappe-react-sdk";
import Login from "./Auth/Login";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Homepage from "./components/Homepage";
import Tradesmart from "./components/Tradesmart";
// import CorporateRegistration from "./components/CorporateRegistration";
import LCIssuance from "./components/LCIssuance";
// import LCIssuanceForm from "./components/LCIssuanceForm";
// import LCIssuanceForm from "./components/LcIssuanceFormcopy";
import LCIssuanceForm from "./components/LCIssuanceFormao";
import BankGuarantee from "./components/BankGuarantee";
import BankGuaranteeForm from "./components/BankGuaranteeForm";
// import Corporate from "./components/Corporate";
// import LendSmart from "./components/Lendsmart";
// import TokenGenerator from "./components/experiments/GenerateToken";
// import Onboarding from "./components/Onboarding";
// import OnboardingRegistration from "./components/OnboardingRegistration";
// import SMEBPM from "./components/SMEBPM";
// import SMEForm from "./components/SMEForm";
// import CorporateOnBoardingForm from "./components/experiments/CorporateOnBoardingForm";
// import RetailLoanProduct from "./components/RetailLoanProduct";

function App() {
  const getSiteName = () => {
    if (
      window.frappe?.boot?.versions?.frappe &&
      (window.frappe.boot.versions.frappe.startsWith("15") ||
        window.frappe.boot.versions.frappe.startsWith("16"))
    ) {
      return window.frappe.boot.sitename ?? import.meta.env.VITE_SITE_NAME;
    }
    return import.meta.env.VITE_SITE_NAME;
  };

  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState({});

  const [accounts, setAccounts] = useState([]);
  const [LcIssuances, setLcIssuances] = useState([]);

  // Check for stored user in local storage on mount
  const checkSession = async () => {
    try {
      const response = await fetch(
        "http://192.168.10.3:8001/api/method/frappe.auth.get_logged_user",
        {
          credentials: "include", // Send cookies with the request
        }
      );

      if (response.ok) {
        const data = await response.json();
        console.log(data);
        if (data.message) {
          // setUserData({ username: data.message });
          setUser(data.message);
        }
      }
    } catch (error) {
      console.error("Session check error:", error);
    }
  };

  useEffect(() => {
    // const storedUser = localStorage.getItem("currentUser");
    // if (storedUser) {
    //   setUser(JSON.parse(storedUser));
    // }
    checkSession();
  }, []);

  const handleLogin = (userData) => {
    console.log("User Data", userData);
    setUserData(userData);
    setUser(userData.full_name);
    console.log("The current User is: ", userData.full_name);
    localStorage.setItem("currentUser", JSON.stringify(userData.full_name)); // Store user in local storage
  };

  const handleLogout = () => {
    setUser(null); // Reset currentUser  on logout
    localStorage.removeItem("currentUser"); // Remove user from local storage
  };

  const handleAddAccount = (account) => {
    setAccounts([...accounts, account]);
  };

  const handleAddLcIssuance = (LcIssuance) => {
    setLcIssuances([...LcIssuances, LcIssuance]);
  };

  const toggleAccountStatus = (index) => {
    const updatedAccounts = [...accounts];
    updatedAccounts[index].isActive = !updatedAccounts[index].isActive; // Toggle the active status
    setAccounts(updatedAccounts); // Update the state
  };

  return (
    <div className="App">
      <FrappeProvider
        socketPort={import.meta.env.VITE_SOCKET_PORT}
        siteName={getSiteName()}
      >
        <Router>
          <Navbar user={user} handleLogout={handleLogout} />
          {/* Pass user to Navbar */}
          <Routes>
            <Route
              path="/tradesmart_frontend"
              element={<Homepage handleLogin={handleLogin} />}
            />{" "}
            {/* Default route */}
            <Route
              path="/tradesmart_frontend/login"
              element={
                !user ? (
                  <Login handleLogin={handleLogin} />
                ) : (
                  <Navigate to="/tradesmart_frontend" />
                )
              }
            />
            {/* <Route
              path="/tradesmart_frontend/onboarding"
              element={
                user ? (
                  <Onboarding
                    user={user}
                    onToggleStatus={toggleAccountStatus}
                  />
                ) : (
                  <Login handleLogin={handleLogin}></Login>
                )
              }
            /> */}
            {/* <Route
              path="/tradesmart_frontend/onboarding/onboarding-registration"
              element={
                user ? (
                  <OnboardingRegistration />
                ) : (
                  <Login handleLogin={handleLogin} />
                )
              }
            /> */}
            <Route
              path="/tradesmart_frontend/tradesmart"
              element={
                user ? (
                  <Tradesmart />
                ) : (
                  <Login handleLogin={handleLogin}></Login>
                )
              }
            />
            {/* <Route
              path="/tradesmart_frontend/tradesmart/corporate"
              element={
                user ? (
                  <Corporate
                    accounts={accounts}
                    user={user}
                    onToggleStatus={toggleAccountStatus}
                  />
                ) : (
                  <Login handleLogin={handleLogin}></Login>
                )
              }
            /> */}
            {/* <Route
              path="/tradesmart_frontend/tradesmart/corporate/corporate-registration"
              element={
                user ? (
                  <CorporateRegistration
                    userData={userData}
                    onAddAccount={handleAddAccount}
                  />
                ) : (
                  <Login handleLogin={handleLogin} />
                )
              }
            /> */}
            <Route
              path="/tradesmart_frontend/tradesmart/lc-issuance"
              element={
                user ? (
                  <LCIssuance LcIssuances={LcIssuances} user={user} />
                ) : (
                  <Login handleLogin={handleLogin}></Login>
                )
              }
            />
            <Route
              path="/tradesmart_frontend/tradesmart/lc-issuance/lc-issuance-apply"
              element={
                user ? (
                  <LCIssuanceForm onAddLcIssuance={handleAddLcIssuance} />
                ) : (
                  <Login handleLogin={handleLogin}></Login>
                )
              }
            />
            <Route
              path="/tradesmart_frontend/tradesmart/bank-guarantee"
              element={
                user ? (
                  <BankGuarantee
                    onAddLcIssuance={handleAddLcIssuance}
                    user={user}
                  />
                ) : (
                  <Login handleLogin={handleLogin}></Login>
                )
              }
            />
            <Route
              path="/tradesmart_frontend/tradesmart/bank-guarantee/bank-guarantee-form"
              element={
                user ? (
                  <BankGuaranteeForm onAddLcIssuance={handleAddLcIssuance} />
                ) : (
                  <Login handleLogin={handleLogin}></Login>
                )
              }
            />
            {/* <Route
              path="/tradesmart_frontend/lendsmart"
              element={
                user ? <LendSmart /> : <Login handleLogin={handleLogin}></Login>
              }
            />
            <Route
              path="/tradesmart_frontend/lendsmart/sme"
              element={
                user ? (
                  <SMEBPM onAddLcIssuance={handleAddLcIssuance} user={user} />
                ) : (
                  <Login handleLogin={handleLogin}></Login>
                )
              }
            /> */}
            {/* <Route
              path="/tradesmart_frontend/lendsmart/sme/sme-form"
              element={
                user ? (
                  <SMEForm onAddLcIssuance={handleAddLcIssuance} />
                ) : (
                  <Login handleLogin={handleLogin}></Login>
                )
              }
            /> */}
            {/* <Route
              path="/tradesmart_frontend/corporate-onboarding-form"
              element={<CorporateOnBoardingForm />}
            /> */}
            {/* <Route
              path="/tradesmart_frontend/generate-token"
              element={<TokenGenerator />}
            /> */}
            {/* <Route
              path="/tradesmart_frontend/retail-loan"
              element={<RetailLoanProduct />}
            /> */}
          </Routes>
        </Router>
      </FrappeProvider>
    </div>
  );
}

export default App;
