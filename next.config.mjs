/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // Type errors fail the build. `npx tsc --noEmit` is kept green in CI.
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
  },
  devIndicators: false,
  output: 'export',
  trailingSlash: true,
  basePath: process.env.NODE_ENV === 'production' ? '/hacking-dorks' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/hacking-dorks/' : '',
}

export default nextConfig
