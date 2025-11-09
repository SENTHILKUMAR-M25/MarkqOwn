// src/pages/services/WebsiteDevelopment.jsx
import React from "react";
import { motion } from "framer-motion";
import { Globe, Code2, Zap, ShieldCheck } from "lucide-react";

const WebsiteDevelopment = () => {
  const features = [
    {
      icon: <Globe size={40} className="text-pink-400" />,
      title: "Responsive Web Design",
      desc: "Create visually appealing and fully responsive websites optimized for all devices and screen sizes.",
    },
    {
      icon: <Code2 size={40} className="text-purple-400" />,
      title: "Frontend & Backend Development",
      desc: "We use modern frameworks and technologies to build scalable, fast, and secure web applications.",
    },
    {
      icon: <Zap size={40} className="text-blue-400" />,
      title: "SEO Optimization",
      desc: "Enhance your website’s visibility on search engines and drive organic traffic with advanced SEO practices.",
    },
    {
      icon: <ShieldCheck size={40} className="text-green-400" />,
      title: "Secure & Maintained",
      desc: "Ensure your website is safe, regularly updated, and supported with post-launch maintenance.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-gray-100">
      {/* Hero Section */}
      <div className="relative h-[70vh] flex flex-col items-center justify-center text-center overflow-hidden">
        <img
          src="https://source.unsplash.com/1600x900/?web-development,coding,website"
          alt="Website Development"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative z-10 px-6">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-6"
          >
            <div className="p-4 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 shadow-lg shadow-purple-700/50">
              <Globe size={60} className="text-white" />
            </div>
          </motion.div>
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-extrabold text-white"
          >
            Website Development
          </motion.h1>
          <p className="mt-6 max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
            Crafting modern, responsive, and SEO-friendly websites tailored to your business needs. From landing pages to complex web applications, we deliver excellence.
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
            End-to-End Web Development Solutions
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            We combine creativity, coding expertise, and technology to build secure, scalable, and user-friendly websites that elevate your online presence.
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

        {/* Development Process */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold text-pink-400 mb-4">
              Our Web Development Process
            </h3>
            <ul className="space-y-3 text-gray-300 list-disc list-inside text-lg">
              <li>📋 Requirement analysis & project planning</li>
              <li>🎨 UI/UX design & prototyping</li>
              <li>💻 Frontend & backend development</li>
              <li>🚀 Deployment & SEO optimization</li>
              <li>🛠 Post-launch maintenance & support</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://source.unsplash.com/600x400/?coding,web,development"
              alt="Web Development Process"
              className="rounded-3xl shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        </div>

        {/* Tools & Technologies */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-r from-pink-700/30 to-purple-700/20 border border-gray-800 rounded-3xl p-10 text-center shadow-inner"
        >
          <h3 className="text-2xl font-semibold text-white mb-6">
            Tools & Technologies We Use
          </h3>
          <p className="text-gray-300 max-w-3xl mx-auto mb-6">
            We leverage the latest web development frameworks, CMS platforms, and cloud technologies to deliver high-performance websites.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-gray-200 text-sm">
            {[
              "HTML5",
              "CSS3",
              "JavaScript",
              "React.js",
              "Node.js",
              "Express.js",
              "Firebase",
              "MongoDB",
            ].map((tech, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-gray-800/60 rounded-full border border-gray-700 hover:bg-pink-600 transition-all"
              >
                {tech}
              </span>
            ))}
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
            Launch Your Website Today
          </h3>
          <p className="max-w-2xl mx-auto text-gray-100 leading-relaxed text-lg">
            Let’s build a modern, fast, and SEO-optimized website that elevates your business and engages your audience.
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="mt-8 inline-block bg-white text-pink-700 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-pink-200 transition-all"
          >
            Start Website Development →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default WebsiteDevelopment;
