import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  async redirects() {
    // Retire the previous geopolitical demo and simulated authentication while
    // preserving their source for a separate product review.
    return [
      { source: "/technology", destination: "/company", permanent: true },
      {
        source: "/app/:path*",
        destination: "/dashboard/home",
        permanent: false,
      },
    ];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
