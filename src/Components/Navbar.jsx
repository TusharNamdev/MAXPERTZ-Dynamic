import React from "react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-gradient-to-r from-indigo-800 to-indigo-900 shadow-md">
      {/* Logo */}
      <div className="text-2xl font-bold flex text-white items-center gap-2">
        <span className="text-blue-400">🌌</span> BrainyLingo
      </div>

      {/* Links */}
      <div className="flex gap-8 text-lg text-white font-medium">
        <a href="/" className="hover:text-blue-400 transition">
          Home
        </a>
        <a href="#" className="hover:text-blue-400 transition">
          Leaderboard
        </a>
        <a href="#" className="hover:text-blue-400 transition">
          Daily Quiz
        </a>
      </div>

      {/* Sign Out Button */}
      <button className="px-5 py-2 bg-blue-500 hover:bg-blue-600 transition rounded-full font-semibold shadow">
        Sign Out
      </button>
    </nav>
  );
};

export default Navbar;
