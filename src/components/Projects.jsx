import React from "react";

const projects = [
    {
      title: "Assistant IA (PFE)",
      tech: "Flask/React, RAG & LLMs",
      description: "Conception et implémentation d'un assistant IA intégrant FAISS + BM25, gestion avancée de documents, résumés automatiques et intégration de modèles via Ollama (LLaMA 3, DeepSeek, OpenAI).",
      link: "https://github.com/Megafat20/PFE" ,
    },
    {
      title: "Application de mise en relation",
      tech: "Laravel & React",
      description: "Plateforme de mise en relation clients/prestataires avec authentification, rôles, recherche, messagerie instantanée et gestion d'uploads.",
      link: null
    },
    {
      title: "Chatbot temps réel",
      tech: "Python + Kafka",
      description: "Architecture micro-services Python utilisant Kafka comme bus de messages, traitement NLP pour l'analyse d'intentions.",
      link: null
    },
    {
      title: "Prédiction de prix de maison",
      tech: "Scikit-learn",
      description: "Modèle de régression, optimisation d'hyperparamètres, précision ~90%, reporting et visualisation.",
      link: null
    },
    {
      title: "Classification d'images — Races de chiens",
      tech: "TensorFlow/Keras",
      description: "Réseau de neurones convolutionnel pour classification d'images, augmentation de données et déploiement d'un notebook interactif.",
      link: null
    },
  ];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Projets</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-2">{project.description}</p>
              <p className="text-sm text-gray-400 mb-4">{project.tech}</p>
              <a
                href={project.link}
                className="text-indigo-600 font-semibold hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Voir sur GitHub →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
