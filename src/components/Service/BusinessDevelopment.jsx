import React from "react";
import { motion } from "framer-motion";
import { Briefcase, TrendingUp, Users, Target, BarChart } from "lucide-react";

const BusinessDevelopment = () => {
  const features = [
    {
      icon: <TrendingUp size={40} />,
      title: "Market Research & Analysis",
      desc: "Identify opportunities, understand your competition, and uncover growth potential.",
    },
    {
      icon: <Users size={40} />,
      title: "Customer Acquisition Strategy",
      desc: "Target the right audience, generate leads, and build long-lasting customer relationships.",
    },
    {
      icon: <Target size={40} />,
      title: "Sales & Revenue Optimization",
      desc: "Streamline sales funnels, enhance conversion rates, and maximize revenue growth.",
    },
    {
      icon: <BarChart size={40} />,
      title: "Business Strategy & Planning",
      desc: "Create actionable plans with KPIs, timelines, and measurable objectives for success.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-gray-100">
      {/* Hero Section */}
      <div className="relative h-[50vh] sm:h-[60vh] md:h-[70vh] flex flex-col items-center justify-center text-center overflow-hidden px-4 sm:px-6">
        <img
          src="https://source.unsplash.com/1600x900/?business,office,team"
          alt="Business Development"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-4 sm:mb-6"
          >
            <div className="p-4 rounded-full bg-gradient-to-tr from-yellow-500 to-orange-500 shadow-lg shadow-orange-700/50">
              <Briefcase size={60} className="text-white" />
            </div>
          </motion.div>
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white"
          >
            Business Development
          </motion.h1>
          <p className="mt-4 sm:mt-6 max-w-xl sm:max-w-3xl mx-auto text-gray-300 text-base sm:text-lg leading-relaxed">
            Drive growth, improve operations, and maximize revenue with our strategic business development solutions.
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
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-yellow-400 mb-4">
            Accelerate Your Business Growth
          </h2>
          <p className="text-gray-300 max-w-xl sm:max-w-3xl mx-auto text-base sm:text-lg">
            Our business development services help startups and established companies identify opportunities, implement effective strategies, and increase revenue.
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
              className="bg-white/10 backdrop-blur-lg border border-gray-800 p-6 sm:p-8 rounded-3xl shadow-md hover:shadow-yellow-700/30 text-center"
            >
              <div className="text-yellow-400 mb-4 flex justify-center">{f.icon}</div>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm sm:text-base">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Business Process */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-yellow-400 mb-4">
              Our Business Growth Process
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-gray-300 list-disc list-inside text-sm sm:text-lg">
              <li>🔍 Market research & competitive analysis</li>
              <li>🎯 Strategy planning & KPI definition</li>
              <li>🤝 Lead generation & customer acquisition</li>
              <li>📈 Sales funnel optimization & revenue strategies</li>
              <li>📊 Monitoring, reporting & iterative improvements</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://source.unsplash.com/600x400/?business,team,planning"
              alt="Business Development"
              className="w-full h-auto rounded-3xl shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        </div>

        {/* Tools & Platforms */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-r from-yellow-700/30 to-orange-700/20 border border-gray-800 rounded-3xl p-6 sm:p-10 text-center shadow-inner"
        >
          <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4 sm:mb-6">
            Tools & Platforms We Use
          </h3>
          <p className="text-gray-300 max-w-xl sm:max-w-3xl mx-auto mb-4 sm:mb-6 text-sm sm:text-base">
            We leverage modern CRM, analytics, and automation tools to optimize business growth and performance.
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-6 text-gray-200 text-xs sm:text-sm">
            {[
              "Salesforce",
              "HubSpot",
              "Zoho CRM",
              "Google Analytics",
              "SEMrush",
              "Mailchimp",
              "Slack",
              "Asana",
            ].map((tech, i) => (
              <span
                key={i}
                className="px-3 sm:px-4 py-1 sm:py-2 bg-gray-800/60 rounded-full border border-gray-700 hover:bg-yellow-600 transition-all"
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
          className="bg-gradient-to-r from-yellow-600 to-orange-600 p-6 sm:p-12 rounded-3xl text-center shadow-xl"
        >
          <h3 className="text-2xl sm:text-3xl md:text-3xl font-semibold text-white mb-4">
            Grow Your Business With Us
          </h3>
          <p className="max-w-xl sm:max-w-2xl mx-auto text-gray-100 leading-relaxed text-sm sm:text-lg">
            Let’s craft effective strategies, acquire customers, and maximize your revenue potential.
          </p>
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="mt-6 sm:mt-8 inline-block bg-white text-yellow-700 font-semibold px-5 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg hover:bg-yellow-200 transition-all"
          >
            Start Growing →
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default BusinessDevelopment;
