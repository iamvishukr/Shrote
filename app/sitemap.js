import { products, services } from "@/lib/data";

const publicPaths = [
  "/", "/about", "/services", "/contact", "/portfolio", "/testimonials",
  "/join-our-team", "/current-opening", "/internship", "/industries",
  "/web-development", "/software-development", "/application-development",
  "/ecommerce-solution", "/data-science-solution", "/seo-sem", "/web-design",
  "/bulk-sms", "/portal-development", "/products", "/portfolio/view-portfolio",
  "/privacy-policy", "/terms-of-service", "/sitemap",
];

export default function sitemap() {
  return [
    ...publicPaths,
    ...products.map(({ slug }) => `/products/${slug}`),
    ...services.map(({ slug }) => `/services/${slug}`),
  ].map((path) => ({ url: `https://www.shrote.com${path}` }));
}
