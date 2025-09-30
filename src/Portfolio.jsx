import React from "react";
import { motion } from "framer-motion";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      <header className="max-w-5xl mx-auto p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">HAMA IDE | ABDOUL FATAOU</h1>
          <p className="text-sm text-gray-600">Ingénieur Génie Informatique — Data Science</p>
          <div className="mt-2 text-sm text-gray-700">
            <span>📍 Salé, Tabriquet, Maroc</span>
            <span className="mx-2">•</span>
            <a href="mailto:superfataou13@gmail.com" className="underline">superfataou13@gmail.com</a>
            <span className="mx-2">•</span>
            <span>📞 +212 645 097 263</span>
          </div>
        </div>
        <nav className="space-x-4 hidden md:block">
          <a href="#about" className="text-sm hover:underline">About</a>
          <a href="#projects" className="text-sm hover:underline">Projects</a>
          <a href="#experience" className="text-sm hover:underline">Experience</a>
          <a href="#skills" className="text-sm hover:underline">Skills</a>
          <a href="#contact" className="text-sm hover:underline">Contact</a>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto p-6 grid gap-10 md:grid-cols-3">
        {/* Left column */}
        <aside className="md:col-span-1 bg-white rounded-2xl p-6 shadow">
          <section id="profile" className="mb-6">
            <h2 className="text-lg font-semibold mb-2">Profil</h2>
            <p className="text-sm text-gray-700">Ingénieur en génie informatique (option Data Science). Passionné par l'IA, le machine learning et le développement full-stack. Expérience en RAG, LLMs, architectures web et systèmes temps réel.</p>
          </section>

          <section id="contact-short" className="mb-6">
            <h3 className="text-sm font-medium text-gray-700">Liens</h3>
            <ul className="mt-2 text-sm space-y-1">
              <li><a href="https://github.com/Megafat20" target="_blank" rel="noreferrer" className="text-indigo-600 underline">GitHub / Megafat20</a></li>
              <li><a href="mailto:superfataou13@gmail.com" className="underline">superfataou13@gmail.com</a></li>
              <li className="text-gray-600">Télécharger CV (PDF)</li>
            </ul>
          </section>

          <section id="languages" className="mb-6">
            <h3 className="text-sm font-medium text-gray-700">Langues</h3>
            <ul className="mt-2 text-sm text-gray-700">
              <li>Français — Courant</li>
              <li>Anglais — Courant</li>
            </ul>
          </section>

          <section id="interests">
            <h3 className="text-sm font-medium text-gray-700">Centres d'intérêt</h3>
            <p className="text-sm text-gray-700 mt-2">Basketball • Football • Échecs • Veille technologique</p>
          </section>
        </aside>

        {/* Right column */}
        <section className="md:col-span-2">
          <motion.div id="about" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="bg-white rounded-2xl p-6 shadow mb-6">
            <h2 className="text-xl font-semibold mb-2">À propos</h2>
            <p className="text-sm text-gray-700">Je suis Abdoul Fataou, ingénieur Data Science fraîchement diplômé. J'ai développé des assistants IA intégrant RAG (FAISS + BM25), travaillé sur des projets de machine learning (régression, classification d'images) et construit des applications full-stack avec Laravel et React. Je cherche à rejoindre des équipes qui construisent des produits IA responsables et à fort impact.</p>
          </motion.div>

          <motion.div id="projects" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl p-6 shadow mb-6">
            <h2 className="text-xl font-semibold mb-4">Projets & Réalisations</h2>

            <article className="mb-4">
              <h3 className="font-medium">Assistant IA (PFE) — Flask/React, RAG & LLMs</h3>
              <p className="text-sm text-gray-700 mt-1">Conception et implémentation d'un assistant IA intégrant FAISS + BM25, gestion avancée de documents, résumés automatiques et intégration de modèles via Ollama (LLaMA 3, DeepSeek, OpenAI).</p>
            </article>

            <article className="mb-4">
              <h3 className="font-medium">Application de mise en relation — Laravel & React (en cours)</h3>
              <p className="text-sm text-gray-700 mt-1">Plateforme de mise en relation clients/prestataires avec authentification, rôles, recherche, messagerie instantanée (Socket.IO) et gestion d'uploads. Architecture modulaire et prête pour intégration paiement.</p>
            </article>

            <article className="mb-4">
              <h3 className="font-medium">Chatbot temps réel avec Apache Kafka</h3>
              <p className="text-sm text-gray-700 mt-1">Architecture micro-services Python utilisant Kafka comme bus de messages, traitement NLP pour l'analyse d'intentions et scalabilité via partitions Kafka.</p>
            </article>

            <article className="mb-4">
              <h3 className="font-medium">Prédiction de prix de maison (ML)</h3>
              <p className="text-sm text-gray-700 mt-1">Modèle de régression (Scikit-learn), optimisation d'hyperparamètres, précision ~90%, reporting et visualisation (Matplotlib, Tableau).</p>
            </article>

            <article>
              <h3 className="font-medium">Classification d'images — Races de chiens</h3>
              <p className="text-sm text-gray-700 mt-1">Réseau de neurones convolutionnel (TensorFlow/Keras) pour classification d'images, augmentation de données et déploiement d'un notebook interactif pour prédictions.</p>
            </article>
          </motion.div>

          <motion.div id="experience" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl p-6 shadow mb-6">
            <h2 className="text-xl font-semibold mb-4">Expérience professionnelle</h2>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium">Stagiaire PFE – Développeur IA | 3D Smart Factory</h4>
                <p className="text-sm text-gray-700">Février 2025 – Juin 2025</p>
                <ul className="list-disc ml-5 text-sm text-gray-700 mt-2">
                  <li>Développement d'un assistant IA complet (RAG, LLMs, gestion docs).</li>
                  <li>Implémentation JWT, MongoDB, et APIs pour intégration front.</li>
                </ul>
              </div>

              <div>
                <h4 className="font-medium">Développeur Full-Stack – Projet personnel (Mise en relation)</h4>
                <p className="text-sm text-gray-700">En cours</p>
                <ul className="list-disc ml-5 text-sm text-gray-700 mt-2">
                  <li>Backend Laravel, Frontend React, Socket.IO pour messagerie en temps réel.</li>
                </ul>
              </div>

              <div>
                <h4 className="font-medium">Stagiaire – Développeur Web | RMA Assur</h4>
                <p className="text-sm text-gray-700">Avril 2022 – Juillet 2022</p>
              </div>
            </div>
          </motion.div>

          <motion.div id="skills" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="bg-white rounded-2xl p-6 shadow mb-6">
            <h2 className="text-xl font-semibold mb-4">Compétences</h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium">Langages & Frameworks</h4>
                <ul className="text-sm text-gray-700 mt-2 list-disc ml-5">
                  <li>Python (Pandas, NumPy, Scikit-learn, TensorFlow, Keras)</li>
                  <li>PHP / Laravel</li>
                  <li>React.js, FastAPI, Flask</li>
                </ul>
              </div>

              <div>
                <h4 className="font-medium">Data & IA</h4>
                <ul className="text-sm text-gray-700 mt-2 list-disc ml-5">
                  <li>RAG (FAISS, BM25), LangChain, LlamaIndex</li>
                  <li>Machine Learning, Deep Learning, NLP</li>
                  <li>Embeddings, clustering (DBSCAN)</li>
                </ul>
              </div>

              <div>
                <h4 className="font-medium">DB & DevOps</h4>
                <ul className="text-sm text-gray-700 mt-2 list-disc ml-5">
                  <li>MongoDB, PostgreSQL, SQL Server</li>
                  <li>Docker, Git/GitHub, Jenkins</li>
                </ul>
              </div>

              <div>
                <h4 className="font-medium">BI & Visualisation</h4>
                <ul className="text-sm text-gray-700 mt-2 list-disc ml-5">
                  <li>Power BI, Tableau, Matplotlib, Plotly</li>
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div id="contact" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="bg-white rounded-2xl p-6 shadow">
            <h2 className="text-xl font-semibold mb-4">Contact</h2>
            <p className="text-sm text-gray-700">Vous pouvez me joindre par mail ou téléphone. Je suis disponible pour des entretiens et des collaborations.</p>
            <div className="mt-4">
              <a href="mailto:superfataou13@gmail.com" className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Contacter par mail</a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="max-w-5xl mx-auto p-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} Abdoul Fataou Hama Ide — Portfolio</footer>
    </div>
  );
}
