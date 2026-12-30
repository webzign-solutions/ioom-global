"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {DEV,PHONE,programs} from "./data";
import Icon from "./icons";
const nav=[["Home","/#home"],["About Us","/about"],["Training Programmes","/programs"],["Online Programmes","/online-programs"],["Admissions","/admissions"],["Blog","/blog"],["Contact Us","/contact"]];
const img=n=>`/img/${n}.webp`;
export default function Shell({act,children}){
 const [open,setOpen]=useState(false);
 useEffect(()=>{
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}}),{threshold:.1});
  document.querySelectorAll(".rv").forEach(e=>o.observe(e));
  return()=>o.disconnect();
 },[]);
 return <>
  <header><Link href="/"><img src="/img/logo-new.webp" alt="IOOM Global"/></Link>
   <button className="menu" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>☰</button>
   <nav className={open?"open":""}>{nav.map(([t,h])=><Link key={t} href={h} className={h===act?"act":""} onClick={()=>setOpen(false)}>{t}</Link>)}<Link className="btn blue" href="/contact">Enquire Now</Link></nav>
  </header>
  <main>{children}</main>
  <footer>
   <div className="wrap fgrid">
    <div>
     <img className="flogo" src="/img/logo-new.webp" alt="IOOM Global" style={{background:"none",padding:0}}/>
     <p>Practical Business &amp; Professional Training</p>
     <p className="soc">{["in","ig","f","▶"].map(x=><a key={x} href="#">{x}</a>)}</p>
    </div>
    <div>
     <h3>Quick Links</h3>
     {nav.map(([t,h])=><Link key={t} href={h}>{t}</Link>)}
     <Link href="/#career">Corporate Training</Link>
    </div>
    <div className="fprog">
     <h3>Training Programmes</h3>
     <div>{programs.map(p=><Link key={p[1]} href="/#programs"><img src={img(p[3])} alt=""/>{p[1]}</Link>)}</div>
    </div>
   </div>
   <div className="wrap bar">
    <span><Icon n="pin"/> IOOM Global – Institute of Own Management</span>
    <a href={"tel:"+PHONE.replace(/ /g,"")}><Icon n="phone"/> {PHONE}</a>
    <a href="mailto:info@ioomglobal.com"><Icon n="mail"/> info@ioomglobal.com</a>
    <span><Icon n="globe"/> www.ioomglobal.com</span>
   </div>
   <p className="dev">Developed by <a href={DEV.url}>{DEV.name}</a></p>
  </footer>

  <div className="float">
   <a className="call" href={"tel:"+PHONE.replace(/ /g,"")} aria-label="Call Us"><Icon n="phone"/></a>
   <a className="wa" href={"https://wa.me/"+PHONE.replace(/\D/g,"")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5.1-1.3A10 10 0 1012 2zm5.7 14.1c-.2.7-1.4 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3 0-1.4.7-2.1 1-2.4.3-.3.6-.4.8-.4h.6c.2 0 .5-.1.7.5.3.6.9 2.2 1 2.4.1.2.1.4 0 .6-.1.2-.2.4-.4.6-.2.2-.3.4-.5.5-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.5 1.4 1.2 2.5 1.6 2.9 1.8.3.1.5.1.7-.1.2-.2.9-1 1.1-1.4.2-.3.5-.3.8-.2.3.1 2 .9 2.3 1.1.3.2.6.2.7.4.1.2.1.9-.1 1.6z"/></svg></a>
  </div>
 </>;
}
