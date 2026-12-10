"use client";
import Header from "../Header";
import React from "react";
import SoftwareDevelopmentHero from "./SoftwareDevelopmentHero";
import ServiceDetails from "../components/ServiceDetails";
import Collaboration from "../components/Collaboration";
import Footer from "../components/Footer";

function SoftwareDevelopmentPage() {
  return (
    <div className="min-h-screen" style={{ background: "#f5f9fd" }}>
      <Header />
      <SoftwareDevelopmentHero />
      <ServiceDetails service="software" />
      <Collaboration />
      <Footer />
    </div>
  );
}

export default SoftwareDevelopmentPage;