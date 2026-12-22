/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // The coaching page became the front page.
    return [{ source: "/coaching", destination: "/", permanent: true }];
  },
};

export default nextConfig;
