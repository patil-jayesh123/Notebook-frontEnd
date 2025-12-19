import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contex/ContextProvider";

const Navbar = ({ setquery }) => {
  const { user, logout } = useAuth();

  return (
    <>
      <nav className="bg-gray-800 p-4 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        {/* Logo */}
        <div className="text-xl font-bold text-center md:text-left">
          <Link to="/">NoteApp</Link>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="search notes..."
          className="bg-gray-600 px-4 py-2 rounded w-full md:w-1/3"
          onChange={(e) => setquery(e.target.value)}
        />

        {/* Auth Buttons */}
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
              <span className="md:mr-4" style={{color:"yellow"}}>User Name :- {user.name}</span>
              <button
                className="bg-red-500 px-4 py-2 rounded w-full md:w-auto"
                onClick={logout}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
