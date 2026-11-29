import { Metadata } from 'next';
import { Label,ContactBanner } from '@/components/ui';
import Portfolio from '@/components/portfolio';
export const metadata:Metadata={title:'Selected Works',description:'Explore six illustrative architecture and interior design concepts.',alternates:{canonical:'/projects/'}};
export default function Projects(){return <><section className="section portfolio-page"><Label>The portfolio</Label><h1>Spaces. Stories.<br/><em>Possibilities.</em></h1><div className="portfolio-intro"><p>A collection of ideas shaped by light, material and a thoughtful approach to living.</p><p className="demo-note">All projects are illustrative design concepts.<br/>Photography is used as visual reference, not as completed client work.</p></div><Portfolio/></section><ContactBanner/></>}
