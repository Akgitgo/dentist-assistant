/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["lh3.googleusercontent.com", "firebasestorage.googleapis.com"],
  },
  env: {
    NEXT_PUBLIC_APP_NAME: "DentAssist Pro",
  },
};

module.exports = nextConfig;
