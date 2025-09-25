import React, { useState } from "react";
import axios from "axios";

function NoteCard({ note, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const token = localStorage.getItem("token");

  // Save updated note
  const handleSave = async () => {
    try {
      const res = await axios.put(
        `https://notes-app-backend-sandy.vercel.app/notes/${note._id}`,
        { title, content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onUpdate(res.data);
      setIsEditing(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-gray-100 p-4 rounded-xl shadow flex justify-between items-start">
      {isEditing ? (
        <div className="flex-1 space-y-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded-xl px-2 py-1"
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border rounded-xl px-2 py-1"
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={handleSave}
              className="bg-green-500 text-white px-3 py-1 rounded-xl hover:bg-green-600"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-400 text-white px-3 py-1 rounded-xl hover:bg-gray-500"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1">
          <h2 className="font-semibold text-lg">{note.title}</h2>
          <p className="text-gray-700">{note.content}</p>
          <p className="text-xs text-gray-500 mt-1">
            {new Date(note.createdAt).toLocaleString()}
          </p>
        </div>
      )}

      <div className="ml-4 flex flex-col gap-2">
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-500 hover:text-blue-700"
          >
            ✎ Edit
          </button>
        )}
        <button
          onClick={() => onDelete(note._id)}
          className="text-red-500 hover:text-red-700"
        >
          ✕ Delete
        </button>
      </div>
    </div>
  );
}

export default NoteCard;
