/** @type {import('next').NextConfig} */

// На GitHub Pages проектный сайт открывается по адресу
// https://<user>.github.io/<repo>/ — поэтому нужен basePath.
// В CI значение подставляется автоматически через переменную BASE_PATH.
const basePath = process.env.BASE_PATH || "";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
