import React, { useState } from "react";
import Navbar from "../component/Navbar";
import NoteModal from "../component/NoteModal";
import axios from "axios";
import { useEffect } from "react";
import Notecard from "../component/Notecard";
import { toast } from "react-toastify";

const Home = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [filterNotes, setfilterNote] = useState([]);
  const [notes, setNotes] = useState([]);

  //edit note
  const [currentNote, setcurrentNote] = useState(null);

  const [query, setquery] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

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

  //edit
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
      console.log(response);
      if (response.data.success) {
        fetchNotes();
        closeModal();
        toast.success("note add successfully");
      }
    } catch (err) {
      console.log("failed to add note");
      toast.error("pls login and then add note");
      console.log(err);
    }
  };

  const deleteNote = async (id) => {
    if (confirm("are you sure you want to delete")) {
      try {
        const response = await axios.delete(
          `https://note-dacr.onrender.com/api/note/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        console.log(response);
        if (response.data.success) {
          toast.success("note deleted");
          fetchNotes();
        }
      } catch (err) {
        console.log("failed to delete note");
        console.log(err);
      }
    }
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
      console.log(response);
      if (response.data.success) {
        fetchNotes();
        closeModal();
        toast.success("note updated successfully");
      }
    } catch (err) {
      console.log("failed to add note");
      console.log(err);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar setquery={setquery} />

      <div className="px-8 pt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        {filterNotes.length > 0 ? (
          filterNotes.map((note) => {
            return (
              <Notecard note={note} onEdit={onEdit} deleteNote={deleteNote} />
            );
          })
        ) : (
          <p>No notes</p>
        )}
      </div>

      <button
        onClick={() => setModalOpen(true)}
        className="fixed right-4 bottom-4 text-2xl bg-teal-500 text-white font-bold p-4 rounded-full"
      >
        +
      </button>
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
