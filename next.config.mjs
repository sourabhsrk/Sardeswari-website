/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Serve AVIF where supported, then WebP, instead of the original JPEG/PNG.
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
