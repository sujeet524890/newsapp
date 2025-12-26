import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchdata, setSearchData] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!searchdata.trim()) return;
    navigate(`/news?q=${searchdata}`);
    setMenuOpen(false);
  };

  return (
    <>
      {/* Navbar */}
      <nav className="w-full h-20 fixed top-0 z-50 bg-[#161822] flex items-center justify-between px-4 sm:px-10">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img src="/fevicon.png" alt="logo" className="h-10" />
        </Link>

        {/* Search (Desktop) */}
        <form
          onSubmit={handleSubmit}
          className="hidden sm:flex bg-white rounded overflow-hidden"
        >
          <input
            type="text"
            placeholder="Search news"
            value={searchdata}
            onChange={(e) => setSearchData(e.target.value)}
            className="px-3 py-1 outline-none text-sm"
          />
          <button className="px-3 bg-indigo-600 text-white text-sm">
            Search
          </button>
        </form>

        {/* Desktop Menu */}
        <ul className="hidden sm:flex text-white gap-6 text-sm">
          {/* <li className="cursor-pointer hover:text-indigo-400">Home</li> */}
          {/* <li className="cursor-pointer hover:text-indigo-400">
            Uttar Pradesh
          </li>
          <li className="cursor-pointer hover:text-indigo-400">About</li> */}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="sm:hidden text-3xl text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="sm:hidden fixed top-20 left-0 w-full bg-[#161822] text-white px-5 py-4 z-40">
          <ul className="flex flex-col gap-3">
            {/* <li
              className="cursor-pointer"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </li> */}
            {/* <li
              className="cursor-pointer"
              onClick={() => setMenuOpen(false)}
            >
              Uttar Pradesh
            </li>
            <li
              className="cursor-pointer"
              onClick={() => setMenuOpen(false)}
            >
              About
            </li> */}
          </ul>

          {/* Mobile Search */}
          <form
            onSubmit={handleSubmit}
            className="mt-4 bg-white rounded flex overflow-hidden"
          >
            <input
              type="text"
              placeholder="Search news"
              value={searchdata}
              onChange={(e) => setSearchData(e.target.value)}
              className="px-3 py-2 w-full text-black outline-none"
            />
            <button className="px-4 bg-indigo-600 text-white">
              Go
            </button>
          </form>
        </div>
      )}
    </>
  );
}

export default Navbar;
