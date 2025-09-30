import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-indigo-600">Mon Portfolio</h1>
        <div className="space-x-6">
          <a href="#skills" className="hover:text-indigo-600">Compétences</a>
          <a href="#projects" className="hover:text-indigo-600">Projets</a>
          <a href="#experience" className="hover:text-indigo-600">Expérience</a>
          <a href="#education" className="hover:text-indigo-600">Formation</a>
          <a href="#contact" className="hover:text-indigo-600">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
