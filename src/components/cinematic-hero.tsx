import Link from 'next/link';
import { Photo } from './ui';
import { images } from '@/config/site';
export default function CinematicHero(){return <section className="cover-hero" aria-label="Architecture beyond boundaries">
 <div className="cover-image-depth"><Photo className="cover-image" src={images.cinematic} alt="Original architectural concept: a cantilevered concrete and travertine residence overlooking a reflecting pool in warm sunset light" sizes="1920px" priority/></div>
 <div className="cover-atmosphere" aria-hidden="true"/>
 <div className="cover-caption"><span className="cover-cross" aria-hidden="true">＋</span><span>A dialogue with the landscape.<br/><small>Concrete. Stone. Light.</small></span></div>
 <div className="cover-edition"><span>FORMA / Design studies</span><span>Contemporary living, reimagined</span></div>
 <div className="cover-title"><p className="eyebrow">Architecture & spatial design</p><h1><span className="title-mask"><span>Architecture</span></span><span className="title-mask"><em>beyond <span>boundaries.</span></em></span></h1></div>
 <div className="cover-footer"><p>Spaces thoughtfully imagined.<br/>Experiences beautifully realized.</p><div className="cover-actions"><Link href="/projects/" className="cover-primary magnetic">Explore our projects<span aria-hidden="true">＋</span></Link><Link href="#approach" className="cover-secondary">Discover our philosophy</Link></div><a href="#approach" className="cover-scroll"><span aria-hidden="true"/>Scroll to discover</a></div>
 <div className="cover-concept">Original architectural visualization · Illustrative concept</div>
 </section>}
