import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contex/ContextProvider";

const Navbar = ({ setquery }) => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gray-800 text-white px-4 py-3">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-lg font-bold">
          NoteApp
        </Link>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-xl" onClick={() => setOpen(!open)}>
          ☰
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-4">
          <input
            type="text"
            placeholder="Search..."
            className="px-3 py-1 rounded text-black"
            onChange={(e) => setquery(e.target.value)}
          />

          {!user ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Signup</Link>
            </>
          ) : (
            <>
              <span>{user.name}</span>
              <button className="bg-red-500 px-3 py-1 rounded" onClick={logout}>
                Logout
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="mt-3 flex flex-col gap-3 md:hidden">
          <input
            type="text"
            placeholder="Search..."
            className="px-3 py-1 rounded text-black"
            onChange={(e) => setquery(e.target.value)}
          />

          {!user ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Signup</Link>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <span>{user.name}</span>
              <button className="bg-red-500 px-3 py-1 rounded ms-auto" onClick={logout}>
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
