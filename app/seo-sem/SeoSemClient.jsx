"use client";
import Header from "../Header";
import React from "react";
import SeoSemHero from "./SeoSemHero";
import ServiceDetails from "../components/ServiceDetails";
import Collaboration from "../components/Collaboration";
import Footer from "../components/Footer";

function SeoSemPage() {
  return (
    <div className="min-h-screen" style={{ background: "#f5f9fd" }}>
      <Header />
      <SeoSemHero />
      <ServiceDetails service="seo" />
      <Collaboration />
      <Footer />
    </div>
  );
}

export default SeoSemPage;