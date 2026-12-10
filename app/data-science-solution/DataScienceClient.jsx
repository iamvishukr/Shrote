"use client";
import Header from "../Header";
import React from "react";
import DataScienceSolutionHero from "./DataScienceSolutionHero";
import ServiceDetails from "../components/ServiceDetails";
import Collaboration from "../components/Collaboration";
import Footer from "../components/Footer";
import AnimatedBackground from "../components/AnimatedBackground";

function DataSciencePage() {
  return (
    <div className="min-h-screen relative" style={{ background: "#f5f9fd" }}>
      <AnimatedBackground variant="neural" />
      <div className="relative z-10">
        <Header />
        <DataScienceSolutionHero />
        <ServiceDetails service="data" />
        <Collaboration />
        <Footer />
      </div>
    </div>
  );
}

export default DataSciencePage;