import React from "react";

export default function Sidebar({ visible, user, onClose, onDashboardClick, onAddUserClick }) {
  return (
    <div className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform ${visible ? "translate-x-0" : "translate-x-full"}`}>
      <div className="flex flex-col p-4 h-full">
        <button className="self-end text-gray-500" onClick={onClose}>X</button>
        <div className="mt-4 text-gray-700">
          <p className="font-medium">{user?.email}</p>
          <p className="text-sm">{user?.role}</p>
          <p className="text-sm">{user?.tenant}</p>
        </div>
        <div className="mt-6 flex flex-col gap-2">
          <button onClick={onDashboardClick} className="text-gray-700 hover:bg-gray-200 py-2 rounded">Dashboard</button>
          {user?.role === "Admin" && (
            <button onClick={onAddUserClick} className="text-gray-700 hover:bg-gray-200 py-2 rounded">Add User</button>
          )}
          <button onClick={onClose} className="text-gray-700 hover:bg-gray-200 py-2 rounded">Close</button>
        </div>
      </div>
    </div>
  );
}
