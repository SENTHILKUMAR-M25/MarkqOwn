import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import WhoWeAre from "./sections/WhoWeAre.jsx";
import WhatWeDo from "./sections/WhatWeDo.jsx";
import Services from "./sections/Services.jsx";
import Products from "./sections/Products.jsx";
import Careers from "./sections/Careers.jsx";
import DiscoverMore from "./sections/DiscoverMore.jsx";
import Enquiries from "./sections/Enquiries.jsx";
import Admin from "./sections/Admin.jsx";
import Footer from "./sections/footer.jsx";

// Services
import WebsiteDevelopment from "./components/Service/WebsiteDevelopment.jsx";
import UIUXDesign from "./components/Service/UiUxDesign.jsx";
import GraphicDesign from "./components/Service/GraphicsDesign.jsx";
import ApplicationDevelopment from "./components/Service/ApplicationDevelopment.jsx";
import CrmErpWorkflow from "./components/Service/CrmErpWorkflow.jsx";
import CustomSoftware from "./components/Service/CustomSoftware.jsx";
import StartupMvp from "./components/Service/StartupMvp.jsx";
import Ecommerce from "./components/Service/EcommerceDevelopment.jsx";
import BusinessDevelopment from "./components/Service/BusinessDevelopment.jsx";
import Branding from "./components/Service/Branding.jsx";
import GameDevelopment from "./components/Service/GameDevelopment.jsx";
import Automation from "./components/Service/Automation.jsx";
import CyberSecurity from "./components/Service/CyberSecurity.jsx";
import DigitalTransformation from "./components/Service/DigitalTransformation.jsx";
import Web3 from "./components/Service/Web3.jsx";
import DigitalMarketing from "./components/Service/DigitalMarketing.jsx";
import ComputePeripherals from "./components/Service/Compute & Peripherals.jsx";
import NetworkingSecurity from "./components/Service/Networking & Security.jsx";

export default function App() {
  const [overlap, setOverlap] = useState(false);

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white text-black dark:bg-black dark:text-white transition-colors duration-500">

        {/* Navbar */}
        <Navbar overlap={overlap} />

        {/* Main content */}
        <main className="flex-1">
          <Routes>
            {/* Home & Pages */}
            <Route path="/" element={<Hero />} />
            <Route path="/who-we-are" element={<WhoWeAre />} />
            <Route path="/what-we-do" element={<WhatWeDo />} />
            <Route path="/services" element={<Services />} />
            <Route path="/products" element={<Products />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/discover-me" element={<DiscoverMore />} />
            <Route path="/enquiries" element={<Enquiries />} />
            <Route path="/admin" element={<Admin />} />

            {/* Development Services */}
            <Route path="/services/website-development" element={<WebsiteDevelopment />} />
            <Route path="/services/application-development" element={<ApplicationDevelopment />} />
            <Route path="/services/crm-erp-workflow" element={<CrmErpWorkflow />} />
            <Route path="/services/custom-software" element={<CustomSoftware />} />
            <Route path="/services/startup-mvp" element={<StartupMvp />} />
            <Route path="/services/automation" element={<Automation />} />

            {/* Business & Design */}
            <Route path="/services/ecommerce" element={<Ecommerce />} />
            <Route path="/services/business-development" element={<BusinessDevelopment />} />
            <Route path="/services/ui-ux-design" element={<UIUXDesign />} />
            <Route path="/services/graphic-design" element={<GraphicDesign />} />
            <Route path="/services/branding" element={<Branding />} />

            {/* Tech & Marketing */}
            <Route path="/services/game-development" element={<GameDevelopment />} />
            <Route path="/services/cyber-security" element={<CyberSecurity />} />
            <Route path="/services/digital-transformation" element={<DigitalTransformation />} />
            <Route path="/services/web3" element={<Web3 />} />
            <Route path="/services/digital-marketing" element={<DigitalMarketing />} />

            {/* IT Hardware Solutions */}
            <Route path="/services/compute-peripherals" element={<ComputePeripherals />} />
            <Route path="/services/networking-security" element={<NetworkingSecurity />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}
