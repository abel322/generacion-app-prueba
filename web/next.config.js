/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  // Suprimir warnings de hidratación para extensiones del navegador
  reactStrictMode: true,
  swcMinify: true,
}

module.exports = nextConfig