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
      // Roving Ward (formerly DeerAI) lives at the canonical /roving-ward hub
      {
        source: '/portfolio/deeraitrackingresponse',
        destination: '/roving-ward',
        permanent: true,
      },
      {
        source: '/deer-ai',
        destination: '/roving-ward',
        permanent: true,
      },
      {
        source: '/deer-ai.md',
        destination: '/roving-ward.md',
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
      { source: '/roving-ward.md', destination: '/api/md/roving-ward' },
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
