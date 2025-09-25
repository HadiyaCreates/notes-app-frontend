// // client/src/pages/Plans.jsx
// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const API_BASE = "https://notes-app-backend-sandy.vercel.app";

// export default function Plans() {
//   const token = localStorage.getItem("token");
//   const role = localStorage.getItem("role");
//   const tenantSlug = localStorage.getItem("tenant");
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(false);

//   const doUpgrade = async (planName = "PRO") => {
//     if (role !== "ADMIN") {
//       alert("Only Admins can upgrade. Please contact your workspace admin.");
//       return;
//     }
//     try {
//       setLoading(true);
//       const res = await axios.post(
//         `${API_BASE}/tenants/${tenantSlug}/upgrade`,
//         { plan: planName }, // backend ignores plan or you may accept it
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       // update local stored plan
//       if (res.data?.plan) localStorage.setItem("plan", res.data.plan);
//       alert(`✅ Upgraded tenant to ${res.data?.plan || planName}`);
//       // navigate back to notes
//       navigate("/notes");
//     } catch (err) {
//       console.error(err);
//       alert(err?.response?.data?.error || "Upgrade failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
//       <div className="max-w-6xl w-full">
//         <h1 className="text-3xl font-bold mb-6 text-center">Subscription Plans</h1>

//         <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
//           {/* Silver (current) */}
//           <div className="bg-white p-6 rounded-2xl shadow">
//             <h2 className="text-xl font-semibold">Silver</h2>
//             <p className="text-3xl font-bold my-4">$897</p>
//             <p className="text-sm text-gray-500 mb-4">Best for getting started</p>
//             <div className="mb-6 text-gray-600">
//               <div>Payments: 8</div>
//               <div>Subscription: 6</div>
//               <div>Ads: 9</div>
//             </div>
//             <button className="w-full border border-gray-300 text-gray-700 py-2 rounded-lg cursor-not-allowed">Current</button>
//           </div>

//           {/* Gold */}
//           <div className="bg-white p-6 rounded-2xl shadow">
//             <h2 className="text-xl font-semibold">Gold</h2>
//             <p className="text-3xl font-bold my-4">$950</p>
//             <p className="text-sm text-gray-500 mb-4">Best for professionals</p>
//             <div className="mb-6 text-gray-600">
//               <div>Payments: 9</div>
//               <div>Subscription: 11</div>
//               <div>Ads: 7</div>
//             </div>
//             <button
//               onClick={() => doUpgrade("PRO")}
//               disabled={loading || role !== "ADMIN"}
//               className={`w-full py-2 rounded-lg text-white ${role === "ADMIN" ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-300 cursor-not-allowed"}`}
//             >
//               {loading ? "Processing..." : (role === "ADMIN" ? "Upgrade to Gold" : "Admins only")}
//             </button>
//           </div>

//           {/* Platinum */}
//           <div className="bg-white p-6 rounded-2xl shadow">
//             <h2 className="text-xl font-semibold">Platinum</h2>
//             <p className="text-3xl font-bold my-4">$1130</p>
//             <p className="text-sm text-gray-500 mb-4">Best for teams</p>
//             <div className="mb-6 text-gray-600">
//               <div>Payments: 5</div>
//               <div>Subscription: 15</div>
//               <div>Ads: 9</div>
//             </div>
//             <button
//               onClick={() => doUpgrade("PRO")}
//               disabled={loading || role !== "ADMIN"}
//               className={`w-full py-2 rounded-lg text-white ${role === "ADMIN" ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-300 cursor-not-allowed"}`}
//             >
//               {loading ? "Processing..." : (role === "ADMIN" ? "Upgrade to Platinum" : "Admins only")}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// client/src/pages/Plans.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const API_BASE = "https://notes-app-backend-sandy.vercel.app";

export default function Plans() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const tenantSlug = localStorage.getItem("tenant");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const doUpgrade = async (planName = "PRO") => {
    if (role !== "ADMIN") {
      Swal.fire(
        "Access Denied",
        "Only Admins can upgrade. Please contact your workspace admin.",
        "error"
      );
      return;
    }
    try {
      setLoading(true);
      const res = await axios.post(
        `${API_BASE}/tenants/${tenantSlug}/upgrade`,
        { plan: planName },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data?.plan) localStorage.setItem("plan", res.data.plan);

      await Swal.fire({
        icon: "success",
        title: "Upgrade Successful",
        text: `Tenant upgraded to ${res.data?.plan || planName}`,
        confirmButtonColor: "#2563eb",
      });

      navigate("/notes");
    } catch (err) {
      console.error(err);
      Swal.fire("Error", err?.response?.data?.error || "Upgrade failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        <h1 className="text-3xl font-bold mb-6 text-center">Subscription Plans</h1>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
          {/* Free Plan */}
          <div className="bg-white p-6 rounded-2xl shadow flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-semibold">Free</h2>
              <p className="text-3xl font-bold my-4">$0</p>
              <p className="text-sm text-gray-500 mb-4">Best for getting started</p>
              <div className="mb-6 text-gray-600">
                <div>Notes: 3</div>
                <div>Basic editor</div>
              </div>
            </div>
            <button className="w-full border border-gray-300 text-gray-700 py-2 rounded-lg cursor-not-allowed">
              Current
            </button>
          </div>

          {/* Pro Plan */}
          <div className="bg-white p-6 rounded-2xl shadow flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-semibold">Pro</h2>
              <p className="text-3xl font-bold my-4">$9.99/mo</p>
              <p className="text-sm text-gray-500 mb-4">Best for unlimited notes</p>
              <div className="mb-6 text-gray-600">
                <div>Unlimited Notes</div>
                <div>Rich editor</div>
                <div>Priority support</div>
              </div>
            </div>
            <button
              onClick={() => doUpgrade("PRO")}
              disabled={loading || role !== "ADMIN"}
              className={`w-full py-2 rounded-lg text-white ${
                role === "ADMIN"
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              {loading ? "Processing..." : role === "ADMIN" ? "Upgrade to Pro" : "Admins only"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
