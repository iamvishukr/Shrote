"use client";
import Header from "../Header";
import React from "react";
import PortalDevelopmentHero from "./PortalDevelopmentHero";
import ServiceDetails from "../components/ServiceDetails";
import Collaboration from "../components/Collaboration";
import Footer from "../components/Footer";

function PortalDevelopmentPage() {
  return (
    <div className="min-h-screen" style={{ background: "#f5f9fd" }}>
      <Header />
      <PortalDevelopmentHero />
      <ServiceDetails service="portal" />
      <Collaboration />
      <Footer />
    </div>
  );
}

export default PortalDevelopmentPage;