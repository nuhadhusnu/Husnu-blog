/** @type {import('next').NextConfig} */
module.exports = {
  async rewrites() {
    // The blog app lives in public/blog.html and is served at the home address.
    return { beforeFiles: [{ source: '/', destination: '/blog.html' }] };
  },
};
