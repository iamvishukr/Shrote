import { products } from "@/lib/data";
import { notFound } from "next/navigation";
import ProductPageClient from "./ProductPageClient";

export const dynamicParams = false;

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();
  const canonical = `https://www.shrote.com/products/${product.slug}`;
  return {
    title: `${product.name} — ${product.tagline} | Shrote Technologies`,
    description: product.description,
    keywords: product.keywords,
    alternates: { canonical },
    openGraph: {
      title: `${product.name} — ${product.tagline} | Shrote Technologies`,
      description: product.description,
      url: canonical,
      siteName: "Shrote Technologies",
      type: "website",
    },
  };
}

export default function ProductPage({ params }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();
  return <ProductPageClient product={product} />;
}
