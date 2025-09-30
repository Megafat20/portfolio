import React from "react";

const education = [
  {
    degree: "Diplôme d'État d'Ingénieur en Génie Informatique (Option Data Science)",
    school: "Sup MTI, Rabat, Maroc",
    period: "2023 – 2025",
    details:
      "Spécialisation en Intelligence Artificielle, Machine Learning et développement Full-Stack.",
  },
  {
    degree: "Licence d’Ingénierie des Systèmes et Information",
    school: "Sup MTI, Rabat, Maroc",
    period: "2020 – 2023",
    details: "",
  },
  {
    degree: "Baccalauréat scientifique",
    school: "CSP Tayamana, Niamey, Niger",
    period: "2019 – 2020",
    details: "",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-16 bg-white px-6">
      <h2 className="text-3xl font-bold text-center mb-8">Formation</h2>
      <div className="max-w-4xl mx-auto space-y-6">
        {education.map((edu, idx) => (
          <div key={idx} className="p-6 rounded-xl shadow-sm border">
            <h3 className="text-xl font-semibold">{edu.degree}</h3>
            <p className="text-indigo-600">{edu.school}</p>
            <p className="text-gray-400 text-sm">{edu.period}</p>
            {edu.details && <p className="mt-2 text-gray-700">{edu.details}</p>}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
