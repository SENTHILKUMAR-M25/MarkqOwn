// src/pages/services/ApplicationDevelopment.jsx
import React , { useState } from "react";
import { motion } from "framer-motion";
import { Smartphone, Code2, Zap, ShieldCheck } from "lucide-react";
import PopupForm from "../EnquiryFrom.jsx";
const ApplicationDevelopment = () => {
   const [open, setOpen] = useState(false);
  const features = [
    {
      icon: <Smartphone size={40} className="text-pink-400" />,
      title: "Mobile App Design",
      desc: "Create intuitive, user-friendly mobile applications with engaging UI/UX for iOS and Android platforms.",
    },
    {
      icon: <Code2 size={40} className="text-purple-400" />,
      title: "Cross-Platform Development",
      desc: "Develop robust and scalable applications using React Native, Flutter, or native development frameworks.",
    },
    {
      icon: <Zap size={40} className="text-blue-400" />,
      title: "Backend Integration",
      desc: "Seamlessly connect apps with APIs, databases, and cloud services for smooth data flow and functionality.",
    },
    {
      icon: <ShieldCheck size={40} className="text-green-400" />,
      title: "Maintenance & Security",
      desc: "Ensure your app remains updated, secure, and optimized for performance across all devices.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-gray-100">
      {/* Hero Section */}
      <div className="relative h-[70vh] flex flex-col items-center justify-center text-center overflow-hidden">
        <img
          src="https://www.freepik.com/free-vector/gradient-ui-ux-background_17349978.htm#fromView=search&page=1&position=9&uuid=e55e907b-a5f2-481d-bf32-d2d1e18f2404&query=app+development"
          alt="Application Development"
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
              <Smartphone size={60} className="text-white" />
            </div>
          </motion.div>
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-extrabold text-white"
          >
            Application Development
          </motion.h1>
          <p className="mt-6 max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
            Build powerful, intuitive, and high-performance mobile applications that deliver seamless user experiences and drive business growth.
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
            End-to-End App Development Solutions
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            We craft mobile applications tailored to your business objectives. From design to deployment, we ensure robust, scalable, and visually stunning apps.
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

        {/* App Development Process */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold text-pink-400 mb-4">
              Our App Development Process
            </h3>
            <ul className="space-y-3 text-gray-300 list-disc list-inside text-lg">
              <li>📋 Requirement gathering & planning</li>
              <li>🎨 UI/UX design & prototyping</li>
              <li>💻 Cross-platform or native development</li>
              <li>🚀 Testing, deployment & app store launch</li>
              <li>🛠 Post-launch support & updates</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://source.unsplash.com/600x400/?app,smartphone,development"
              alt="App Development Process"
              className="rounded-3xl shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        </div>

        {/* Tools & Platforms */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-r from-pink-700/30 to-purple-700/20 border border-gray-800 rounded-3xl p-10 text-center shadow-inner"
        >
          <h3 className="text-2xl font-semibold text-white mb-6">
            Tools & Platforms We Use
          </h3>
          <p className="text-gray-300 max-w-3xl mx-auto mb-6">
            We use modern frameworks, SDKs, and cloud platforms to build fast, reliable, and scalable applications.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-gray-200 text-sm">
            {[
              "React Native",
              "Flutter",
              "Swift",
              "Kotlin",
              "Firebase",
              "AWS",
              "Node.js",
              "GraphQL",
            ].map((tool, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-gray-800/60 rounded-full border border-gray-700 hover:bg-pink-600 transition-all"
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
          className="bg-gradient-to-r from-pink-600 to-purple-600 p-12 rounded-3xl text-center shadow-xl"
        >
          <h3 className="text-3xl font-semibold text-white mb-4">
            Build Your App Today
          </h3>
          <p className="max-w-2xl mx-auto text-gray-100 leading-relaxed text-lg">
            Bring your app idea to life with a stunning, fast, and scalable mobile application that engages users and grows your business.
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            onClick={() => setOpen(true)}
            className="mt-8 inline-block bg-white text-pink-700 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-pink-200 transition-all"
          >
            Start App Development →
          </motion.button>
        </motion.div>
         <PopupForm isOpen={open} onClose={() => setOpen(false)} />
      </div>
    </section>
  );
};

export default ApplicationDevelopment;
