/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable caching for instant hot reload during development
  experimental: {
    serverComponentsExternalPackages: ['mongoose', 'bcryptjs'],
  },
  // Disable build cache
  generateBuildId: async () => {
    return `build-${Date.now()}`;
  },
};

export default nextConfig;
