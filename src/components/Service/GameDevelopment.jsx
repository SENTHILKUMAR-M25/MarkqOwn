// src/pages/services/GameDevelopment.jsx
import React from "react";
import { motion } from "framer-motion";
import { Gamepad2, Zap, Layers, Code2 } from "lucide-react";

const GameDevelopment = () => {
  const features = [
    {
      icon: <Gamepad2 size={40} className="text-pink-400" />,
      title: "Game Concept & Design",
      desc: "We create unique concepts, storylines, and mechanics tailored to your target audience.",
    },
    {
      icon: <Layers size={40} className="text-purple-400" />,
      title: "2D & 3D Development",
      desc: "Our team develops immersive 2D and 3D games across platforms using Unity, Unreal, and Godot.",
    },
    {
      icon: <Code2 size={40} className="text-blue-400" />,
      title: "Cross-Platform Coding",
      desc: "Efficient coding for mobile, web, and desktop ensuring smooth performance and scalability.",
    },
    {
      icon: <Zap size={40} className="text-green-400" />,
      title: "Advanced Features",
      desc: "Multiplayer, AR/VR, AI integration, analytics, and monetization features for a modern gaming experience.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-gray-100">
      {/* Hero Section */}
      <div className="relative h-[70vh] flex flex-col items-center justify-center text-center overflow-hidden">
        <img
          src="https://source.unsplash.com/1600x900/?gaming,game,developer"
          alt="Game Development"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 px-6">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-6"
          >
            <div className="p-4 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 shadow-lg shadow-purple-700/50">
              <Gamepad2 size={60} className="text-white" />
            </div>
          </motion.div>
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-extrabold text-white"
          >
            Game Development
          </motion.h1>
          <p className="mt-6 max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
            We create immersive 2D & 3D games, multiplayer experiences, and interactive
            applications that engage users and bring your ideas to life.
          </p>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-6 py-20 space-y-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-pink-400 mb-4">
            Our Game Development Expertise
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            From indie games to AAA titles, we deliver full-cycle game development
            services that blend creativity, technology, and user experience.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-white/10 backdrop-blur-lg border border-gray-800 p-8 rounded-3xl shadow-md hover:shadow-pink-700/30 text-center"
            >
              <div className="mb-4 flex justify-center">{f.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Game Development Process */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold text-pink-400 mb-4">
              Our Development Process
            </h3>
            <ul className="space-y-3 text-gray-300 list-disc list-inside text-lg">
              <li>🎮 Game concept & design ideation</li>
              <li>🖌️ 2D & 3D asset creation</li>
              <li>💻 Game engine development & coding</li>
              <li>🌐 Multiplayer & cross-platform integration</li>
              <li>📊 Testing, analytics, and performance optimization</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://source.unsplash.com/600x400/?game,development,developer"
              alt="Game Development Process"
              className="rounded-3xl shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        </div>

        {/* Tools & Engines */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-r from-pink-700/30 to-purple-700/20 border border-gray-800 rounded-3xl p-10 text-center shadow-inner"
        >
          <h3 className="text-2xl font-semibold text-white mb-6">
            Tools & Engines We Use
          </h3>
          <p className="text-gray-300 max-w-3xl mx-auto mb-6">
            We use industry-standard game engines and tools to deliver high-quality gaming experiences.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-gray-200 text-sm">
            {["Unity", "Unreal Engine", "Godot", "Blender", "Figma", "Photoshop"].map(
              (tool, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-gray-800/60 rounded-full border border-gray-700 hover:bg-pink-600 transition-all"
                >
                  {tool}
                </span>
              )
            )}
          </div>
        </motion.div>

        {/* Call To Action */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-pink-600 to-purple-600 p-12 rounded-3xl text-center shadow-xl"
        >
          <h3 className="text-3xl font-semibold text-white mb-4">
            Let’s Create Your Game!
          </h3>
          <p className="max-w-2xl mx-auto text-gray-100 leading-relaxed text-lg">
            Our team is ready to bring your game ideas to life, delivering interactive and
            engaging experiences for players worldwide.
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="mt-8 inline-block bg-white text-pink-700 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-pink-200 transition-all"
          >
            Start Game Development →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default GameDevelopment;
