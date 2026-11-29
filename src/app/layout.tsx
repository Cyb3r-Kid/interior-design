import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import { site } from '@/config/site';
import { Navigation, Footer } from '@/components/navigation';
import './globals.css';
import './redesign.css';
import './upgrade.css';
const serif=Cormorant_Garamond({subsets:['latin'],weight:['400','500','600'],style:['normal','italic'],variable:'--font-serif',display:'swap'});
const sans=Manrope({subsets:['latin'],variable:'--font-sans',display:'swap'});
export const metadata:Metadata={metadataBase:new URL(site.url),icons:{icon:"/icon.svg"},title:{default:`${site.name} — Architecture Beyond Boundaries`,template:`%s — ${site.name}`},description:site.description,openGraph:{title:site.name,description:site.description,images:['/images/forma-golden-residence.jpg'],type:'website'},robots:{index:true,follow:true}};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`}><body><a href="#main" className="skip-link">Skip to content</a><Navigation/><main id="main">{children}</main><Footer/></body></html>}
