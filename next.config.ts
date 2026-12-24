import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: true,
  images: { formats: ['image/avif', 'image/webp'] },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/feeds/:path*',
        headers: [
          { key: 'Content-Type', value: 'text/tab-separated-values; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=300' },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/',
        has: [
          {
            type: 'host',
            value: 'lp.minhabateria.com.br',
          },
        ],
        destination: '/lp/',
      },
      {
        source: '/',
        has: [
          {
            type: 'host',
            value: 'lp.minhabateriasalvador.com.br',
          },
        ],
        destination: '/lp/',
      },
      {
        source: '/bateria-nautica',
        has: [
          {
            type: 'host',
            value: 'lp.minhabateriasalvador.com.br',
          },
        ],
        destination: '/lp/bateria-nautica/',
      },
      {
        source: '/bateria-nautica/',
        has: [
          {
            type: 'host',
            value: 'lp.minhabateriasalvador.com.br',
          },
        ],
        destination: '/lp/bateria-nautica/',
      },
    ];
  },
};

export default nextConfig;
