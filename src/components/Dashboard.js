
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { FiPlus, FiTrash2 } from "react-icons/fi";
// import AddUser from "./AddUser";
// // import { FiPlus } from "react-icons/fi"
// const API_BASE = "http://localhost:5000";

// export default function Dashboard() {
//   const [users, setUsers] = useState([]);
//   const [showAddUser, setShowAddUser] = useState(false);

//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/auth/users`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setUsers(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this user?")) return;
//     try {
//       await axios.delete(`${API_BASE}/auth/users/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       fetchUsers();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 flex flex-col items-center py-10">
//       {/* Navbar */}
//       <div className="w-full max-w-6xl flex justify-between items-center mb-8 px-4">
//         <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
//         <button
//           onClick={() => setShowAddUser(true)}
//           className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
//         >
//           <FiPlus />
//         </button>
//       </div>

//       {/* Table */}
//       <div className="w-full max-w-6xl overflow-x-auto">
//         <table className="w-full border-collapse text-gray-700">
//           <thead>
//             <tr className="bg-gray-100 text-left">
//               <th className="p-4 border-b">Email</th>
//               <th className="p-4 border-b">Role</th>
//               <th className="p-4 border-b">Tenant</th>
//               <th className="p-4 border-b text-center">Actions</th>
//               Add User{" "}
//             </tr>
//           </thead>
//           <tbody>
//             {/* {users.map((user) => (
//               <tr key={user._id} className="hover:bg-gray-50">
//                 <td className="p-4 border-b">{user.email}</td>
//                 <td className="p-4 border-b">{user.role}</td>
//                 <td className="p-4 border-b">{user.tenant}</td>
//                 <td className="p-4 border-b text-center">
//                   <button
//                     onClick={() => handleDelete(user._id)}
//                     className="text-red-500 hover:text-red-700"
//                   >
//                     <FiTrash2 size={18} />
//                   </button>
//                 </td>
//               </tr>
//             ))} */}
//             {users.map((user) => (
//               <tr key={user._id}>
//                 <td>{user.email}</td>
//                 <td>{user.role}</td>
//                 <td>{user.tenant}</td> {/* now tenant name */}
//                 <td>
//                   <button onClick={() => deleteUser(user._id)}>Delete</button>
//                 </td>
//               </tr>
//             ))}

//             {users.length === 0 && (
//               <tr>
//                 <td colSpan="4" className="p-4 text-center text-gray-500">
//                   No users found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Add User Modal */}
//       {showAddUser && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
//           <div className="relative w-full max-w-md">
//             <button
//               className="absolute top-2 right-2 text-gray-700 font-bold"
//               onClick={() => setShowAddUser(false)}
//             >
//               ✕
//             </button>
//             <AddUser />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const API_BASE = "http://localhost:5000";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${API_BASE}/auth/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // const handleDelete = async (id) => {
  //   if (!window.confirm("Are you sure you want to delete this user?")) return;
  //   try {
  //     await axios.delete(`${API_BASE}/auth/users/${id}`, {
  //       headers: { Authorization: `Bearer ${token}` },
  //     });
  //     fetchUsers();
  //   } catch (err) {
  //     console.error(err);
  //   }
  // };
const handleDelete = async (id) => {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        await axios.delete(`${API_BASE}/auth/users/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchUsers(); // refresh the user list
        Swal.fire({
          position: "center",
          icon: "success",
          title: "User has been deleted",
          showConfirmButton: false,
          timer: 1500
        });
      } catch (err) {
        Swal.fire({
          position: "center",
          icon: "error",
          title: "Failed to delete user",
          text: err.response?.data?.error || "",
          showConfirmButton: true
        });
      }
    }
  });
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 flex flex-col items-center py-10">
      {/* Navbar */}
      <div className="w-full max-w-6xl flex justify-between items-center mb-8 px-4">
        <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>

        {/* Navigate to Add User page */}
        <button
          onClick={() => navigate("/add-user")}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <FiPlus /> Add User
        </button>
      </div>

      {/* Table */}
      <div className="w-full max-w-6xl overflow-x-auto">
        <table className="w-full border-collapse text-gray-800 shadow-md">
          <thead>
            <tr className="bg-gray-100 text-left font-bold">
              <th className="p-4 border-b">Email</th>
              <th className="p-4 border-b">Role</th>
              <th className="p-4 border-b">Tenant</th>
              <th className="p-4 border-b text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50 font-medium">
                  <td className="p-4 border-b">{user.email}</td>
                  <td className="p-4 border-b">{user.role}</td>
                  <td className="p-4 border-b">{user.tenant?.name || user.tenant}</td>
                  <td className="p-4 border-b text-center">
                    <button
                      onClick={() => handleDelete(user._id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FiTrash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="p-4 text-center text-gray-500">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

