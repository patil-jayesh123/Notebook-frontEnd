import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contex/ContextProvider";

const Navbar = ({ setquery }) => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-800 p-4 text-white">
      {/* Top Row */}
      <div className="flex justify-between items-center">
        <div className="text-xl font-bold">
          <Link to="/">NoteApp</Link>
        </div>

        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Collapsible Section */}
      <div
        className={`flex flex-col gap-4 mt-4 md:flex-row md:items-center md:justify-between md:mt-0 ${
          isOpen ? "block" : "hidden"
        } md:flex`}
      >
        <input
          type="text"
          placeholder="search notes..."
          className="bg-gray-600 px-4 py-2 rounded w-full md:w-1/3"
          onChange={(e) => setquery(e.target.value)}
        />

        <div className="flex flex-col md:flex-row items-center gap-3">
          {!user ? (
            <>
              <Link
                to="/login"
                className="bg-blue-500 px-4 py-2 rounded w-full md:w-auto text-center"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-green-500 px-4 py-2 rounded w-full md:w-auto text-center"
              >
                Signup
              </Link>
            </>
          ) : (
            <>
              <span className="md:mr-4 text-yellow-400">
                User Name :- {user.name}
              </span>
              <button
                className="bg-red-500 px-4 py-2 rounded w-full md:w-auto"
                onClick={logout}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
