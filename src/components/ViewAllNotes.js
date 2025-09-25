// src/components/ViewAllNotes.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const API_BASE = "https://notes-app-backend-sandy.vercel.app/";

export default function ViewAllNotes() {
  const [notes, setNotes] = useState([]);
  const [tenant, setTenant] = useState(null);
  const token = localStorage.getItem("token");
  const tenantSlug = localStorage.getItem("tenant");
  const [editingNote, setEditingNote] = useState(null);
const [editTitle, setEditTitle] = useState("");
const [editContent, setEditContent] = useState("");

  const navigate = useNavigate();
const startEditing = (note) => {
  setEditingNote(note);
  setEditTitle(note.title);
  setEditContent(note.content);
};
  useEffect(() => {
    if (!token || !tenantSlug) return;
    const load = async () => {
      try {
        const [notesRes, tenantRes] = await Promise.all([
          axios.get(`${API_BASE}/notes`, { headers: { Authorization: `Bearer ${token}` } }),
          // axios.get(`${API_BASE}/tenants/${tenantSlug}`, { headers: { Authorization: `Bearer ${token}` } }),
          axios.get(`${API_BASE}/tenants/${tenantSlug.toLowerCase()}`, {
  headers: { Authorization: `Bearer ${token}` }
})

        ]);
        setNotes(notesRes.data || []);
        setTenant(tenantRes.data || null);
      } catch (err) {
        console.error(err?.response?.data || err.message);
      }
    };
    load();
  }, [token, tenantSlug]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_BASE}/notes/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setNotes(prev => prev.filter(n => n._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
      <div className="w-full max-w-4xl px-4">
        <h1 className="text-4xl font-semibold text-gray-800 mb-6 text-center">All Notes</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {notes.length === 0 && <p className="text-gray-500 text-center col-span-2">No notes yet</p>}
          {notes.map(note => (
            <div
              key={note._id}
              className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition hover:bg-blue-50 flex flex-col justify-between"
            >
              <div>
                <h2 className="text-lg font-semibold text-gray-800">{note.title}</h2>
                <p className="text-gray-600 mt-1">{note.content}</p>
              </div>
              <div className="flex justify-end space-x-3 mt-4">
            <button onClick={() => startEditing(note)} className="text-blue-500 hover:text-blue-700">
  <FiEdit size={18} />
</button>

                <button onClick={() => handleDelete(note._id)} className="text-red-500 hover:text-red-700">
                  <FiTrash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-6">
          <button
            onClick={() => navigate(-1)}
            className="text-blue-600 hover:underline font-medium"
          >
            Back
          </button>
        </div>
      </div>
      {editingNote && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white rounded-xl p-6 w-full max-w-md">
      <h2 className="text-xl font-semibold mb-4">Edit Note</h2>
      <input
        value={editTitle}
        onChange={(e) => setEditTitle(e.target.value)}
        className="w-full border rounded px-3 py-2 mb-3"
      />
      <textarea
        value={editContent}
        onChange={(e) => setEditContent(e.target.value)}
        className="w-full border rounded px-3 py-2 mb-3"
      />
      <div className="flex justify-end space-x-3">
        <button
          onClick={() => setEditingNote(null)}
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
        >
          Cancel
        </button>
        <button
          onClick={async () => {
            try {
              const res = await axios.put(
                `${API_BASE}/notes/${editingNote._id}`,
                { title: editTitle, content: editContent },
                { headers: { Authorization: `Bearer ${token}` } }
              );
              setNotes(prev => prev.map(n => n._id === res.data._id ? res.data : n));
              setEditingNote(null);
            } catch (err) {
              console.error(err);
            }
          }}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Save
        </button>
      </div>
    </div>
  </div>
)}

    </div>
  );
}
