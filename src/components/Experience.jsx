import React from "react";

const experiences = [
  {
    title: "Stagiaire PFE – Développeur IA | 3D Smart Factory",
    date: "Fév 2025 – Juin 2025",
    tasks: [
      "Développement d’un assistant IA complet basé sur Flask et React.",
      "Mise en place d’un système RAG hybride (FAISS + BM25).",
      "Intégration de modèles IA via Ollama (DeepSeek, LLaMA 3, OpenAI, Gemini).",
      "Gestion avancée des documents avec clustering et résumés automatiques.",
    ],
  },
  {
    title: "Stagiaire – Développeur Web | RMA Assur",
    date: "Avr 2022 – Juil 2022",
    tasks: [
      "Conception d’une application Web de gestion de l’assurance.",
      "Développement avec Laravel, Vue.js, GitHub.",
      "Déploiement et maintenance de l’application.",
    ],
  },
  {
    title: "Freelance Développeur Web",
    date: "Juin 2021",
    tasks: [
      "Création d’un site e-commerce avec PHP, HTML, CSS, JS.",
      "Analyse des données utilisateurs pour améliorer l’UX/UI.",
      "Mise en place de dashboards avec Google Analytics API.",
    ],
  },
  {
    title: "Développeur Full-Stack – Projet personnel (Mise en relation)",
    date: "En cours",
    tasks: [
      "Création d’une application Web Backend Laravel, Frontend React, Socket.IO pour messagerie en temps réel.",
      "Gestion multi-utilisateurs (Clients , prestataires , Admin )",
      "Intégration de Recommandation intelligente",
      "Analyse des avis clients grace à l'IA"
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-16 bg-gray-100 px-6">
      <h2 className="text-3xl font-bold text-center mb-8">Expérience</h2>
      <div className="max-w-5xl mx-auto space-y-6">
        {experiences.map((exp, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold text-indigo-600">{exp.title}</h3>
            <p className="text-gray-500">{exp.date}</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              {exp.tasks.map((task, i) => (
                <li key={i}>{task}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
