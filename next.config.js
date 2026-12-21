/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [],
    unoptimized: false,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async redirects() {
    return [
      // Preserve 2020 maker post permalinks
      {
        source: '/blog/amaryllis',
        destination: '/portfolio/amaryllis',
        permanent: true,
      },
      {
        source: '/blog/skytimelapse',
        destination: '/portfolio/skytimelapse',
        permanent: true,
      },
      // Mawkin (formerly DeerAI) lives at the canonical /mawkin hub
      {
        source: '/portfolio/deeraitrackingresponse',
        destination: '/mawkin',
        permanent: true,
      },
      {
        source: '/deer-ai',
        destination: '/mawkin',
        permanent: true,
      },
      {
        source: '/deer-ai.md',
        destination: '/mawkin.md',
        permanent: true,
      },
      // The hub was briefly published as /roving-ward (Dec 2026)
      {
        source: '/roving-ward',
        destination: '/mawkin',
        permanent: true,
      },
      {
        source: '/roving-ward.md',
        destination: '/mawkin.md',
        permanent: true,
      },
      // Canonical aliases from early route names to /county and /posts
      {
        source: '/civic',
        destination: '/county',
        permanent: true,
      },
      {
        source: '/notes',
        destination: '/posts',
        permanent: true,
      },
      {
        source: '/notes/:slug',
        destination: '/posts/:slug',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      { source: '/index.md', destination: '/api/md/index' },
      { source: '/mawkin.md', destination: '/api/md/mawkin' },
      { source: '/county.md', destination: '/api/md/county' },
      { source: '/civic.md', destination: '/api/md/county' },
      { source: '/stl-ai.md', destination: '/api/md/stl-ai' },
      { source: '/about.md', destination: '/api/md/about' },
      { source: '/posts/:slug.md', destination: '/api/md/posts/:slug' },
      { source: '/notes/:slug.md', destination: '/api/md/posts/:slug' },
      { source: '/blog/:slug.md', destination: '/api/md/blog/:slug' },
      { source: '/portfolio/:slug.md', destination: '/api/md/portfolio/:slug' },
    ];
  },
};

module.exports = nextConfig;
