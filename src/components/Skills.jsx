import React from "react";

const skills = [
  { category: "Langages & Frameworks", items: ["Python (Pandas, NumPy, Scikit-learn, TensorFlow, Keras)", "PHP / Laravel", "React.js, FastAPI, Flask"] },
  { category: "Data & IA", items: ["RAG (FAISS, BM25), LangChain, LlamaIndex", "Machine Learning, Deep Learning, NLP", "Embeddings, clustering (DBSCAN)"] },
  { category: "Bases de données & DevOps", items: ["MongoDB, PostgreSQL, SQL Server", "Docker, Git/GitHub, Jenkins"] },
  { category: "BI & Visualisation", items: ["Power BI, Tableau, Matplotlib, Plotly"] },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 max-w-6xl mx-auto px-6">
      <h2 className="text-3xl font-bold text-center mb-12">Compétences</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {skills.map((skill, index) => (
          <div key={index} className="bg-white shadow-md p-6 rounded-lg hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-4">{skill.category}</h3>
            <ul className="list-disc ml-5 space-y-2 text-gray-600">
              {skill.items.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
