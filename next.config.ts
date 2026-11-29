import type { NextConfig } from 'next';
const config: NextConfig = { output: 'export', trailingSlash: true, images: { loader: 'custom', loaderFile: './src/lib/image-loader.ts', deviceSizes: [480,800,1200,1920], imageSizes: [480] } };
export default config;
