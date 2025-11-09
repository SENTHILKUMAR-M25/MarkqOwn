// src/pages/services/GraphicDesign.jsx
import React from "react";
import { motion } from "framer-motion";
import { Palette, PenTool, Image, Sparkles, Layers, Monitor } from "lucide-react";

const GraphicDesign = () => {
  return (
    <section className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white text-gray-800">
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center text-center overflow-hidden">
        <img
          src="https://source.unsplash.com/1600x900/?graphic-design,creativity"
          alt="Graphic Design"
          className="absolute inset-0 w-full h-full object-cover brightness-50"
        />
        <div className="relative z-10 text-white px-4">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold"
          >
            Graphic Design
          </motion.h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-200">
            Turning ideas into striking visuals that communicate your brand story with clarity and impact.
          </p>
        </div>
      </div>

      {/* Introduction Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-16">
        <div className="text-center">
          <h2 className="text-3xl font-semibold mb-4">Our Design Philosophy</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Every design tells a story — and we make yours unforgettable. Our graphic design team focuses
            on creativity, balance, and emotion to create designs that make your brand shine across digital
            and print media.
          </p>
        </div>

        {/* Design Process Section */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-semibold mb-3">Our Creative Process</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>🎯 Understanding brand identity and design goals</li>
              <li>✏️ Concept sketching & mood board creation</li>
              <li>🖼️ Visual design & typography selection</li>
              <li>🎨 Iteration and client feedback refinement</li>
              <li>🚀 Final design delivery with print & digital assets</li>
            </ul>
          </motion.div>

          <motion.img
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            src="https://source.unsplash.com/800x600/?branding,poster-design"
            alt="Graphic Design Process"
            className="rounded-3xl shadow-lg"
          />
        </div>

        {/* Services Section */}
        <div className="text-center">
          <h3 className="text-3xl font-semibold mb-6">What We Offer</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Palette className="w-10 h-10 text-pink-600 mb-3" />,
                title: "Brand Identity Design",
                desc: "Creating logos, color palettes, and visual guidelines that define your brand’s unique personality.",
              },
              {
                icon: <Image className="w-10 h-10 text-pink-600 mb-3" />,
                title: "Social Media Creatives",
                desc: "Eye-catching posts, ads, and story templates tailored for engagement and consistency across platforms.",
              },
              {
                icon: <Layers className="w-10 h-10 text-pink-600 mb-3" />,
                title: "Marketing Collateral",
                desc: "Brochures, posters, flyers, and digital banners that communicate your brand message effectively.",
              },
              {
                icon: <Monitor className="w-10 h-10 text-pink-600 mb-3" />,
                title: "Website & App Graphics",
                desc: "Custom illustrations, icons, and UI assets optimized for a polished and cohesive digital experience.",
              },
              {
                icon: <PenTool className="w-10 h-10 text-pink-600 mb-3" />,
                title: "Print Design",
                desc: "High-quality print-ready layouts for business cards, packaging, and large-format prints.",
              },
              {
                icon: <Sparkles className="w-10 h-10 text-pink-600 mb-3" />,
                title: "Motion & Visual Effects",
                desc: "Animated graphics and motion visuals that bring static designs to life with modern flair.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                {item.icon}
                <h4 className="text-xl font-semibold mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Why Choose Us Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-r from-pink-600 to-rose-500 text-white p-10 rounded-3xl text-center shadow-xl"
        >
          <h3 className="text-3xl font-semibold mb-3">Why Choose Us?</h3>
          <p className="max-w-3xl mx-auto text-lg">
            Our designs don’t just look beautiful — they work beautifully. We combine creativity with strategy
            to build designs that connect, inspire, and convert. Every visual element we create is crafted with
            purpose and precision.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default GraphicDesign;
