/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';
const nextConfig = {
  output: 'export',
  turbopack: {
    // Explicitly set root to this project's directory to avoid
    // Turbopack picking up the parent workspace lockfile
    root: import.meta.dirname,
  },
};

export default nextConfig;
