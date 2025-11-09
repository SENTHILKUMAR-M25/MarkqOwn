// src/pages/services/Branding.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { PenTool, Layers, Feather, Award, Palette } from "lucide-react";

const Branding = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const features = [
    {
      icon: <Feather size={40} />,
      title: "Brand Strategy",
      desc: "Define your vision, mission, and positioning to build a strong foundation for your brand.",
    },
    {
      icon: <Palette size={40} />,
      title: "Visual Identity Design",
      desc: "Create logos, color palettes, typography, and design systems that represent your brand.",
    },
    {
      icon: <Layers size={40} />,
      title: "Brand Guidelines",
      desc: "Develop comprehensive guidelines to ensure consistent brand representation across all platforms.",
    },
    {
      icon: <Award size={40} />,
      title: "Brand Recognition & Growth",
      desc: "Enhance market presence and trust through impactful branding and storytelling.",
    },
  ];

  const [form, setForm] = React.useState({ name: "", email: "", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${form.name}, we will contact you soon!`);
    setForm({ name: "", email: "", message: "" });
    setIsPopupOpen(false);
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-gray-100">
      {/* Hero Section */}
      <div className="relative h-[50vh] sm:h-[60vh] md:h-[70vh] flex flex-col items-center justify-center text-center overflow-hidden px-4 sm:px-6">
        <img
          src="https://source.unsplash.com/1600x900/?branding,logo,identity"
          alt="Branding & Identity"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-6"
          >
            <div className="p-4 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 shadow-lg shadow-purple-700/50">
              <PenTool size={60} className="text-white" />
            </div>
          </motion.div>
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white"
          >
            Branding & Identity
          </motion.h1>
          <p className="mt-4 sm:mt-6 max-w-xl sm:max-w-3xl mx-auto text-gray-300 text-base sm:text-lg leading-relaxed">
            Craft a strong, memorable brand identity that connects with your audience and communicates your value effectively.
          </p>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-pink-400 mb-4">
            Build a Memorable Brand
          </h2>
          <p className="text-gray-300 max-w-xl sm:max-w-3xl mx-auto text-base sm:text-lg">
            Our branding and identity services help startups and businesses define their voice, establish a visual presence, and connect with audiences effectively.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-white/10 backdrop-blur-lg border border-gray-800 p-6 sm:p-8 rounded-3xl shadow-md hover:shadow-pink-700/30 text-center"
            >
              <div className="text-pink-400 mb-4 flex justify-center">{f.icon}</div>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm sm:text-base">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Branding Process */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-pink-400 mb-4">
              Our Branding Process
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-gray-300 list-disc list-inside text-sm sm:text-lg">
              <li>📝 Brand strategy and positioning</li>
              <li>🎨 Logo, typography & visual design</li>
              <li>📚 Brand guidelines for consistency</li>
              <li>📢 Marketing collateral & social branding</li>
              <li>🌟 Brand growth & recognition strategies</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://source.unsplash.com/600x400/?branding,logo,design"
              alt="Branding Process"
              className="w-full h-auto rounded-3xl shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        </div>

        {/* Tools & Platforms */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-r from-pink-700/30 to-purple-700/20 border border-gray-800 rounded-3xl p-6 sm:p-10 text-center shadow-inner"
        >
          <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4 sm:mb-6">
            Tools & Platforms We Use
          </h3>
          <p className="text-gray-300 max-w-xl sm:max-w-3xl mx-auto mb-4 sm:mb-6 text-sm sm:text-base">
            We leverage top design and branding tools to create stunning identities.
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-6 text-gray-200 text-xs sm:text-sm">
            {[
              "Adobe Illustrator",
              "Figma",
              "Adobe Photoshop",
              "Canva",
              "Sketch",
              "Adobe XD",
            ].map((tool, i) => (
              <span
                key={i}
                className="px-3 sm:px-4 py-1 sm:py-2 bg-gray-800/60 rounded-full border border-gray-700 hover:bg-pink-600 transition-all"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Call To Action */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-pink-600 to-purple-600 p-6 sm:p-12 rounded-3xl text-center shadow-xl"
        >
          <h3 className="text-2xl sm:text-3xl md:text-3xl font-semibold text-white mb-4">
            Build a Strong Brand Today
          </h3>
          <p className="max-w-xl sm:max-w-2xl mx-auto text-gray-100 leading-relaxed text-sm sm:text-lg">
            Let us help you create a compelling brand identity that resonates with your audience and elevates your business.
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            onClick={() => setIsPopupOpen(true)}
            className="mt-6 sm:mt-8 inline-block bg-white text-pink-700 font-semibold px-5 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg hover:bg-pink-200 transition-all"
          >
            Start Branding →
          </motion.button>
        </motion.div>
      </div>

      {/* Popup Modal */}
      {isPopupOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-gray-900 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl backdrop-blur-md border border-gray-700"
          >
            <div className="flex justify-between items-center mb-4 sm:mb-6">
              <h3 className="text-xl sm:text-2xl font-semibold text-pink-400">
                Branding Enquiry
              </h3>
              <button
                onClick={() => setIsPopupOpen(false)}
                className="text-gray-400 hover:text-pink-500 font-bold text-xl sm:text-2xl"
              >
                &times;
              </button>
            </div>
            <form className="space-y-3 sm:space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full bg-gray-800/50 border border-gray-700 rounded-xl px-3 sm:px-4 py-2 sm:py-3 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full bg-gray-800/50 border border-gray-700 rounded-xl px-3 sm:px-4 py-2 sm:py-3 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
              />
              <textarea
                name="message"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                rows="4"
                required
                className="w-full bg-gray-800/50 border border-gray-700 rounded-xl px-3 sm:px-4 py-2 sm:py-3 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                type="submit"
                className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold px-6 py-2 sm:py-3 rounded-full shadow-lg transition-all"
              >
                Submit Enquiry
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Branding;
