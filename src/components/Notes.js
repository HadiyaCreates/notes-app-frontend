

// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { FaUserCircle } from "react-icons/fa";
// import Swal from "sweetalert2";

// const API_BASE = "https://notes-app-backend-sandy.vercel.app";

// export default function Notes() {
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const token = localStorage.getItem("token");
//   // const role = localStorage.getItem("role");
//   // const tenantSlug = localStorage.getItem("tenant");
//   const role = localStorage.getItem("role")?.toUpperCase();
// const tenantSlug = localStorage.getItem("tenant")?.toLowerCase();
//   const email = localStorage.getItem("email");
//   const navigate = useNavigate();

//   const handleAddNote = async () => {
//     if (!title || !content) {
//       Swal.fire({
//         icon: "error",
//         title: "Oops...",
//         text: "Title and content required",
//         confirmButtonColor: "#3085d6",
//       });
//       return;
//     }

//     try {
//       await axios.post(
//         `${API_BASE}/notes`,
//         { title, content },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       setTitle("");
//       setContent("");

//       Swal.fire({
//         icon: "success",
//         title: "Note saved successfully!",
//         showConfirmButton: false,
//         timer: 1500,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Oops...",
//         text: err?.response?.data?.error || "Failed to save note",
//         confirmButtonColor: "#3085d6",
//       });
//     }
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 flex flex-col">
//       {/* Navbar */}
//       <nav className="flex justify-between items-center bg-blue-100 px-6 py-3 shadow-md">
//         <div className="text-xl font-bold text-gray-800">NotesApp</div>
//         <FaUserCircle
//           size={30}
//           className="cursor-pointer text-gray-700"
//           onClick={() => setSidebarOpen(true)}
//         />
//       </nav>

//       {/* Sidebar */}
//       {/* {sidebarOpen && (
//         <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-lg z-50 flex flex-col">
//           <div className="flex flex-col p-6 h-full justify-between">
//             <div>
//               <button
//                 className="self-end text-gray-500 text-lg"
//                 onClick={() => setSidebarOpen(false)}
//               >
//                 ×
//               </button>
//               <div className="mt-6 space-y-3">
//                 <p className="text-gray-700 text-sm"><strong>Email:</strong> {email}</p>
//                 <p className="text-gray-700 text-sm"><strong>Role:</strong> {role}</p>
//                 <p className="text-gray-700 text-sm"><strong>Tenant:</strong> {tenantSlug}</p>
//               </div>
//             </div>

//             <div className="flex flex-col gap-3">
//               <button
//                 onClick={() => navigate("/dashboard")}
//                 className="w-full py-2 text-gray-700 hover:bg-gray-200 rounded text-left px-3"
//               >
//                 Dashboard
//               </button>

//               <button
//                 onClick={() => navigate("/view-all-notes")}
//                 className="w-full py-2 text-gray-700 hover:bg-gray-200 rounded text-left px-3"
//               >
//                 View All Notes
//               </button>

//               {role === "Admin" && (
//                 <button
//                   onClick={() => navigate("/add-user")}
//                   className="w-full py-2 text-gray-700 hover:bg-gray-200 rounded text-left px-3"
//                 >
//                   Add User
//                 </button>
//               )}

//               <button
//                 onClick={handleLogout}
//                 className="w-full py-2 text-gray-700 hover:bg-gray-200 rounded text-left px-3"
//               >
//                 Logout
//               </button>
//             </div>
//           </div>
//         </div>
//       )} */}
      
// {/* Sidebar */}
// {/* Sidebar */}
// {sidebarOpen && (
//   <div className="fixed top-0 right-0 h-full w-80 bg-gradient-to-b from-blue-100 via-white to-orange-100 shadow-2xl z-50 flex flex-col">
//     <div className="flex flex-col p-6 h-full justify-between">
//       {/* Top Section */}
//       <div>
//         <button 
//           className="self-end text-gray-700 text-lg font-bold" 
//           onClick={() => setSidebarOpen(false)}
//         >
//           ×
//         </button>
//         <div className="mt-6 space-y-3">
//           <p className="text-gray-800 text-sm font-bold">
//             Email: <span className="font-normal">{email}</span>
//           </p>
//           <p className="text-gray-800 text-sm font-bold">
//             Role: <span className="font-normal">{role}</span>
//           </p>
//           <p className="text-gray-800 text-sm font-bold">
//             Tenant: <span className="font-normal">{tenantSlug}</span>
//           </p>
//         </div>
//       </div>

//       {/* Bottom Buttons */}
//       <div className="flex flex-col gap-3">
//         {/* Dashboard only for admin Globex */}
       
// {role === "ADMIN" && tenantSlug === "globex" && (
// <button
//   onClick={() => navigate("/dashboard")}
//   className="w-full py-2 text-gray-700 hover:bg-gray-200 rounded text-left transition"
// >
//   Dashboard
// </button>

// )}

//         <button
//           onClick={() => navigate("/view-all-notes")}
//           className="w-full py-2 text-gray-700 hover:bg-gray-200 rounded text-left transition"
//         >
//           View All Notes
//         </button>

//         <button
//           onClick={handleLogout}
//           className="w-full py-2 text-gray-700 hover:bg-gray-200 rounded text-left transition"
//         >
//           Logout
//         </button>
//       </div>
//     </div>
//   </div>
// )}





//       {/* Add Note Section */}
//       <div className="flex flex-col items-center py-20 w-full max-w-md px-4 mx-auto">
//         <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">Create a Note</h1>
//         <input
//           type="text"
//           placeholder="Note title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-300 outline-none mb-4"
//         />
//         <textarea
//           placeholder="Note content..."
//           value={content}
//           onChange={(e) => setContent(e.target.value)}
//           className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-300 outline-none mb-4 resize-none"
//         />
//         <button
//           onClick={handleAddNote}
//           className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
//         >
//           Save Note
//         </button>
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import Swal from "sweetalert2";

const API_BASE = "https://notes-app-backend-sandy.vercel.app";

export default function Notes() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [noteCount, setNoteCount] = useState(0);

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role")?.toUpperCase();
  const tenantSlug = localStorage.getItem("tenant")?.toLowerCase();
  const email = localStorage.getItem("email");
  const navigate = useNavigate();

  // Fetch user's note count on mount
  // useEffect(() => {
  //   const fetchNotes = async () => {
  //     try {
  //       const res = await axios.get(`${API_BASE}/notes`, {
  //         headers: { Authorization: `Bearer ${token}` },
  //       });
  //       setNoteCount(res.data?.length || 0);
  //     } catch (err) {
  //       console.error("Failed to fetch notes:", err);
  //     }
  //   };
  //   fetchNotes();
  // }, [token]);
useEffect(() => {
  const fetchNotes = async () => {
    try {
      const res = await axios.get(`${API_BASE}/notes`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Adjust depending on backend response shape
      const notesArray = Array.isArray(res.data)
        ? res.data
        : res.data.notes || [];

      setNoteCount(notesArray.length);
    } catch (err) {
      console.error("Failed to fetch notes:", err);
    }
  };
  fetchNotes();
}, [token]);

  const handleAddNote = async () => {
    if (noteCount >= 3) {
      Swal.fire({
        icon: "info",
        title: "Upgrade Required",
        text: "You’ve reached the limit of 3 notes. Upgrade your plan to save more notes.",
        confirmButtonText: "Upgrade",
        confirmButtonColor: "#3085d6",
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/plan");
        }
      });
      return;
    }

    if (!title || !content) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Title and content required",
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    try {
      await axios.post(
        `${API_BASE}/notes`,
        { title, content },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setTitle("");
      setContent("");
      setNoteCount((prev) => prev + 1);

      Swal.fire({
        icon: "success",
        title: "Note saved successfully!",
        showConfirmButton: false,
        timer: 1500,
        position: "center",
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: err?.response?.data?.error || "Failed to save note",
        confirmButtonColor: "#3085d6",
      });
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 flex flex-col">
      {/* Navbar */}
      <nav className="flex justify-between items-center bg-blue-100 px-6 py-3 shadow-md">
        <div className="text-xl font-bold text-gray-800">NotesApp</div>
        <FaUserCircle
          size={30}
          className="cursor-pointer text-gray-700"
          onClick={() => setSidebarOpen(true)}
        />
      </nav>

      {/* Sidebar */}
      {sidebarOpen && (
        <div className="fixed top-0 right-0 h-full w-80 bg-gradient-to-b from-blue-100 via-white to-orange-100 shadow-2xl z-50 flex flex-col">
          <div className="flex flex-col p-6 h-full justify-between">
            <div>
              <button
                className="self-end text-gray-700 text-lg font-bold"
                onClick={() => setSidebarOpen(false)}
              >
                ×
              </button>
              <div className="mt-6 space-y-3">
                <p className="text-gray-800 text-sm font-bold">
                  Email: <span className="font-normal">{email}</span>
                </p>
                <p className="text-gray-800 text-sm font-bold">
                  Role: <span className="font-normal">{role}</span>
                </p>
                <p className="text-gray-800 text-sm font-bold">
                  Tenant: <span className="font-normal">{tenantSlug}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {role === "ADMIN" && tenantSlug === "globex" && (
                <button
                  onClick={() => navigate("/dashboard")}
                  className="w-full py-2 text-gray-700 hover:bg-gray-200 rounded text-left transition"
                >
                  Dashboard
                </button>
              )}

              <button
                onClick={() => navigate("/view-all-notes")}
                className="w-full py-2 text-gray-700 hover:bg-gray-200 rounded text-left transition"
              >
                View All Notes
              </button>

              <button
                onClick={handleLogout}
                className="w-full py-2 text-gray-700 hover:bg-gray-200 rounded text-left transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Note Section */}
      <div className="flex flex-col items-center py-20 w-full max-w-md px-4 mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
          Create a Note
        </h1>
        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-300 outline-none mb-4"
        />
        <textarea
          placeholder="Note content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-300 outline-none mb-4 resize-none"
        />

      {noteCount >= 3 ? (
  <button
    onClick={() => navigate("/plans")}
    className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition"
  >
    Upgrade to Pro
  </button>
) : (
  <button
    onClick={handleAddNote}
    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
  >
    Save Note
  </button>
)}

      </div>
    </div>
  );
}
