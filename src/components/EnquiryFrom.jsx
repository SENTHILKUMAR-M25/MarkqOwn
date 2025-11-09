import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const PopupForm = ({ isOpen, onClose }) => {
  const [selectedService, setSelectedService] = useState("");

  const services = [
    "Web Applications Development",
    "Application Development",
    "CRM, ERP & Workflow Systems",
    "E-commerce Development",
    "Automation",
    "Custom Software",
    "Business Development",
    "UI/UX Design",
    "Graphics Design",
    "Game Development",
    "Digital Transformation",
    "Branding & Design",
    "Digital Marketing",
    "Startup MVP Planning",
    "Cyber Security",
    "Crypto & Web3 Solutions",
  ];

  const messagePlaceholder = selectedService
    ? `I’d like to know more about ${selectedService} services.`
    : "Type your message...";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Background Overlay */}
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Popup Form */}
          <motion.div
            className="fixed top-1/2 left-1/2 w-[90%] max-w-md z-50 -translate-x-1/2 -translate-y-1/2 
            bg-gradient-to-br from-[#0f172a]/90 to-[#1e293b]/90 
            border border-white/10 rounded-2xl shadow-2xl 
            p-6 sm:p-8 text-white backdrop-blur-xl"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", stiffness: 120 }}
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
              onClick={onClose}
            >
              <X size={22} />
            </button>

            {/* Header */}
            <h2 className="text-2xl sm:text-3xl font-semibold mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Get in Touch
            </h2>
            <p className="text-gray-300 mb-6 text-sm">
              Fill in your details and our team will contact you shortly.
            </p>

            {/* Form Fields */}
            <form className="space-y-4">
              <div>
                <label className="text-sm text-gray-300">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full mt-1 p-3 bg-white/5 border border-white/10 
                  rounded-lg text-sm text-gray-100 focus:outline-none 
                  focus:ring-2 focus:ring-cyan-500 transition"
                  required
                />
              </div>

              <div>
                <label className="text-sm text-gray-300">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full mt-1 p-3 bg-white/5 border border-white/10 
                  rounded-lg text-sm text-gray-100 focus:outline-none 
                  focus:ring-2 focus:ring-cyan-500 transition"
                  required
                />
              </div>

              {/* Dropdown */}
              <div>
                <label className="text-sm text-gray-300">Select Service</label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  required
                  className="w-full mt-1 p-3 bg-white/5 border border-white/10 
                  rounded-lg text-sm text-gray-100 focus:outline-none 
                  focus:ring-2 focus:ring-cyan-500 transition"
                >
                  <option value="">Choose a service</option>
                  {services.map((service, index) => (
                    <option key={index} value={service} className="text-black">
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="text-sm text-gray-300">Message</label>
                <textarea
                  rows="4"
                  placeholder={messagePlaceholder}
                  className="w-full mt-1 p-3 bg-white/5 border border-white/10 
                  rounded-lg text-sm text-gray-100 focus:outline-none 
                  focus:ring-2 focus:ring-cyan-500 transition resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full mt-4 bg-gradient-to-r from-cyan-500 to-blue-600 
                py-3 rounded-lg text-white font-semibold 
                shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 
                transition-all duration-300"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default PopupForm;
