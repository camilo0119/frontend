
/** @type {import('next').NextConfig} */
const nextConfig = { 
  reactStrictMode: true, 
  images: { domains: ["picsum.photos"] },
  output: 'standalone',
  
  // Hot reload optimizations
  webpack: (config, { dev, isServer }) => {
    if (dev && !isServer) {
      // Enable fast refresh
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
        ignored: /node_modules/,
      }
    }
    return config
  },
  
  // Development optimizations
  experimental: {
    // Enable faster builds in development
    turbo: {
      rules: {
        '*.svg': {
          loaders: ['@svgr/webpack'],
          as: '*.js',
        },
      },
    },
  },
  
  // Enable source maps in development
  productionBrowserSourceMaps: false,
  
  // Suppress hydration warnings for browser extensions
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2,
  },
};
export default nextConfig;
