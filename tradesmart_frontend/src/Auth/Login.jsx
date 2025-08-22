import React, { useState, useEffect } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import "./Login.css";
import { Link } from "react-router-dom";
import Logo from "../assets/logo.png";

// import CASLOGO from "../assets/corporate.png"
import { FaFacebook } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { TbWorldWww } from "react-icons/tb";
import lendsmartcarousel from "../assets/lendsmartcarousel.png";
import tradesmartcarousel from "../assets/tradesmartcarousel.png";
const slides = [
  { src: lendsmartcarousel, alt: "lendsmart" },
  { src: tradesmartcarousel, alt: "tradesmart" },
];

const Login = ({ handleLogin }) => {
  const [usr, setUsername] = useState("");
  const [pwd, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  // Signup States
  const [signup, setSignup] = useState(false);
  const [full_name, setFull_name] = useState("");
  const [email, setSignupEmail] = useState("");
  const redirect_to = "onlinelc";

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  // Function to check if the user is already logged in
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
          setUserData({ username: data.message });
          handleLogin(data.message); // Automatically log the user in
        }
      }
    } catch (error) {
      console.error("Session check error:", error);
    }
  };

  useEffect(() => {
    // Check if the user is already logged in
    checkSession();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoginError("");
    setIsLoading(true);

    const login_url = "http://192.168.10.3:8001/api/method/tradesmart.api.login";
    const signup_url =
      "http://192.168.10.3:8001/api/method/tradesmart.api.api_user_signup";

    try {
      const response = await fetch(`${signup ? signup_url : login_url}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams(
          signup ? { email, full_name, redirect_to } : { usr, pwd }
        ),
        credentials: "include", // Include cookies in the request
      });

      // Handle the response
      if (response.ok) {
        const data = await response.json();
        console.log(data);

        if (signup) {
          // Handle Signup response
          if (data.message && data.message.status.includes("success")) {
            console.log("Signup successful");
            alert(
              "Your Request Has Been Submitted Successfully. Please Check Your Email to Proceed."
            );
            // Optionally, redirect to a different page after signup success
          } else {
            throw new Error(
              "Unexpected response from the server during signup"
            );
          }
        } else {
          // Handle Login response
          if (data.message && data.message.success_key == 1) {
            console.log("Login successful", data.full_name);
            setUserData({ username: data.full_name, data: data.message });
            handleLogin({ ...data }); // Call the parent handleLogin function
          } else {
            throw new Error("Unexpected response from the server during login");
          }
        }
      } else {
        const errorData = await response.text();
        throw new Error(
          errorData || (signup ? "Signup failed" : "Login failed")
        );
      }
    } catch (error) {
      console.error("Login error:", error);
      // setLoginError(error.message || "Login failed");
      setLoginError("Invalid Login!");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUpClick = () => {
    setSignup((prevState) => !prevState);
  };

  return (
    <div className="login-container">
      <div className="login-photo-container">
        <div className="w-full h-full bg-blue-200 flex">
          <Carousel
            showThumbs={false}
            infiniteLoop
            autoPlay
            showArrows={false}
            showStatus={false}
          >
            {slides.map((slide, index) => (
              <div key={index} className="carousel-item">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="carousel-image"
                />
              </div>
            ))}
          </Carousel>
        </div>
      </div>
      <div className="login-form-container">
        <div className="max-h-full flex flex-col items-center  md:h-full">
          <Link
            to="https://cas.com.np/"
            className="flex items-center text-2xl font-semibold text-gray-900 dark:text-white"
          >
            <img className="w-40 h-16 mr-2" src={Logo} alt="logo" />
          </Link>

          <div className="login-form w-full bg-white rounded-lg md:mt-0 sm:max-w-md">
            <div className=" space-y-4 md:space-y-6 sm:p-1">
              <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-l dark:text-white">
                Sign in to your account
              </h1>
              {userData && userData.username && (
                <p className="success-message">Welcome, {userData.username}!</p>
              )}
              {loginError && (
                <div className="text-red-600 text-sm">{loginError}</div>
              )}
              <form className="md:space-y-6" onSubmit={handleSubmit}>
                {signup ? (
                  <div className="signup-form space-y-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                      >
                        Username
                      </label>
                      <input
                        type="text"
                        id="username"
                        className="bg-white border border-gray-300 text-black rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                        placeholder="username"
                        value={full_name}
                        onChange={(e) => setFull_name(e.target.value)}
                        name="username"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="password"
                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                      >
                        Email
                      </label>
                      <div className="password-container w-full flex items-center border border-gray-300 rounded-lg bg-white focus-within:ring-primary-600">
                        <input
                          id="text"
                          type="email"
                          placeholder="abc@email.com"
                          className="flex-1 bg-transparent text-black w-full outline-none p-2.5"
                          value={email}
                          onChange={(e) => setSignupEmail(e.target.value)}
                          name="password"
                          required
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="login-form space-y-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                      >
                        Username
                      </label>
                      <input
                        type="text"
                        id="username"
                        className="bg-white border border-gray-300 text-black rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                        placeholder="username"
                        value={usr}
                        onChange={(e) => setUsername(e.target.value)}
                        name="username"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="password"
                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                      >
                        Password
                      </label>
                      <div className="password-container w-full flex items-center border border-gray-300 rounded-lg bg-white focus-within:ring-primary-600">
                        <input
                          type={passwordVisible ? "text" : "password"}
                          id="password"
                          placeholder="••••••••"
                          className="flex-1 bg-transparent text-black w-full outline-none p-2.5"
                          value={pwd}
                          onChange={(e) => setPassword(e.target.value)}
                          name="password"
                          required
                        />

                        <button
                          type="button"
                          onClick={togglePasswordVisibility}
                          className="pass-hide-show-btn p-2 text-gray-500 hover:text-gray-800 focus:outline-none"
                        >
                          {passwordVisible ? "👁️" : "🙈"}
                        </button>
                      </div>
                    </div>
                    <div className="remember-us flex items-center justify-between">
                      {/* Remember Me Section */}
                      <div className="flex items-center">
                        <input
                          id="remember"
                          type="checkbox"
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                        />
                        <label
                          htmlFor="remember"
                          className="ml-2 text-sm text-black"
                        >
                          Remember me
                        </label>
                      </div>

                      {/* Forgot Password Link */}
                      <Link
                        href="#"
                        className="text-sm font-medium text-blue-600 hover:underline"
                      >
                        Forgot password?
                      </Link>
                    </div>
                  </div>
                )}

                {signup ? (
                  <button
                    type="submit"
                    className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    disabled={isLoading}
                  >
                    {isLoading ? "Signing in..." : "Sign Up"}
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    disabled={isLoading}
                  >
                    {isLoading ? "Logging in..." : "Login"}
                  </button>
                )}

                {signup ? (
                  <p className="text-sm font-light text-black ">
                    Already have an account?{" "}
                    <Link
                      className="font-medium text-primary-600 hover:underline dark:text-primary-500"
                      onClick={handleSignUpClick}
                    >
                      Login
                    </Link>
                  </p>
                ) : (
                  <p className="text-sm font-light text-black ">
                    Don’t have an account yet?{" "}
                    <Link
                      className="font-medium text-primary-600 hover:underline dark:text-primary-500"
                      onClick={handleSignUpClick}
                    >
                      Sign up
                    </Link>
                  </p>
                )}
                <div className="flex flex-col items-center">
                  <label className="text-center mb-4" htmlFor="">
                    Connect with Us
                  </label>
                  <div className="flex gap-5 justify-center">
                    <Link
                      to="https://www.facebook.com/CASTotalSolutions/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaFacebook size={40} color="blue" />
                    </Link>

                    <Link
                      to="https://cas.com.np/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <TbWorldWww size={40} color="blue" />
                    </Link>

                    <Link
                      to="https://www.linkedin.com/company/cas-total-solutions/?originalSubdomain=np"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaLinkedinIn size={40} color="blue" />
                    </Link>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
