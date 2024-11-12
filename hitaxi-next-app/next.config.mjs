/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost:3000'],
  },
  webpack: (config) => {
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack'],
    });

    return config;
  },
};

export default nextConfig;
