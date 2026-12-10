"use client";
import Footer from '@/app/components/Footer'
import Header from '@/app/Header'
import PageBanner from '@/app/components/PageBanner'
import React from 'react'
import CaseStudies from './CaseStudies'

function ViewPortfolio() {
  return (
    <div className="min-h-screen" style={{ background: "#f5f9fd" }}>
      <Header />
      <PageBanner
        title="Case Study"
        highlight="& Project Portfolio"
        subtitle="Selected projects, the problems they address, and what we built."
        breadcrumb={[
          { label: "Resources", href: "/portfolio" },
          { label: "Portfolio", href: "/portfolio" },
          { label: "Case Study" },
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <CaseStudies />
      </div>
      <Footer />
    </div>
  )
}

export default ViewPortfolio;
