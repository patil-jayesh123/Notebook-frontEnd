import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

const Notecard = ({ note, onEdit, deleteNote }) => {
  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-md transition w-full sm:w-80 md:w-96 mx-auto mb-4">
      <h2 className="text-lg sm:text-xl font-bold break-words">{note.title}</h2>
      <p className="mt-2 text-sm sm:text-base break-words">{note.description}</p>
      <div className="flex justify-end mt-4 space-x-2">
        <button
          className="text-blue-500 hover:text-blue-700 transition"
          onClick={() => onEdit(note)}
        >
          <FaEdit size={18} />
        </button>
        <button
          className="text-red-500 hover:text-red-700 transition"
          onClick={() => deleteNote(note._id)}
        >
          <FaTrash size={18} />
        </button>
      </div>
    </div>
  );
};

export default Notecard;
