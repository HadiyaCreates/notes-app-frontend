
import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();


// const handleLogin = async (e) => {
//   e.preventDefault();
//   try {
//     const res = await API.post("/auth/login", { email, password });
//     localStorage.setItem("token", res.data.token);

//     Swal.fire({
//       position: "center",
//       icon: "success",
//       title: "Login Successful!",
//       showConfirmButton: false,
//       timer: 1500
//     });

//     // redirect to Notes instead of Dashboard
//     navigate("/notes"); 
//   } catch (err) {
//     Swal.fire({
//       position: "center",
//       icon: "error",
//       title: "Oops...",
//       text: err.response?.data?.error || "Login failed",
//       showConfirmButton: true
//     });
//   }
// };
// const handleLogin = async (e) => {
//   e.preventDefault();
//   try {
//     const res = await API.post("/auth/login", { email, password });

//     // Store token & user info
//     localStorage.setItem("token", res.data.token);
//     localStorage.setItem("email", res.data.email);
//     localStorage.setItem("role", res.data.role);
//     localStorage.setItem("tenant", res.data.tenant);

//     Swal.fire({
//       position: "center",
//       icon: "success",
//       title: "Login Successful!",
//       showConfirmButton: false,
//       timer: 1500
//     });

//     navigate("/notes"); // redirect after login
//   } catch (err) {
//     console.error(err.response || err); // log full error
//     Swal.fire({
//       position: "center",
//       icon: "error",
//       title: "Oops...",
//       text: err.response?.data?.error || "Login failed",
//       showConfirmButton: true
//     });
//   }
// };
const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const res = await API.post("/auth/login", { email, password }); // send exactly what user types

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("email", res.data.email);
    localStorage.setItem("role", res.data.role);
    localStorage.setItem("tenant", res.data.tenant);

    Swal.fire({
      position: "center",
      icon: "success",
      title: "Login Successful!",
      showConfirmButton: false,
      timer: 1500
    });

    navigate("/notes"); // redirect after login
  } catch (err) {
    console.error(err.response || err); 
    Swal.fire({
      position: "center",
      icon: "error",
      title: "Oops...",
      text: err.response?.data?.error || "Login failed",
      showConfirmButton: true
    });
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-white to-orange-200">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-96 relative">
        {/* <div className="absolute -top-9 -left-10 w-20 h-20 bg-blue-400 rounded-full opacity-70"></div> */}

        <h1 className="text-3xl font-bold mb-6"> Welcome</h1>
        <p className="mb-6 text-gray-500">Sign in to your account</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

        <button
          onClick={handleLogin}
          className="w-full bg-gradient-to-r from-orange-400 to-yellow-400 text-white py-3 rounded-xl font-bold hover:scale-105 transition-transform"
          >
          Sign In →
        </button>

        {/* <p className="mt-6 text-center text-gray-500">
          Don't have an account?{" "}
          <span className="font-bold text-orange-400 cursor-pointer">
            Create
          </span>
        </p> */}
      {/* <div className="absolute top-[22rem] -right-10 w-20 h-20 bg-orange-400 rounded-full opacity-70"></div> */}
      </div>
    </div>
  );
};

export default Login;
