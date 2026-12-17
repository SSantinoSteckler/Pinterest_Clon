/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/pinterest-clon-api/:path*',
        destination: '/api/pinterest-clon-api/:path*',
      },
    ];
  },
  images: {
    remotePatterns: [{ protocol: 'https', hostname: '*.supabase.co' }],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
