
// // import React from "react";
// // import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// // import Login from "./components/Login";
// // import Dashboard from "./components/Dashboard";
// // import Notes from "./components/Notes";
// // import Plans from "./components/Plans";
// // import ViewAllNotes from "./components/ViewAllNotes";
// // import AddUser from "./components/AddUser";
// // function App() {
// //   const token = localStorage.getItem("token");

// //   return (
// //     <Router>
// //       <Routes>
// //         <Route path="/login" element={<Login />} />
// //         <Route
// //           path="/dashboard"
// //           element={token ? <Dashboard /> : <Navigate to="/login" />}
     
// //      />

// //       <Route path="/view-all-notes" element={<ViewAllNotes />} />
// // <Route path="/notes" element={token ? <Notes /> : <Navigate to="/login" />} />
// //         <Route path="*" element={<Navigate to="/login" />} />
// //   <Route path="/plans" element={token ? <Plans /> : <Navigate to="/login" />} />
// //       <Route path="/add-user" element={<AddUser />} />
// //       </Routes>
// //     </Router>
// //   );
// // }

// // export default App;
// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import Login from "./components/Login";
// import Dashboard from "./components/Dashboard";
// import Notes from "./components/Notes";
// import ViewAllNotes from "./components/ViewAllNotes";
// import Plans from "./components/Plans";
// import AddUser from "./components/AddUser";

// function App() {
//   const token = localStorage.getItem("token");
//   const role = localStorage.getItem("role");
//   const tenant = localStorage.getItem("tenant");

//   return (
//     <Router>
//       <Routes>
//         <Route path="/login" element={<Login />} />

//         {/* Notes page: all logged-in users */}
//         <Route
//           path="/notes"
//           element={token ? <Notes /> : <Navigate to="/login" />}
//         />

//         {/* View All Notes page: all logged-in users */}
//         <Route
//           path="/view-all-notes"
//           element={token ? <ViewAllNotes /> : <Navigate to="/login" />}
//         />

//         {/* Dashboard: only Admin & tenant=Acme */}
//         <Route
//           path="/dashboard"
//           element={
//             token && role === "Admin" && tenant === "Acme" ? (
//               <Dashboard />
//             ) : (
//               <Navigate to="/notes" />
//             )
//           }
//         />

//         {/* Plans page: all logged-in users */}
//         <Route
//           path="/plans"
//           element={token ? <Plans /> : <Navigate to="/login" />}
//         />

//         {/* Add User: only Admin & tenant=Acme */}
//         <Route
//           path="/add-user"
//           element={
//             token && role === "Admin" && tenant === "Acme" ? (
//               <AddUser />
//             ) : (
//               <Navigate to="/notes" />
//             )
//           }
//         />

//         {/* Default: redirect unknown routes */}
//         <Route path="*" element={<Navigate to="/login" />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Notes from "./components/Notes";
import Plans from "./components/Plans";
import ViewAllNotes from "./components/ViewAllNotes";
import AddUser from "./components/AddUser";

function App() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const tenantSlug = localStorage.getItem("tenant");

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Dashboard protected: only admin Globex */}
        <Route
          path="/dashboard"
          element={
            token && role === "ADMIN" && tenantSlug === "Globex"
              ? <Dashboard />
              : <Navigate to="/notes" />
          }
        />

        {/* Notes accessible to everyone with token */}
        <Route
          path="/notes"
          element={token ? <Notes /> : <Navigate to="/login" />}
        />

        <Route
          path="/plans"
          element={token ? <Plans /> : <Navigate to="/login" />}
        />

        <Route
          path="/view-all-notes"
          element={token ? <ViewAllNotes /> : <Navigate to="/login" />}
        />

        <Route
          path="/add-user"
          element={token && role === "ADMIN" ? <AddUser /> : <Navigate to="/notes" />}
        />

        {/* Catch-all redirects */}
        <Route path="*" element={<Navigate to={token ? "/notes" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;
