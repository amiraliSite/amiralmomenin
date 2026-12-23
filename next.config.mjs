/** @type {import('next').NextConfig} */
const repo = 'amiralmomenin';
const isDev = process.env.NODE_ENV === 'development';

const nextConfig = {
  output: 'export',
  basePath: isDev ? '' : `/${repo}`,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
