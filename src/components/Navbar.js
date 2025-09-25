import React, { useState } from "react";
import { FaUserCircle } from "react-icons/fa";

export default function Navbar({ user, onLogout, onOpenSidebar }) {
  return (
    <nav className="flex justify-between items-center bg-gray-100 px-4 py-2 shadow-sm">
      <div className="text-xl font-semibold text-gray-700">NotesApp</div>
      <div className="flex items-center gap-4">
        <span className="text-gray-600">{user?.email}</span>
        <FaUserCircle
          size={28}
          className="cursor-pointer text-gray-700"
          onClick={onOpenSidebar}
        />
      </div>
    </nav>
  );
}
