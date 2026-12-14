/** @type {import('next').NextConfig} */
module.exports = {
  // The home page (app/route.js) reads public/blog.html, so ship that file with the server code.
  outputFileTracingIncludes: {
    '/': ['./public/blog.html'],
  },
};
