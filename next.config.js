/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  typescript: {
    // It's generally recommended to resolve TypeScript errors before a production build.
    // ignoreBuildErrors: true,
  },
  eslint: {
    // It's generally recommended to resolve ESLint issues before a production build.
    // ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      }
    ],
  },
};

export default nextConfig;
