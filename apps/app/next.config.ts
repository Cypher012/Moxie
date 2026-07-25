import type { NextConfig } from "next"
import path from "path"

const nextConfig: NextConfig = {
  turbopack: {
    // Point root to your monorepo root (two levels up from apps/app)
    root: path.join(__dirname, "../../"),
  },
}

export default nextConfig
