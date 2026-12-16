import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'tzk25wbsa3.ufs.sh', // 👈 الهوست الموجود بالخطأ نفسه
      },
      {
        protocol: 'https',
        hostname: '*.ufs.sh', // 💡 يفضل إضافة هذا أيضاً للسماح لأي sub-domain مستقبلي من UploadThing
      },
    ],
  },
};

export default nextConfig;

