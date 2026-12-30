"use client";
import {PROGRAMMES} from "../../components/programmes-data";

/* same fields and email submission as the Contact Us form */
export default function AdmissionForm(){
 const send=e=>{
  e.preventDefault();
  const d=new FormData(e.currentTarget);
  location.href=`mailto:info@ioomglobal.com?subject=Admission enquiry&body=${encodeURIComponent([...d].map(x=>x.join(": ")).join("\n"))}`;
 };
 return <form className="ad-form rv" onSubmit={send}>
  <input name="Name" aria-label="Your Name" placeholder="Your Name" required/>
  <input name="Phone" type="tel" aria-label="Phone Number" placeholder="Phone Number" required/>
  <input name="Email" type="email" aria-label="Email Address" placeholder="Email Address" required/>
  <select name="Programme" aria-label="Select Programme" defaultValue="" required>
   <option value="" disabled>Select Programme</option>
   {PROGRAMMES.map(p=><option key={p.id}>{p.title}</option>)}
   <option>Online Accounts Internship Programme</option>
  </select>
  <select name="Learning Mode" aria-label="Preferred Learning Mode" defaultValue="">
   <option value="">Preferred Learning Mode</option>
   <option>Classroom Training</option><option>Online Training</option><option>Corporate Training</option>
  </select>
  <textarea name="Message" rows={4} aria-label="Message" placeholder="Your message or enquiry (optional)"/>
  <button className="btn blue">Submit Enquiry</button>
 </form>;
}
