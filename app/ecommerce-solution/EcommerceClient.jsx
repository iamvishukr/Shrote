"use client";
import Header from "../Header";
import React from "react";
import EcommerceSolutionHero from "./EcommerceSolutionHero";
import ServiceDetails from "../components/ServiceDetails";
import Collaboration from "../components/Collaboration";
import Footer from "../components/Footer";

function EcommercePage() {
  return (
    <div className="min-h-screen" style={{ background: "#f5f9fd" }}>
      <Header />
      <EcommerceSolutionHero />
      <ServiceDetails service="ecommerce" />
      <Collaboration />
      <Footer />
    </div>
  );
}

export default EcommercePage;