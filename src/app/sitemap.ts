import { MetadataRoute } from 'next';
import { site,navigation } from '@/config/site';
import { projects } from '@/config/projects';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{return [...navigation.map(([,path])=>({url:`${site.url}${path}`})),...projects.map(p=>({url:`${site.url}/projects/${p.slug}/`}))]}
