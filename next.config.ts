// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;
// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   images: {
//     remotePatterns: [
//       {
//         protocol: "https",
//         hostname: "100acress-media-bucket.s3.ap-south-1.amazonaws.com",
//       },
//       {
//         protocol: "https",
//         hostname: "d3timy2krlvdpb.cloudfront.net",
//       },
//       {
//         protocol: "https",
//         hostname: "www.100acress.com",
//       }
//     ],
//   },
// };

// export default nextConfig;
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "100acress-media-bucket.s3.ap-south-1.amazonaws.com",
      },
    ],
  },
};

export default nextConfig;
