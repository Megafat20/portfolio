import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-indigo-600 text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
        <p className="mb-6">Envie de collaborer ? Contacte-moi par mail.</p>
        <a
          href="mailto:superfataou13@gmail.com"
          className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold shadow hover:bg-gray-100"
        >
          superfataou13@gmail.com
        </a>
      </div>
    </section>
  );
};

export default Contact;
