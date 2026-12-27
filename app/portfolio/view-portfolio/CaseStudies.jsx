"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function CaseStudies() {
  const studies = [
    {
      id: 110,
      title: "HITM Academic & Student ERP: Digitizing Higher Education",
      challenge: "Give applicants, students and staff one place to manage admissions, fees and academic information.",
      delivery: "An academic portal with online admissions, fee collection, course and syllabus access, and examination results.",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop",
      category: "EdTech & Web Portal",
      url: "/web-development",
      linkLabel: "Explore web development",
    },
    {
      id: 111,
      title: "Shrote Enterprise HRMS & Smart Attendance Suite",
      challenge: "Bring employee records, attendance, leave and payroll into a single system.",
      delivery: "An HRMS with employee self-service, location-based attendance, leave approvals and payroll workflows.",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop",
      category: "Enterprise Software & HRMS",
      url: "/products/hrms-suite",
      linkLabel: "Explore the HRMS suite",
    },
    {
      id: 130,
      title: "GoogleCloudPlatform Testgrid: YAML v3 Migration",
      challenge: "Update Testgrid's configuration merger to a maintained YAML implementation without losing strict field validation or Bazel build support.",
      delivery: "An open-source contribution that migrates the config merger to YAML v3, preserves unknown-field checks with KnownFields, and updates Go module and Bazel metadata. Pull request is currently under review.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
      category: "Open Source Contribution",
      url: "https://github.com/GoogleCloudPlatform/testgrid/pull/1369",
      linkLabel: "View the Testgrid pull request",
    },
    {
      id: 1,
      title: "NES Electrical Supplies: High-Velocity E-Commerce Engine",
      challenge: "Make industrial electrical products easier to browse and order online.",
      delivery: "A storefront with a product catalog, inventory synchronisation, checkout and billing workflows.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop",
      category: "E-Commerce Architecture",
      url: "https://www.neselectricalsupplies.com/",
      linkLabel: "Visit NES Electrical Supplies",
    },
    {
      id: 2,
      title: "Luxify Digital: Scaling Organic Search & Lead Inflow",
      challenge: "Help prospective clients find the agency’s services through search and navigate to the relevant pages.",
      delivery: "A digital agency website with structured service content, technical SEO and analytics support.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
      category: "SEO & Digital Strategy",
      url: "https://luxifydigital.com/",
      linkLabel: "Visit Luxify Digital",
    },
  ];

  return (
    <section className="py-12">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0d2a4a] tracking-tight">
          Featured <span style={{
            background: "linear-gradient(90deg, #00A88F, #00d4b4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>Case Studies</span>
        </h2>
        <p className="text-[#5a7a9a] text-[15px] mt-2">
          Discover how Shrote Technologies solves complex challenges for industry leaders.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {studies.map((study) => (
          <div
            key={study.id}
            id={`project-${study.id}`}
            className="bg-white rounded-3xl overflow-hidden border border-[#e8f0f7] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
          >
            <div className="relative w-full h-64 overflow-hidden">
              <img
                src={study.image}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[11.5px] font-bold text-[#00A88F] border border-white/60">
                {study.category}
              </div>
            </div>

            <div className="p-7 flex flex-col flex-1 justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#0d2a4a] mb-3 group-hover:text-[#00A88F] transition-colors leading-snug">
                  {study.title}
                </h3>
                <dl className="mb-6 space-y-3 text-sm leading-relaxed text-[#405e7a]">
                  <div>
                    <dt className="font-bold text-[#0d2a4a]">Challenge</dt>
                    <dd>{study.challenge}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#0d2a4a]">What we built</dt>
                    <dd>{study.delivery}</dd>
                  </div>
                </dl>
              </div>

              <div className="pt-4 border-t border-[#f0f5fa] flex items-center justify-between">
                <Link
                  href={study.url}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#00A88F] hover:underline"
                >
                  <span>{study.linkLabel}</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
