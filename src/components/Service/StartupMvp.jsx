import React from "react";
import { motion } from "framer-motion";
import { Rocket, Lightbulb, Layers, Cpu } from "lucide-react";

const StartupMVP = () => {
  const features = [
    {
      icon: <Lightbulb size={40} />,
      title: "Idea Validation",
      desc: "Transform your vision into a tested, validated MVP to reduce risk and attract investors.",
    },
    {
      icon: <Layers size={40} />,
      title: "UI/UX Design & Prototyping",
      desc: "Design intuitive, user-centric interfaces and interactive prototypes for early testing.",
    },
    {
      icon: <Cpu size={40} />,
      title: "Agile Development",
      desc: "Rapid, iterative development using modern tech stacks to launch quickly and efficiently.",
    },
    {
      icon: <Rocket size={40} />,
      title: "Cloud Deployment",
      desc: "Deploy on cloud platforms for scalability, fast performance, and global accessibility.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-gray-100">
      {/* Hero Section */}
      <div className="relative h-[70vh] flex flex-col items-center justify-center text-center overflow-hidden">
        <img
          src="https://source.unsplash.com/1600x900/?startup,rocket,technology"
          alt="Startup MVP"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 px-6">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-6"
          >
            <div className="p-4 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500 shadow-lg shadow-indigo-700/50">
              <Rocket size={60} className="text-white" />
            </div>
          </motion.div>
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-extrabold text-white"
          >
            Startup MVP Development
          </motion.h1>
          <p className="mt-6 max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
            Rapidly transform ideas into validated, scalable MVPs with our end-to-end
            startup product development services.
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
          <h2 className="text-3xl md:text-4xl font-bold text-purple-400 mb-4">
            From Idea to Launch
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            Our Startup MVP service helps entrepreneurs validate ideas, design
            engaging experiences, and launch fast — giving you the insights and
            confidence to scale.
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
              className="bg-white/10 backdrop-blur-lg border border-gray-800 p-8 rounded-3xl shadow-md hover:shadow-purple-700/30 text-center"
            >
              <div className="text-purple-400 mb-4 flex justify-center">{f.icon}</div>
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
            <h3 className="text-2xl font-semibold text-purple-400 mb-4">
              Our Agile MVP Process
            </h3>
            <ul className="space-y-3 text-gray-300 list-disc list-inside text-lg">
              <li>🧠 Idea discovery & validation</li>
              <li>🎨 UX/UI design & interactive prototyping</li>
              <li>💻 Rapid MVP development & testing</li>
              <li>🚀 Deployment & cloud integration</li>
              <li>📊 User feedback & iteration</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://source.unsplash.com/600x400/?startup,app,development"
              alt="MVP Development"
              className="rounded-3xl shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        </div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-r from-purple-700/30 to-indigo-700/20 border border-gray-800 rounded-3xl p-10 text-center shadow-inner"
        >
          <h3 className="text-2xl font-semibold text-white mb-6">
            Technologies We Use
          </h3>
          <p className="text-gray-300 max-w-3xl mx-auto mb-6">
            Modern tech stacks for fast, scalable, and secure MVP development.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-gray-200 text-sm">
            {[
              "React.js",
              "Next.js",
              "Node.js",
              "Express",
              "MongoDB",
              "Firebase",
              "AWS",
              "Figma",
            ].map((tech, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-gray-800/60 rounded-full border border-gray-700 hover:bg-purple-600 transition-all"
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
          className="bg-gradient-to-r from-purple-600 to-indigo-600 p-12 rounded-3xl text-center shadow-xl"
        >
          <h3 className="text-3xl font-semibold text-white mb-4">
            Launch Your MVP With Confidence
          </h3>
          <p className="max-w-2xl mx-auto text-gray-100 leading-relaxed text-lg">
            Let’s bring your idea to life with a fully functional MVP that attracts
            users, investors, and growth opportunities.
          </p>
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="mt-8 inline-block bg-white text-purple-700 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-purple-200 transition-all"
          >
            Start Your MVP →
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default StartupMVP;
