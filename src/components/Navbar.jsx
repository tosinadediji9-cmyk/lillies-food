
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full bg-[#003B36] px-6 md:px-16 py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <svg
            width="28"
            height="32"
            viewBox="0 0 28 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14 2C14 2 3 13 3 19C3 25 7.5 29 14 29C20.5 29 25 25 25 19C25 13 14 2 14 2Z"
              fill="#F4E8D4"
            />
            <path
              d="M14 2C14 2 10 10 10 17C10 22 13 26 18 27C13 29 7 26 5 21C2 15 9 6 14 2Z"
              fill="#B8E6E1"
            />
          </svg>

          <span className="text-white text-lg font-bold tracking-wide">
            Lilies
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm">

          <Link
            to="/"
            className="text-[#E8E1D4] hover:text-white transition"
          >
            Home
          </Link>

          <Link
            to="/login"
            className="text-[#E8E1D4] hover:text-white transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-[#E9C28E] text-[#173B35] px-7 py-3 rounded-md font-semibold hover:bg-[#F4D5A8] transition"
          >
            Sign Up
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-2xl"
          aria-label="Open navigation menu"
        >
          ☰
        </button>

      </div>
    </nav>
  );
};

export default Navbar;
