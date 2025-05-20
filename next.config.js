/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "dev-static.sightn.io",
      "stg-static.sightn.io",
      "static.staging.flickrz.com",
      "static.flickrz.com",
      "static.toothree.com",
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.flickrz.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "static.toothree.com",
        pathname: "/**",
      },
    ],
  },
  i18n: {
    locales: ["en"],
    defaultLocale: "en",
    localeDetection: true,
  },
  trailingSlash: true,
  webpack(config, { dev, isServer }) {
    if (dev && !isServer) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
      };
    }
    return config;
  },
};

module.exports = nextConfig;
