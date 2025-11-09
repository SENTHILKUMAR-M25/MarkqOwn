// src/pages/services/DigitalTransformation.jsx
import React from "react";
import { motion } from "framer-motion";
import { RefreshCw, Zap, Layers, Code2, PieChart } from "lucide-react";

const DigitalTransformation = () => {
  const features = [
    {
      icon: <RefreshCw size={40} className="text-pink-400" />,
      title: "Strategic Business Consulting",
      desc: "We analyze your operations and digital maturity to design a transformation roadmap aligned with your business goals.",
    },
    {
      icon: <Layers size={40} className="text-purple-400" />,
      title: "Smart Process Automation",
      desc: "Streamline workflows, eliminate bottlenecks, and automate repetitive tasks to boost productivity and reduce costs.",
    },
    {
      icon: <Code2 size={40} className="text-blue-400" />,
      title: "Custom Digital Solutions",
      desc: "From cloud platforms to AI-powered applications, we craft solutions tailored to your business challenges.",
    },
    {
      icon: <Zap size={40} className="text-green-400" />,
      title: "Data-Driven Insights",
      desc: "Harness analytics, AI, and real-time dashboards to make informed, data-backed decisions that drive growth.",
    },
    {
      icon: <PieChart size={40} className="text-yellow-400" />,
      title: "Continuous Innovation",
      desc: "We help you adopt emerging technologies—IoT, AI, Blockchain—to stay ahead in the digital age.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-gray-100">
      {/* Hero Section */}
      <div className="relative h-[70vh] flex flex-col items-center justify-center text-center overflow-hidden">
        <img
          src="https://source.unsplash.com/1600x900/?digital,technology,innovation"
          alt="Digital Transformation"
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
              <RefreshCw size={60} className="text-white" />
            </div>
          </motion.div>
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-extrabold text-white"
          >
            Digital Transformation
          </motion.h1>
          <p className="mt-6 max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
            Accelerate growth and innovation by embracing cutting-edge technology, automation, and data-driven strategies.
            We help organizations modernize operations, enhance customer experience, and gain a competitive edge in the digital era.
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
            Transform. Innovate. Lead.
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            Our digital transformation services are designed to make your business more agile, intelligent, and customer-centric.
            We don’t just implement technology—we help you reimagine your operations, products, and services.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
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

        {/* Digital Transformation Process */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold text-pink-400 mb-4">
              Our Transformation Roadmap
            </h3>
            <ul className="space-y-3 text-gray-300 list-disc list-inside text-lg">
              <li>🔍 Digital assessment & gap analysis</li>
              <li>📐 Custom strategy & technology roadmap</li>
              <li>⚙️ System integration & automation</li>
              <li>📊 Data analytics & AI-driven insights</li>
              <li>🌐 Continuous innovation & emerging tech adoption</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://source.unsplash.com/600x400/?business,technology,innovation"
              alt="Digital Transformation Process"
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
            Tools, Platforms & Emerging Tech
          </h3>
          <p className="text-gray-300 max-w-3xl mx-auto mb-6">
            We leverage industry-leading tools, cloud platforms, and emerging technologies to accelerate transformation and innovation.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-gray-200 text-sm">
            {[
              "SAP",
              "Salesforce",
              "AWS",
              "Azure",
              "Power BI",
              "Tableau",
              "IoT Solutions",
              "AI & ML",
              "Blockchain",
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
            Start Your Digital Journey Today
          </h3>
          <p className="max-w-2xl mx-auto text-gray-100 leading-relaxed text-lg">
            Empower your organization with digital strategies, automation, and innovation to drive growth, efficiency, and competitive advantage.
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="mt-8 inline-block bg-white text-pink-700 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-pink-200 transition-all"
          >
            Request Consultation →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default DigitalTransformation;
