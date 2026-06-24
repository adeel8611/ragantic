/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export for shared hosting (Hostinger hPanel). Produces an `out/`
  // folder of plain HTML/JS to upload to public_html.
  output: "export",
  // trailingSlash makes export emit /privacy/index.html (not /privacy.html),
  // which Apache/shared hosting serves correctly without extra rewrites.
  trailingSlash: true,
};

export default nextConfig;
