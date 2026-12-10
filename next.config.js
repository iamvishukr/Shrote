/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    unoptimized: true,
  },
  productionBrowserSourceMaps: false,
  compress: true,
  reactStrictMode: true,

  redirects: async () => [
    ["hrms-software", "hrms-suite"],
    ["erp-software", "erp-suite"],
    ["inventory-system", "inventory-management"],
    ["restaurant-pos", "restaurant-management"],
    ["cab-booking-app", "auto-booking-app"],
  ].map(([oldSlug, slug]) => ({
    source: `/products/${oldSlug}`,
    destination: `/products/${slug}`,
    permanent: true,
  })),

  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'X-XSS-Protection', value: '1; mode=block' },
      ],
    },
  ],

};

module.exports = nextConfig;
