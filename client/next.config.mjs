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
    domains: ['res.cloudinary.com'],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
