/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost', 'via.placeholder.com', 'oaidalleapiprodscus.blob.core.windows.net'],
  },
  experimental: {
    appDir: true,
  },
};

export default nextConfig;
