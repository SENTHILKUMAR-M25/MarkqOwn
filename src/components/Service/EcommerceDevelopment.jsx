import React from "react";
import { motion } from "framer-motion";
import { ShoppingCart, CreditCard, Server, Zap, Cpu } from "lucide-react";

const Ecommerce = () => {
  const features = [
    {
      icon: <ShoppingCart size={40} />,
      title: "Custom Store Design",
      desc: "Tailored, responsive e-commerce websites that reflect your brand identity and engage users.",
    },
    {
      icon: <CreditCard size={40} />,
      title: "Secure Payment Integration",
      desc: "Integrate reliable payment gateways like Stripe, PayPal, and Razorpay for safe transactions.",
    },
    {
      icon: <Server size={40} />,
      title: "Scalable Backend",
      desc: "Robust backend systems built to handle high traffic, product catalogs, and user management.",
    },
    {
      icon: <Zap size={40} />,
      title: "Performance & SEO",
      desc: "Optimized for speed, search engines, and conversion to drive sales and grow your business.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-gray-100">
      {/* Hero Section */}
      <div className="relative h-[70vh] flex flex-col items-center justify-center text-center overflow-hidden">
        <img
          src="https://source.unsplash.com/1600x900/?ecommerce,shopping,store"
          alt="E-Commerce Development"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 px-6">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-6"
          >
            <div className="p-4 rounded-full bg-gradient-to-tr from-green-500 to-cyan-500 shadow-lg shadow-cyan-700/50">
              <ShoppingCart size={60} className="text-white" />
            </div>
          </motion.div>
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-extrabold text-white"
          >
            E-Commerce Development
          </motion.h1>
          <p className="mt-6 max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
            Build scalable, secure, and high-performing e-commerce platforms that
            convert visitors into loyal customers.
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
          <h2 className="text-3xl md:text-4xl font-bold text-green-400 mb-4">
            Delivering Exceptional E-Commerce Experiences
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            Our e-commerce development solutions are designed to enhance user experience,
            increase conversion, and simplify backend operations — empowering businesses to
            succeed online.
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
              className="bg-white/10 backdrop-blur-lg border border-gray-800 p-8 rounded-3xl shadow-md hover:shadow-green-700/30 text-center"
            >
              <div className="text-green-400 mb-4 flex justify-center">{f.icon}</div>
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
            <h3 className="text-2xl font-semibold text-green-400 mb-4">
              Our E-Commerce Development Process
            </h3>
            <ul className="space-y-3 text-gray-300 list-disc list-inside text-lg">
              <li>🧩 Requirement Analysis & Strategy</li>
              <li>🎨 UI/UX Design & Prototype</li>
              <li>💻 Platform Development (Web & Mobile)</li>
              <li>🔗 Payment Gateway & API Integration</li>
              <li>🚀 Testing, Deployment & Optimization</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://source.unsplash.com/600x400/?online,store,ecommerce"
              alt="E-Commerce Development"
              className="rounded-3xl shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        </div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-r from-green-700/30 to-cyan-700/20 border border-gray-800 rounded-3xl p-10 text-center shadow-inner"
        >
          <h3 className="text-2xl font-semibold text-white mb-6">
            Technologies We Use
          </h3>
          <p className="text-gray-300 max-w-3xl mx-auto mb-6">
            We use modern tech stacks to ensure high performance, security, and seamless shopping experiences.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-gray-200 text-sm">
            {[
              "React.js",
              "Next.js",
              "Node.js",
              "Express",
              "MongoDB",
              "Firebase",
              "Stripe",
              "PayPal",
              "AWS",
            ].map((tech, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-gray-800/60 rounded-full border border-gray-700 hover:bg-green-600 transition-all"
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
          className="bg-gradient-to-r from-green-600 to-cyan-600 p-12 rounded-3xl text-center shadow-xl"
        >
          <h3 className="text-3xl font-semibold text-white mb-4">
            Launch Your E-Commerce Platform Today
          </h3>
          <p className="max-w-2xl mx-auto text-gray-100 leading-relaxed text-lg">
            Build a scalable, secure, and high-converting online store that drives sales and growth.
          </p>
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="mt-8 inline-block bg-white text-green-700 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-green-200 transition-all"
          >
            Start Your Store →
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Ecommerce;
