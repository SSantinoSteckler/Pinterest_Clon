/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    const apiOrigin = process.env.API_ORIGIN || 'http://localhost:1234';
    return [
      {
        source: '/pinterest-clon-api/:path*',
        destination: `${apiOrigin}/pinterest-clon-api/:path*`,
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
