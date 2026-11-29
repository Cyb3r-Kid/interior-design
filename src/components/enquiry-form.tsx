'use client';
import { useState } from 'react';
import { site } from '@/config/site';
export default function EnquiryForm(){
 const [status,setStatus]=useState('');const [busy,setBusy]=useState(false);
 return <form className="enquiry-form" onSubmit={async e=>{
  e.preventDefault();const form=e.currentTarget;const data=Object.fromEntries(new FormData(form));
  if(!String(data.name).trim()||!String(data.description).trim()){setStatus('Please enter your name and a description of your project.');return}
  if(!site.formEndpoint){setStatus('Your project brief is ready to download. This demonstration does not send or store your information.');const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='my-project-brief.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return}
  setBusy(true);setStatus('Sending your enquiry...');
  try{const res=await fetch(site.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!res.ok)throw new Error();setStatus('Your enquiry has been sent. Thank you for sharing your vision.');form.reset()}
  catch{setStatus('We could not send your enquiry. Please try again. Your entries have been kept.')}
  finally{setBusy(false)}
 }}>
 <div className="form-grid">
 <label>Your name *<input name="name" autoComplete="name" required maxLength={100} placeholder="Your full name"/></label>
 <label>Email address *<input name="email" type="email" autoComplete="email" required placeholder="Your email address"/></label>
 <label>Phone <span>(optional)</span><input name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="Your phone number"/></label>
 <label>Project location *<input name="location" autoComplete="address-level2" required maxLength={200} placeholder="City or region"/></label>
 <label>Project category *<select name="category" required defaultValue=""><option value="" disabled>Select a category</option>{['Architecture','Interior design','Architecture & interiors','Landscape design','Commercial space'].map(v=><option key={v}>{v}</option>)}</select></label>
 <label>Estimated budget *<select name="budget" required defaultValue=""><option value="" disabled>Select a range</option>{['Under ₹25 lakh','₹25–50 lakh','₹50 lakh–1 crore','Above ₹1 crore','To be discussed'].map(v=><option key={v}>{v}</option>)}</select></label>
 </div>
 <label>Tell us about your project *<textarea name="description" required minLength={20} maxLength={5000} rows={4} placeholder="Your vision, timeline, and what matters most to you..."/></label>
 <label className="consent"><input type="checkbox" required/>{site.formEndpoint?'I agree to share these details so the studio can respond to my enquiry.':'I understand this is a demo. My brief will download to my device and will not be sent.'}</label>
 <button className="button dark" type="submit" disabled={busy}>{busy?'Sending...':site.formEndpoint?'Send project enquiry':'Download my project brief'}<span aria-hidden="true">＋</span></button>
 <p role="status" className="form-status">{status}</p><p className="small">{site.formEndpoint?'Only share information relevant to your project.':'Demo mode · No information is transmitted or saved by this website.'}</p>
 </form>
}
