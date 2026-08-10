/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: false,
  // The bench transpiles (like the Vite apps via esbuild); skip type-check/lint on build.
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
};
