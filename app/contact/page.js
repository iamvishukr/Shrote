import { products } from "@/lib/data";
import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact Us | Schedule Free Consultation | Shrote Technologies Bangalore",
  description: "Get in touch with Shrote Technologies for enterprise software development, AI chatbot integration, mobile apps, and digital transformation. Phone: +91-7667983607 | Email: info@shrote.com | Bangalore HQ.",
  keywords: "contact Shrote Technologies, hire software developers Bangalore, contact enterprise software company, software development consultation, Bangalore IT company contact",
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  alternates: {
    canonical: "https://www.shrote.com/contact",
  },
  authors: [{ name: "Shrote Technologies", url: "https://www.shrote.com" }],
  creator: "Shrote Technologies",
  publisher: "Shrote Technologies",
  formatDetection: { telephone: true, email: true, address: true },
  category: "Technology",
  openGraph: {
    title: "Contact Us | Schedule Free Consultation | Shrote Technologies",
    description: "Connect with our software architects and AI specialists. Direct phone: +91-7667983607. 25th Main Rd, Jayanagar 9th Block, Bangalore.",
    url: "https://www.shrote.com/contact",
    siteName: "Shrote Technologies",
    type: "website",
    images: [
      {
        url: "https://www.shrote.com/images.png",
        width: 1200,
        height: 630,
        alt: "Contact Shrote Technologies",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Shrote Technologies",
    description: "Get in touch with our enterprise tech consultants and software architects.",
    site: "@Shrote_services",
    creator: "@Shrote",
    images: ["https://www.shrote.com/images.png"],
  },
  other: {
    "geo.region": "IN-KA",
    "geo.placename": "Bangalore",
    "geo.position": "12.9186122,77.5913122",
    "ICBM": "12.9186122, 77.5913122",
  },
};

export default function ContactPage({ searchParams }) {
  const product = products.find(({ slug }) => slug === searchParams?.product);
  return <ContactClient key={product?.slug} demoProduct={product?.name} />;
}
