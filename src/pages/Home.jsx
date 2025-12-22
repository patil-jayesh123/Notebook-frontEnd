import React, { useState, useEffect } from "react";
import Navbar from "../component/Navbar";
import NoteModal from "../component/NoteModal";
import axios from "axios";
import Notecard from "../component/Notecard";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const Home = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [filterNotes, setfilterNote] = useState([]);
  const [notes, setNotes] = useState([]);

  // edit note
  const [currentNote, setcurrentNote] = useState(null);

  const [query, setquery] = useState("");

  // 🔴 CHANGE 1: get token from localStorage to check login
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (token) {
      fetchNotes();
    }
  }, [token]);

  useEffect(() => {
    setfilterNote(
      notes.filter(
        (note) =>
          note.title.toLowerCase().includes(query.toLowerCase()) ||
          note.description.toLowerCase().includes(query.toLowerCase())
      )
    );
  }, [query, notes]);

  const fetchNotes = async () => {
    try {
      const { data } = await axios.get("https://note-dacr.onrender.com/api/note", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setNotes(data.notes);
    } catch (err) {
      console.log(err);
    }
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  // edit
  const onEdit = (note) => {
    setcurrentNote(note);
    setModalOpen(true);
  };

  const addNote = async (title, description) => {
    try {
      const response = await axios.post(
        "https://note-dacr.onrender.com/api/note/add",
        { title, description },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        fetchNotes();
        closeModal();
        toast.success("Note added successfully");
      }
    } catch (err) {
      console.log("Failed to add note");
      toast.error("Please login and then add note");
      console.log(err);
    }
  };

  // delete 
  const deleteNote = (id) => {
    toast(
      ({ closeToast }) => (
        <div>
          <p className="mb-2">Are you sure you want to delete this note?</p>
          <div className="flex gap-2 justify-end">
            <button
              onClick={async () => {
                try {
                  const response = await axios.delete(
                    `https://note-dacr.onrender.com/api/note/${id}`,
                    {
                      headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                      },
                    }
                  );

                  if (response.data.success) {
                    toast.success("Note deleted");
                    fetchNotes();
                  }
                } catch (err) {
                  toast.error("Failed to delete note");
                }
                closeToast();
              }}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Yes
            </button>

            <button
              onClick={closeToast}
              className="bg-gray-300 px-3 py-1 rounded"
            >
              No
            </button>
          </div>
        </div>
      ),
      { autoClose: false }
    );
  };

  const editNote = async (id, title, description) => {
    try {
      const response = await axios.put(
        `https://note-dacr.onrender.com/api/note/${id}`,
        { title, description },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        fetchNotes();
        closeModal();
        toast.success("Note updated successfully");
      }
    } catch (err) {
      console.log("Failed to edit note");
      console.log(err);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar setquery={setquery} />

      {/* 🔴 CHANGE 2: Conditional rendering based on token */}
      {!token ? (
        // 🔹 Placeholder UI if user is not logged in
        <div className="flex flex-col items-center justify-center h-[70vh] px-4 text-center">
          <h1 className="text-4xl font-bold mb-4 text-teal-600">
            Welcome to NoteApp!
          </h1>
          <p className="text-gray-700 mb-6">
            Create, edit and manage your notes easily. Please login or signup to get started.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/login"
              className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600 transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600 transition"
            >
              Signup
            </Link>
          </div>
          <img
            src="https://cdn-icons-png.flaticon.com/512/2922/2922506.png"
            alt="notes"
            className="mt-8 w-64 opacity-70 mx-auto"
          />
        </div>
      ) : (
        // 🔹 Notes grid if user is logged in
        <div className="px-8 pt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          {filterNotes.length > 0 ? (
            filterNotes.map((note) => (
              <Notecard
                key={note._id} // 🔴 CHANGE 3: Add unique key prop
                note={note}
                onEdit={onEdit}
                deleteNote={deleteNote}
              />
            ))
          ) : (
            <p>No notes</p>
          )}
        </div>
      )}

      {/* 🔴 CHANGE 4: Floating + button only visible if logged in */}
      {token && (
        <button
          onClick={() => setModalOpen(true)}
          className="fixed right-4 bottom-4 text-2xl bg-teal-500 text-white font-bold p-4 rounded-full"
        >
          +
        </button>
      )}

      {isModalOpen && (
        <NoteModal
          closeModal={closeModal}
          addNote={addNote}
          currentNote={currentNote}
          editNote={editNote}
        />
      )}
    </div>
  );
};

export default Home;
