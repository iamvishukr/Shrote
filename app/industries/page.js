import IndustriesClient from "./IndustriesClient";

export const metadata = {
  title: "Industry Solutions — Healthcare, Fintech, Retail, Education, Manufacturing | Shrote Technologies",
  description:
    "Explore software solutions from Shrote Technologies for healthcare, financial services, e-commerce, education, manufacturing and real estate.",
  alternates: { canonical: "https://www.shrote.com/industries" },
  keywords:
    "Healthcare IT solutions, fintech software, e-commerce development, EdTech ERP, manufacturing software India, real estate management software, Shrote Technologies industries",
  openGraph: {
    title: "Industry-Specific Enterprise Solutions | Shrote Technologies",
    description:
      "Digital transformation solutions tailored for Healthcare, Fintech, Retail, Education, Manufacturing & more.",
    url: "https://www.shrote.com/industries",
    siteName: "Shrote Technologies",
    type: "website",
  },
};

export default function IndustriesPage() {
  return <IndustriesClient />;
}
