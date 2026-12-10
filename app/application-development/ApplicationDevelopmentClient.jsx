"use client";
import Header from "../Header";
import React from "react";
import ApplicationDevelopmentHero from "./ApplicationDevelopmentHero";
import ServiceDetails from "../components/ServiceDetails";
import Collaboration from "../components/Collaboration";
import Footer from "../components/Footer";
import AnimatedBackground from "../components/AnimatedBackground";

function ApplicationDevelopmentPage() {
  return (
    <div className="min-h-screen relative" style={{ background: "#f5f9fd" }}>
      <AnimatedBackground variant="circuit" />
      <div className="relative z-10">
        <Header />
        <ApplicationDevelopmentHero />
        <ServiceDetails service="mobile" />
        <Collaboration />
        <Footer />
      </div>
    </div>
  );
}

export default ApplicationDevelopmentPage;