import React from "react";
import { motion } from "framer-motion";
import { Cpu, Monitor, HardDrive, MousePointer } from "lucide-react";

const ComputePeripherals = () => {
  const features = [
    { icon: <Cpu size={40} />, title: "High-Performance CPUs", desc: "We provide computing solutions with the latest processors optimized for speed and reliability." },
    { icon: <Monitor size={40} />, title: "Displays & Monitors", desc: "Get crystal-clear displays with high resolution, color accuracy, and refresh rates for all tasks." },
    { icon: <HardDrive size={40} />, title: "Storage Solutions", desc: "SSD, NVMe, and HDD storage options to meet your performance, capacity, and reliability needs." },
    { icon: <MousePointer size={40} />, title: "Peripherals & Accessories", desc: "Keyboards, mice, webcams, and more, designed for comfort, efficiency, and productivity." },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-gray-100">
      {/* Hero Section */}
      <div className="relative h-[50vh] sm:h-[60vh] md:h-[70vh] flex flex-col items-center justify-center text-center overflow-hidden px-4 sm:px-6">
        <img
          src="https://source.unsplash.com/1600x900/?computer,hardware,peripherals"
          alt="Compute & Peripherals"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-4 sm:mb-6"
          >
            <div className="p-4 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-500 shadow-lg shadow-cyan-700/50">
              <Cpu size={60} className="text-white" />
            </div>
          </motion.div>
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white"
          >
            Compute & Peripherals
          </motion.h1>
          <p className="mt-4 sm:mt-6 max-w-xl sm:max-w-3xl mx-auto text-gray-300 text-base sm:text-lg leading-relaxed">
            High-performance computing solutions and essential peripherals to power your business, gaming, and productivity needs.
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
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-cyan-400 mb-4">
            Our Hardware Solutions
          </h2>
          <p className="text-gray-300 max-w-xl sm:max-w-3xl mx-auto text-base sm:text-lg">
            From powerful CPUs to essential peripherals, we deliver computing solutions that are reliable, efficient, and tailored to your requirements.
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
              className="bg-white/10 backdrop-blur-lg border border-gray-800 p-6 sm:p-8 rounded-3xl shadow-md hover:shadow-cyan-700/30 text-center"
            >
              <div className="text-cyan-400 mb-4 flex justify-center">{f.icon}</div>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm sm:text-base">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Hardware Process */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-cyan-400 mb-4">
              Our Approach
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-gray-300 list-disc list-inside text-sm sm:text-lg">
              <li>💻 Assessing computing requirements</li>
              <li>🛠️ Selecting hardware components</li>
              <li>🔧 Assembling and configuring systems</li>
              <li>⚡ Optimizing performance and reliability</li>
              <li>📦 Ongoing support and upgrades</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://source.unsplash.com/600x400/?computer,hardware"
              alt="Compute Process"
              className="w-full h-auto rounded-3xl shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        </div>

        {/* Tools & Brands */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-r from-cyan-700/30 to-blue-700/20 border border-gray-800 rounded-3xl p-6 sm:p-10 text-center shadow-inner"
        >
          <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4 sm:mb-6">
            Top Brands & Tools
          </h3>
          <p className="text-gray-300 max-w-xl sm:max-w-3xl mx-auto mb-4 sm:mb-6 text-sm sm:text-base">
            We work with trusted hardware brands and peripherals to ensure high performance and durability.
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-6 text-gray-200 text-xs sm:text-sm">
            {["Intel", "AMD", "NVIDIA", "Logitech", "Corsair", "Kingston", "Dell", "HP"].map((brand, i) => (
              <span
                key={i}
                className="px-3 sm:px-4 py-1 sm:py-2 bg-gray-800/60 rounded-full border border-gray-700 hover:bg-cyan-600 transition-all"
              >
                {brand}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Call To Action */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-cyan-600 to-blue-600 p-6 sm:p-12 rounded-3xl text-center shadow-xl"
        >
          <h3 className="text-2xl sm:text-3xl md:text-3xl font-semibold text-white mb-4">
            Upgrade Your Systems Today
          </h3>
          <p className="max-w-xl sm:max-w-2xl mx-auto text-gray-100 leading-relaxed text-sm sm:text-lg">
            Contact us to get custom computing solutions and peripherals that meet your exact requirements.
          </p>
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="mt-6 sm:mt-8 inline-block bg-white text-cyan-700 font-semibold px-5 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg hover:bg-cyan-200 transition-all"
          >
            Enquire Now →
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ComputePeripherals;
