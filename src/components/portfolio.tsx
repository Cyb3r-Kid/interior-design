'use client';
import { useState } from 'react';
import { motion,AnimatePresence,useReducedMotion } from 'framer-motion';
import { projects } from '@/config/projects';
import { ProjectCard } from './ui';
export default function Portfolio(){const [filter,setFilter]=useState('All');const reduced=useReducedMotion();const filtered=projects.filter(p=>filter==='All'||p.category===filter||p.type===filter);return <><div className="filters" aria-label="Filter projects">{['All','Architecture','Interiors','Residential','Commercial'].map(f=><button key={f} aria-pressed={filter===f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}</div><p className="sr-only" role="status">{filtered.length} projects shown</p><motion.div className="project-grid" layout><AnimatePresence mode="popLayout">{filtered.map((p,i)=><motion.div key={p.slug} layout initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.3}}><ProjectCard project={p} index={i}/></motion.div>)}</AnimatePresence></motion.div></>}
