/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 確保圖片優化正常工作
  images: {
    domains: ['www.asiainfo-sec.com'],
    unoptimized: false,
    // Vercel 圖片優化配置
    formats: ['image/avif', 'image/webp'],
  },
  // 確保靜態資源正確處理
  trailingSlash: false,
  // 輸出配置（Vercel 自動處理，但明確指定有助於調試）
  output: 'standalone',
};

export default nextConfig;



