import React from "react";
import { motion } from "framer-motion";
import { Code2, Layers, ShieldCheck, Rocket, Cpu, Cloud } from "lucide-react";

const CustomSoftware = () => {
  const features = [
    {
      icon: <Layers size={40} />,
      title: "Enterprise Solutions",
      desc: "Design and deploy scalable ERP, CRM, and HRM systems tailored to your unique business workflow.",
    },
    {
      icon: <ShieldCheck size={40} />,
      title: "Secure Architecture",
      desc: "We build with robust authentication, encrypted data flows, and role-based access control for maximum protection.",
    },
    {
      icon: <Cpu size={40} />,
      title: "AI & Automation",
      desc: "Leverage AI and automation to optimize operations — from predictive analytics to intelligent chatbots.",
    },
    {
      icon: <Cloud size={40} />,
      title: "Cloud Integration",
      desc: "Seamless deployment on AWS, Azure, or Firebase — ensuring reliability, scalability, and 24/7 uptime.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-black text-gray-100">
      {/* Hero Section */}
      <div className="relative h-[70vh] flex items-center justify-center text-center overflow-hidden">
        <img
          src="https://source.unsplash.com/1600x900/?software,developer,technology"
          alt="Custom Software Development"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 px-6">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-6"
          >
            <div className="p-4 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 shadow-lg shadow-indigo-700/50">
              <Code2 size={60} className="text-white" />
            </div>
          </motion.div>
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-extrabold text-white"
          >
            Custom Software Development
          </motion.h1>
          <p className="mt-6 max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
            We build intelligent, scalable, and secure custom software that
            transforms your business processes into powerful digital ecosystems.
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
            className="text-3xl md:text-4xl font-bold text-indigo-400 mb-4"
          >
            Empower Your Business with Custom Software
          </motion.h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            We specialize in developing tailor-made solutions that drive efficiency,
            streamline workflows, and improve collaboration. From enterprise apps to
            SaaS products, our development process ensures performance, scalability,
            and innovation at every stage.
          </p>
        </div>

        {/* Interactive Feature Cards */}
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
              className="bg-white/10 backdrop-blur-lg border border-gray-800 p-8 rounded-3xl shadow-md hover:shadow-indigo-700/30 text-center"
            >
              <div className="text-indigo-400 mb-4 flex justify-center">
                {f.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {f.title}
              </h3>
              <p className="text-gray-400 text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Process Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold text-indigo-400 mb-4">
              Our Proven Development Process
            </h3>
            <ul className="space-y-3 text-gray-300 list-disc list-inside text-lg">
              <li>🧠 Discovery & Requirement Analysis</li>
              <li>🎨 System Architecture & UX/UI Design</li>
              <li>💻 Agile Development & Testing</li>
              <li>🚀 Deployment, Integration & Training</li>
              <li>🛠 Continuous Support & Optimization</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://source.unsplash.com/600x400/?coding,app,design"
              alt="Development Process"
              className="rounded-3xl shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        </div>

        {/* Technologies Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-r from-indigo-700/30 to-purple-700/20 border border-gray-800 rounded-3xl p-10 text-center shadow-inner"
        >
          <h3 className="text-2xl font-semibold text-white mb-6">
            Technologies We Work With
          </h3>
          <p className="text-gray-300 max-w-3xl mx-auto mb-6">
            We leverage modern tech stacks to ensure speed, security, and
            scalability across all platforms.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-gray-200 text-sm">
            {[
              "React.js",
              "Node.js",
              "Python",
              "Django",
              "MongoDB",
              "MySQL",
              "Firebase",
              "AWS",
              "Google Cloud",
            ].map((tech, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-gray-800/60 rounded-full border border-gray-700 hover:bg-indigo-600 transition-all"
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
          className="bg-gradient-to-r from-indigo-600 to-purple-600 p-12 rounded-3xl text-center shadow-xl"
        >
          <h3 className="text-3xl font-semibold text-white mb-4">
            Why Choose Our Team?
          </h3>
          <p className="max-w-2xl mx-auto text-gray-100 leading-relaxed text-lg">
            We merge innovation with precision — delivering software that not only
            meets technical excellence but also enhances your brand experience.
            Our agile workflow, transparent communication, and dedication ensure
            that every project achieves its full potential.
          </p>
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="mt-8 inline-block bg-white text-indigo-700 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-indigo-200 transition-all"
          >
            Start Your Project →
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CustomSoftware;
