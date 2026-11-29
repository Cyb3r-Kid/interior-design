'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
export default function Effects(){const path=usePathname();useEffect(()=>{
 gsap.registerPlugin(ScrollTrigger);
 const media=gsap.matchMedia();
 media.add('(prefers-reduced-motion: no-preference)',()=>{
  const fine=matchMedia('(pointer:fine)').matches;
  const lenis=new Lenis({duration:.95,smoothWheel:true,anchors:true});
  lenis.on('scroll',ScrollTrigger.update);const tick=(time:number)=>lenis.raf(time*1000);gsap.ticker.add(tick);
  gsap.utils.toArray<HTMLElement>('.reveal').forEach(el=>gsap.from(el,{y:26,opacity:0,duration:.85,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 95%',once:true}}));
  const drift=(selector:string,distance:number,scale=1.12)=>gsap.utils.toArray<HTMLElement>(selector).forEach(el=>{const trigger=el.closest('section')||el;gsap.fromTo(el,{yPercent:-distance,scale},{yPercent:distance,scale:scale-.025,ease:'none',scrollTrigger:{trigger,start:'top bottom',end:'bottom top',scrub:.7}})});
  drift('.parallax > .photo',3,1.12);
  drift('.spread-main .photo img',fine?5:2,1.14);drift('.spread-detail img',fine?-6:-2,1.15);
  drift('.signature-project .photo img, .portfolio-page .project-card .photo img',fine?5:2,1.14);
  drift('.detail-photo .photo img',fine?5:2,1.14);
  drift('.service-preview',fine?-3:0,1.02);
  gsap.utils.toArray<HTMLElement>('.material-item .photo').forEach((el,i)=>gsap.fromTo(el,{y:i%2?18:-12},{y:i%2?-18:12,ease:'none',scrollTrigger:{trigger:el.closest('section'),start:'top bottom',end:'bottom top',scrub:.8}}));
  const hero=document.querySelector<HTMLElement>('.cover-hero');
  if(hero){gsap.fromTo('.cover-image-depth',{yPercent:0,scale:1.04},{yPercent:8,scale:1.12,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:.7}});gsap.to('.cover-title',{yPercent:12,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:.8}})}
  gsap.utils.toArray<HTMLElement>('.process-list').forEach(el=>gsap.to(el,{'--timeline-progress':'100%',ease:'none',scrollTrigger:{trigger:el,start:'top 75%',end:'bottom 70%',scrub:true}}));
  gsap.fromTo('.progress',{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}});
  const cursor=document.querySelector<HTMLElement>('.cursor');
  const cursorX=cursor?gsap.quickTo(cursor,'x',{duration:.2}):null,cursorY=cursor?gsap.quickTo(cursor,'y',{duration:.2}):null;
  const move=(event:PointerEvent)=>{if(!fine)return;if(cursor){cursor.style.opacity='1';cursorX?.(event.clientX);cursorY?.(event.clientY);cursor.classList.toggle('active',!!(event.target as HTMLElement).closest('a,button'))}if(hero){const rect=hero.getBoundingClientRect();if(rect.bottom>0){hero.style.setProperty('--pointer-x',`${(event.clientX/innerWidth-.5)*-10}px`);hero.style.setProperty('--pointer-y',`${(event.clientY/innerHeight-.5)*-7}px`)}}};
  window.addEventListener('pointermove',move,{passive:true});
  const listeners=[...document.querySelectorAll<HTMLElement>('.magnetic')].map(button=>{const enter=(e:PointerEvent)=>{if(!fine)return;const r=button.getBoundingClientRect();gsap.to(button,{x:(e.clientX-r.left-r.width/2)*.07,y:(e.clientY-r.top-r.height/2)*.1,duration:.3})};const leave=()=>{gsap.to(button,{x:0,y:0,duration:.3})};button.addEventListener('pointermove',enter);button.addEventListener('pointerleave',leave);return()=>{button.removeEventListener('pointermove',enter);button.removeEventListener('pointerleave',leave)}});
  const refresh=()=>ScrollTrigger.refresh();document.fonts.ready.then(refresh);window.addEventListener('load',refresh);const frame=requestAnimationFrame(refresh);
  return()=>{cancelAnimationFrame(frame);listeners.forEach(fn=>fn());window.removeEventListener('pointermove',move);window.removeEventListener('load',refresh);gsap.ticker.remove(tick);lenis.destroy();hero?.style.removeProperty('--pointer-x');hero?.style.removeProperty('--pointer-y')};
 });return()=>media.revert();
},[path]);return <><div className="progress" aria-hidden="true"/><div className="cursor" aria-hidden="true"/></>}
