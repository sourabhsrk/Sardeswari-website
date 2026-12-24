/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Serve AVIF where supported, then WebP, instead of the original JPEG/PNG.
    formats: ['image/avif', 'image/webp'],
    // Every quality value used by <Image> must be listed (required from Next.js 16).
    qualities: [55, 60, 75],
  },
};

export default nextConfig;
