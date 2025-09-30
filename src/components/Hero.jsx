import React from "react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center text-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
      <div>
        <h1 className="text-4xl md:text-6xl font-bold">Salut, je suis Abdoul Fataou Hama</h1>
        <p className="mt-4 text-lg md:text-2xl">
          Ingénieur d'état en Génie Informatique option (Datascience) | Développeur Full-Stack 
        </p>
        <a
          href="#projects"
          className="mt-6 inline-block bg-white text-indigo-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100"
        >
          Voir mes projets
        </a>
      </div>
    </section>
  );
};

export default Hero;
