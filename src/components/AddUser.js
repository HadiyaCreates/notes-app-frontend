import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2"; 
function AddUser() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Member");
  const [tenant, setTenant] = useState("");
  const navigate = useNavigate();

  // const handleAddUser = async () => {
  //   try {
  //     const res = await API.post("/auth/invite", { email, role, tenant });
  //     alert("User invited successfully!");
  //     navigate("/dashboard");
  //   } catch (err) {
  //     alert(err.response?.data?.error || "Failed to add user");
  //   }
  // };
const handleAddUser = async () => {
  try {
    const res = await API.post("/auth/invite", { email, role, tenant });

    // SweetAlert2 success popup
 Swal.fire({
  position: "center",   // always center
  icon: "success",
  title: "User created successfully",
  showConfirmButton: false,
  timer: 1500
});

    navigate("/dashboard"); // go back to dashboard after alert
  } catch (err) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: err.response?.data?.error || "Failed to add user",
    });
  }
};
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-white to-orange-200">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-96 relative">
        <h1 className="text-2xl font-semibold mb-6 text-gray-800">Add New User</h1>

        <input
          type="email"
          placeholder="User Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full mb-4 p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-400"
        >
          <option value="Member">Member</option>
          <option value="Admin">Admin</option>
        </select>

        <input
          type="text"
          placeholder="Tenant (e.g., Acme)"
          value={tenant}
          onChange={(e) => setTenant(e.target.value)}
          className="w-full mb-6 p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <button
          onClick={handleAddUser}
          className="w-full bg-gradient-to-r from-orange-400 to-yellow-400 text-white py-3 rounded-lg font-medium hover:opacity-90 transition"
        >
          Add User
        </button>
      </div>
    </div>
  );
}

export default AddUser;
