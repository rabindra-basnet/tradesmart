import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./css/Navbar.css";
import Logo from "../assets/logo.png";
import { useFrappeAuth } from "frappe-react-sdk";
import { BsWindowDesktop } from "react-icons/bs";

const Navbar = ({ user, handleLogout }) => {
  const [currentUser, setCurrentUser] = useState(user);
  const navigate = useNavigate(); // Initialize useNavigate

  const handleLoginClick = () => {
    navigate("/tradesmart_frontend/login"); // Navigate to the login page
  };

  useEffect(() => {
    setCurrentUser(user);
  }, [user]);

  const handleUserLogout = async () => {
    try {
      const response = await fetch(
        "http://192.168.10.3:8001/api/method/tradesmart.api.user_logout",
        {
          method: "GET", // Logout doesn't need a body, so GET is sufficient
          headers: {
            "Content-Type": "application/json",
            Authorization: `f22c7e0d8ad50b0:f4472ef7930965c`, // Replace with valid API credentials
          },
        }
      );

      if (!response.ok) {
        const errorText = await response.text(); // Debugging response text
        throw new Error(`Logout failed: ${response.status} ${errorText}`);
      }

      const data = await response.json();

      if (data.message.success) {
        console.log(data.message.message);
        setCurrentUser(null);
        handleLogout();
        // Reset user-related state or perform any cleanup
        navigate("/tradesmart_frontend", { replace: true });
      } else {
        throw new Error(data.message.message || "Logout unsuccessful.");
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  //Handling the light and dark-mode
  // useEffect(() => {
  //   // Apply saved theme on initial load
  //   const savedTheme = localStorage.getItem("theme") || "light";
  //   const isDarkMode = savedTheme === "dark";
  //   document.documentElement.classList.toggle("dark", isDarkMode);

  //   // Set icons on load
  //   document
  //     .getElementById("light-icon")
  //     .classList.toggle("hidden", isDarkMode);
  //   document
  //     .getElementById("dark-icon")
  //     .classList.toggle("hidden", !isDarkMode);
  // }, []);

  // const toggleTheme = () => {
  //   const isDarkMode = document.documentElement.classList.toggle("dark");
  //   localStorage.setItem("theme", isDarkMode ? "dark" : "light");

  //   // Toggle icons
  //   document
  //     .getElementById("light-icon")
  //     .classList.toggle("hidden", isDarkMode);
  //   document
  //     .getElementById("dark-icon")
  //     .classList.toggle("hidden", !isDarkMode);
  // };

  return (
    <div className="navbar-container">
      <nav className="navbar">
        <div className="logo" onClick={() => navigate("/tradesmart_frontend")}>
          <img src={Logo} alt="Logo" />
        </div>

        {/* Dark Light Toggle Button  */}
        {/* <button
          id="theme-toggle"
          onClick={toggleTheme}
          className="theme-toggle"
        >
          <span id="light-icon" className="icon">
            🌞
          </span>
          <span id="dark-icon" className="icon hidden">
            🌜
          </span>
        </button> */}

        {/* Login Button  */}
        <div className="login">
          {currentUser ? (
            <div className="user-name">
              <span>Welcome, {user}</span>
              <button className="logout-button" onClick={handleUserLogout}>
                Logout
              </button>
            </div>
          ) : (
            <button className="login-button" onClick={handleLoginClick}>
              Login
            </button>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
