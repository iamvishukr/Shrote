"use client";
import Header from "../Header";
import WebDevelopmentHero from "./WebDevelopmentHero";
import ServiceDetails from "../components/ServiceDetails";
import Collaboration from "../components/Collaboration";
import Footer from "@/app/components/Footer";
import AnimatedBackground from "../components/AnimatedBackground";

function WebDevelopmentPage() {
  return (
    <div className="min-h-screen relative" style={{ background: "#f5f9fd" }}>
      <AnimatedBackground variant="circuit" />
      <div className="relative z-10">
        <Header />
        <WebDevelopmentHero />
        <ServiceDetails service="web" />
        <Collaboration />
        <Footer />
      </div>
    </div>
  );
}

export default WebDevelopmentPage;
