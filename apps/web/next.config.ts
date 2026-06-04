import type { NextConfig } from "next";
import { loadEnvConfig } from "@next/env";
import path from "node:path";

const workspaceRoot = path.resolve(process.cwd(), "../..");

loadEnvConfig(workspaceRoot);

const nextConfig: NextConfig = {
  transpilePackages: ["@english-flow/shared"]
};

export default nextConfig;
