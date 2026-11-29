'use client';
export default function imageLoader({src,width}:{src:string;width:number;quality?:number}){if(!src.startsWith('/images/')||!src.endsWith('.jpg'))return src;const size=[480,800,1200,1920].find(s=>s>=width)||1920;return src.replace('.jpg',`-${size}.webp`)}
