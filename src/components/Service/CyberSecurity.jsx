import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Lock, Eye, Network, AlertTriangle, Server } from "lucide-react";

const CyberSecurity = () => {
  const features = [
    {
      icon: <Lock size={40} />,
      title: "Data Protection & Encryption",
      desc: "End-to-end encryption, secure storage, and identity protection for sensitive information.",
    },
    {
      icon: <Network size={40} />,
      title: "Network Security",
      desc: "Advanced firewall, intrusion detection, and vulnerability management to secure your infrastructure.",
    },
    {
      icon: <Eye size={40} />,
      title: "Threat Monitoring & Intelligence",
      desc: "24/7 threat detection and real-time analytics to identify and stop attacks before they escalate.",
    },
    {
      icon: <AlertTriangle size={40} />,
      title: "Incident Response & Recovery",
      desc: "Immediate action and forensics in the event of a breach — minimizing downtime and data loss.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-gray-100">
      {/* Hero Section */}
      <div className="relative h-[70vh] flex items-center justify-center text-center overflow-hidden">
        <img
          src="https://source.unsplash.com/1600x900/?cybersecurity,network,technology"
          alt="Cyber Security"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 px-6">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-6"
          >
            <div className="p-4 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-400 shadow-lg shadow-cyan-600/50">
              <ShieldCheck size={60} className="text-white" />
            </div>
          </motion.div>
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-extrabold text-white"
          >
            Cyber Security Solutions
          </motion.h1>
          <p className="mt-6 max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
            Safeguarding your digital ecosystem through advanced protection, proactive monitoring, and rapid response strategies.
          </p>
        </div>
      </div>

      {/* About Section */}
      <div className="max-w-6xl mx-auto px-6 py-20 space-y-16">
        <div className="text-center">
          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="text-3xl md:text-4xl font-bold text-cyan-400 mb-4"
          >
            Protect. Prevent. Respond.
          </motion.h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            Our cybersecurity services are designed to fortify your organization’s digital infrastructure against evolving cyber threats.
            We combine human expertise, machine learning, and AI-driven analytics to deliver intelligent, real-time defense solutions.
          </p>
        </div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((f, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-white/10 backdrop-blur-lg border border-gray-800 p-8 rounded-3xl shadow-md hover:shadow-cyan-600/30 text-center"
            >
              <div className="text-cyan-400 mb-4 flex justify-center">{f.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Security Strategy */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
              Our Security Framework
            </h3>
            <ul className="space-y-3 text-gray-300 list-disc list-inside text-lg">
              <li>🔍 Comprehensive risk & vulnerability assessments</li>
              <li>⚙️ Security architecture and policy implementation</li>
              <li>🧠 AI-powered threat analytics & real-time monitoring</li>
              <li>🚨 Rapid incident response & recovery planning</li>
              <li>📜 Compliance with ISO 27001, GDPR, and HIPAA standards</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://source.unsplash.com/600x400/?cybersecurity,data,shield"
              alt="Cyber Security"
              className="rounded-3xl shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        </div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-r from-cyan-700/30 to-blue-700/20 border border-gray-800 rounded-3xl p-10 text-center shadow-inner"
        >
          <h3 className="text-2xl font-semibold text-white mb-6">
            Technologies & Tools We Trust
          </h3>
          <p className="text-gray-300 max-w-3xl mx-auto mb-6">
            We leverage advanced tools for penetration testing, endpoint protection,
            and continuous monitoring to safeguard your data.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-gray-200 text-sm">
            {[
              "Wireshark",
              "Metasploit",
              "Burp Suite",
              "Kali Linux",
              "Splunk",
              "SIEM Tools",
              "AWS Security Hub",
              "Azure Defender",
            ].map((tech, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-gray-800/60 rounded-full border border-gray-700 hover:bg-cyan-600 transition-all"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Why Choose Us */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-cyan-600 to-blue-600 p-12 rounded-3xl text-center shadow-xl"
        >
          <h3 className="text-3xl font-semibold text-white mb-4">
            Why Choose Our Cyber Defense Team?
          </h3>
          <p className="max-w-2xl mx-auto text-gray-100 leading-relaxed text-lg">
            We don’t just react — we anticipate. With proactive security
            intelligence, deep technical expertise, and continuous monitoring,
            we protect your organization from evolving digital threats while
            maintaining operational excellence and compliance.
          </p>
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="mt-8 inline-block bg-white text-cyan-700 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-cyan-200 transition-all"
          >
            Get Secured Now →
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CyberSecurity;
