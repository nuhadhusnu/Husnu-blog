/** @type {import('next').NextConfig} */
module.exports = {
  eslint: { ignoreDuringBuilds: true },
  async rewrites() {
    // The blog app lives in public/blog.html and is served at the home address.
    return { beforeFiles: [{ source: '/', destination: '/blog.html' }] };
  },
};
