import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/journal/:path*',
        destination: '/blog/:path*',
        permanent: true
      }
    ];
  }
};

export default nextConfig;
