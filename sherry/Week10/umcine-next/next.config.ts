import path from "node:path";
import type { NextConfig } from "next";
const config: NextConfig = { turbopack: { root: path.resolve(".") }, images: { remotePatterns: [{ protocol: "https", hostname: "image.tmdb.org", pathname: "/t/p/**" }] } };
export default config;
