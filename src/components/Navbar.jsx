// src/components/Navbar.jsx
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  Globe,
  Smartphone,
  Workflow,
  Code2,
  Rocket,
  ShoppingCart,
  Briefcase,
  Palette,
  Gamepad2,
  ShieldCheck,
  RefreshCw,
  Zap,
  PenTool,
  Megaphone,
  Cpu,
  Server,
  Wifi,
} from "lucide-react";

import logo from "../assets/marq.png";
import logoWhite from "../assets/logomain.png";

const links = [
  { href: "/who-we-are", label: "Who we are" },
  { href: "/what-we-do", label: "What we do" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/careers", label: "Careers" },
  { href: "/discover-me", label: "Discover more" },
];

const serviceCategories = [
  {
    category: "Development",
    items: [
      { title: "Website Development", path: "/services/website-development", icon: Globe },
      { title: "Application Development", path: "/services/application-development", icon: Smartphone },
      { title: "CRM, ERP & Workflow", path: "/services/crm-erp-workflow", icon: Workflow },
      { title: "Custom Software", path: "/services/custom-software", icon: Code2 },
      { title: "Startup MVP", path: "/services/startup-mvp", icon: Rocket },
    ],
  },
  {
    category: "Business & Design",
    items: [
      { title: "E-Commerce", path: "/services/ecommerce", icon: ShoppingCart },
      { title: "Business Development", path: "/services/business-development", icon: Briefcase },
      { title: "UI/UX Design", path: "/services/ui-ux-design", icon: Palette },
      { title: "Branding & Identity", path: "/services/branding", icon: PenTool },
    ],
  },
  {
    category: "Tech & Marketing",
    items: [
      { title: "Game Development", path: "/services/game-development", icon: Gamepad2 },
      { title: "Cyber Security", path: "/services/cyber-security", icon: ShieldCheck },
      { title: "Digital Transformation", path: "/services/digital-transformation", icon: RefreshCw },
      { title: "Crypto & Web3", path: "/services/web3", icon: Zap },
      { title: "Digital Marketing", path: "/services/digital-marketing", icon: Megaphone },
    ],
  },
  {
    category: "IT Hardware Solution and Services",
    items: [
      { title: "Compute & Peripherals", path: "/services/compute-peripherals", icon: Cpu },
      { title: "Networking & Security", path: "/services/networking-security", icon: Server },
    ],
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [showServices, setShowServices] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const blackTextPages = ["/who-we-are", "/services", "/careers", "/enquire"];
  const whiteLogoPages = ["/", "/products", "/what-we-do", "/discover-me"];

  const isBlackTextPage = blackTextPages.includes(location.pathname);
  const useWhiteLogo = whiteLogoPages.includes(location.pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll to top when location changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4 }}
        className={`transition-all duration-500 ${
          scrolled
            ? "bg-white/10 backdrop-blur-lg border-b border-white/20 shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link
              to="/"
              onClick={() => {
                setOpen(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-2"
            >
              <img
                src={useWhiteLogo ? logoWhite : logo}
                alt="Logo"
                className="h-10 w-auto transition-transform duration-300 hover:scale-105"
              />
              <span
                className={`text-2xl font-semibold ${
                  isBlackTextPage ? "text-black" : "text-white"
                }`}
              >
                MarqWon
              </span>
            </Link>

            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-6">
              {links.map((l) => {
                const isServices = l.label === "Services";
                const isActive = location.pathname === l.href;
                return (
                  <li
                    key={l.href}
                    className="relative"
                    onMouseEnter={() => isServices && setShowServices(true)}
                    onMouseLeave={() => isServices && setShowServices(false)}
                  >
                    <Link
                      to={l.href}
                      onClick={() => {
                        setOpen(false);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className={`text-sm px-3 py-2 rounded-md font-medium transition-all ${
                        l.label === "Discover more"
                          ? "text-white bg-gradient-to-r from-blue-500 to-indigo-500 shadow-md hover:scale-105"
                          : isBlackTextPage
                          ? "text-black hover:bg-gray-100"
                          : "text-white hover:bg-white/10"
                      } ${isActive ? "font-semibold underline underline-offset-4" : ""}`}
                    >
                      {l.label}
                    </Link>

                    {/* Dropdown for Services */}
                    {isServices && showServices && (
                      <div
                        className="absolute top-full left-[-250px] mt-2 w-[700px] bg-white/90 backdrop-blur-lg border border-gray-200 rounded-2xl shadow-xl grid grid-cols-3 gap-6 p-6"
                        onMouseEnter={() => setShowServices(true)}
                        onMouseLeave={() => setShowServices(false)}
                      >
                        {serviceCategories.map((cat) => (
                          <div key={cat.category}>
                            <h4 className="text-xs font-semibold uppercase mb-3 text-gray-500">
                              {cat.category}
                            </h4>
                            <ul className="space-y-2">
                              {cat.items.map(({ title, path, icon: Icon }) => (
                                <li key={path}>
                                  <Link
                                    to={path}
                                    onClick={() => {
                                      window.scrollTo({ top: 0, behavior: "smooth" });
                                      setShowServices(false);
                                    }}
                                    className="flex items-center gap-3 text-sm text-gray-700 hover:text-blue-600 transition"
                                  >
                                    <Icon className="w-4 h-4" />
                                    {title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Mobile Toggle */}
            <button
              onClick={() => setOpen(!open)}
              className={`lg:hidden text-2xl rounded-md p-2 ${
                isBlackTextPage ? "text-black" : "text-white"
              }`}
            >
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className={`lg:hidden flex flex-col space-y-1 px-4 pb-4 ${
                isBlackTextPage ? "bg-white text-black" : "bg-gray-900/95 text-white"
              }`}
            >
              {links.map((l) => {
                const isServices = l.label === "Services";
                return (
                  <div key={l.href}>
                    <button
                      onClick={() =>
                        isServices ? setShowServices(!showServices) : setOpen(false)
                      }
                      className="w-full text-left px-4 py-3 text-base font-medium flex justify-between items-center hover:opacity-80"
                    >
                      {l.label}
                      {isServices && <span>{showServices ? "▲" : "▼"}</span>}
                    </button>

                    {/* Mobile Services Submenu */}
                    {isServices && showServices && (
                      <div className="pl-6 pb-3">
                        {serviceCategories.map((cat) => (
                          <div key={cat.category} className="mb-3">
                            <h4 className="text-xs font-semibold uppercase text-gray-400 mb-2">
                              {cat.category}
                            </h4>
                            <ul className="space-y-1">
                              {cat.items.map(({ title, path, icon: Icon }) => (
                                <li key={path}>
                                  <Link
                                    to={path}
                                    onClick={() => {
                                      setOpen(false);
                                      window.scrollTo({ top: 0, behavior: "smooth" });
                                    }}
                                    className="flex items-center gap-3 py-1 text-sm hover:text-blue-400 transition"
                                  >
                                    <Icon className="w-4 h-4" />
                                    {title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
