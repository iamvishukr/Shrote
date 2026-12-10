"use client";
import Header from "../Header";
import React from "react";
import BulkSmsHero from "./BulkSmsHero";
import ServiceDetails from "../components/ServiceDetails";
import Collaboration from "../components/Collaboration";
import Footer from "../components/Footer";

function BulkSmsPage() {
  return (
    <div className="min-h-screen" style={{ background: "#f5f9fd" }}>
      <Header />
      <BulkSmsHero />
      <ServiceDetails service="sms" />
      <Collaboration />
      <Footer />
    </div>
  );
}

export default BulkSmsPage;