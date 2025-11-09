import React, { useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Home from "../sections/Home.jsx";
import bgVideo from "../assets/video.mp4";
import img1 from "../assets/hero/Trust.jpeg";
import img2 from "../assets/hero/AI.jpeg";

gsap.registerPlugin(ScrollTrigger);

export default function HeroScrollZigzag() {
  const containerRef = useRef(null);
  const messagesRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const sections = messagesRef.current;
      const total = sections.length;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${total * 120}%`,
          scrub: true,
          pin: containerRef.current,
          anticipatePin: 1,
        },
      });

      gsap.set(sections[0], { opacity: 1, y: 0 });

      sections.forEach((msg, i) => {
        if (i === 0) return;
        gsap.set(msg, { opacity: 0, y: 80 });

        tl.to(sections[i - 1], {
          opacity: 0,
          y: -60,
          duration: 0.6,
          ease: "power2.inOut",
        }).to(
          msg,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
          },
          "<"
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const updates = [
    { text: "🚀 Trusted by global brands for innovative IT engineering", img: img1 },
    { text: "🤖 AI model trained — ready for deployment", img: img2 },
    { text: "⚙️ New sprint initiated → feature scaling", img: "/images/feature-scaling.jpg" },
    { text: "🔐 Security audit passed successfully", img: "/images/security-audit.jpg" },
    { text: "⚡ Smart caching enabled → latency ↓ 42%", img: "/images/caching.jpg" },
    { text: "🟢 Production update live → v3.2.0", img: "/images/production-update.jpg" },
  ];

  return (
    <>
      <div ref={containerRef} className="relative">
        <section className="relative min-h-screen w-full flex flex-col md:flex-row items-center justify-center md:justify-between text-white px-6 sm:px-10 md:px-12 lg:px-20 overflow-hidden">
          {/* 🎥 Background Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={bgVideo} type="video/mp4" />
          </video>

          {/* 🌑 Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/90 to-black/90"></div>

          {/* ✨ Subtle Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_90%,rgba(255,255,255,0.05),transparent_80%)]"></div>

          {/* Left Content */}
          <div className="relative z-20 text-center md:text-left flex flex-col justify-center md:w-[45%] w-full mb-10 md:mb-0 mt-16 md:mt-0">
            <motion.h1
              className="font-extrabold leading-tight text-[7vw] sm:text-[5vw] md:text-[3.6vw] lg:text-[3vw] mb-4"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              Empowering Digital Growth <br />
              <span className="text-gray-300">with Scalable IT Solutions</span>
            </motion.h1>

            <motion.p
              className="text-gray-300 text-sm sm:text-base md:text-lg mb-6 md:mb-10 max-w-lg leading-relaxed mx-auto md:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              From custom software to enterprise automation, we help businesses
              accelerate innovation through AI-driven technology, seamless
              integrations, and next-gen digital experiences designed to grow
              visibility and impact.
            </motion.p>

            <div className="flex justify-center md:justify-start">
              <button className="px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-white text-black font-semibold hover:scale-105 transition-all shadow-lg text-sm sm:text-base">
                Discover Our Approach
              </button>
            </div>
          </div>

          {/* Right Content — Animated messages */}
          <div className="relative w-full md:w-[50%] flex items-center justify-center z-10">
            <div className="relative w-[85vw] sm:w-[400px] md:w-[420px] h-[180px] sm:h-[200px] flex items-center justify-center">
              {updates.map(({ text, img }, i) => (
                <div
                  key={i}
                  ref={(el) => (messagesRef.current[i] = el)}
                  className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl text-white text-center px-4 sm:px-6 py-4 sm:py-6 border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.08)] bg-cover bg-center bg-no-repeat overflow-hidden"
                  style={{
                    backgroundImage: `url(${img})`,
                  }}
                >
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] rounded-2xl"></div>

                  {/* Content */}
                  <div className="relative z-10 flex flex-col items-center justify-center">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 mb-2 sm:mb-3 rounded-full bg-gradient-to-br from-gray-600 to-gray-300 flex items-center justify-center font-bold text-black shadow-md">
                      M
                    </div>
                    <p className="text-sm sm:text-base md:text-lg leading-snug drop-shadow-[0_0_6px_rgba(255,255,255,0.3)] max-w-[90%]">
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Home />
    </>
  );
}
