"use client";

import PageBanner from "../components/PageBanner";

export default function PortfolioBanner() {
  return (
    <PageBanner
      title="Our"
      highlight="Portfolio"
      subtitle="Explore selected web applications, online stores and enterprise software projects."
      breadcrumb={[{ label: "Portfolio" }]}
    />
  );
}
