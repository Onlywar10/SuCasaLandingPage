/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable experimental features for better performance
  experimental: {
    // Enable optimized package imports for better bundle size
    optimizePackageImports: ['lucide-react', '@radix-ui/react-accordion'],
  },

  // Image optimization settings
  images: {
    // Add domains for external images if needed in the future
    domains: [],
    // Enable image optimization
    unoptimized: false,
  },

  // Security headers for better protection
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ]
  },

  // Redirects for SEO (if needed)
  async redirects() {
    return []
  },

  // Enable static export for deployment flexibility (uncomment for static deployment)
  // output: 'export',
  // trailingSlash: true,
}

module.exports = nextConfig