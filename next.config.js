/** @type {import("next").NextConfig} */
const config = {
  reactStrictMode: true,
  experimental: {
    cpus: 1,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mpfacilities.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/our-portflio",
        destination: "/portfolio",
        permanent: true,
      },
      {
        source: "/air-conditioner-services",
        destination: "/services/air-conditioner-services",
        permanent: true,
      },
      {
        source: "/generator-services",
        destination: "/services/generator-services",
        permanent: true,
      },
      {
        source: "/mp-x-motor-services",
        destination: "/services/mp-x-motor-services",
        permanent: true,
      },
    ];
  },
};

module.exports = config;

