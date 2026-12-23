import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",

  // آدرس Repository در GitHub Pages
  basePath: isProduction ? "/roastcraft" : "",

  // ساخت مسیرهایی مثل /beans/index.html
  trailingSlash: true,

  // غیرفعال کردن بهینه‌سازی تصویری سمت سرور
  images: {
    unoptimized: true,
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
