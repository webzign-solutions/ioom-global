"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {DEV,PHONE,programs} from "../../components/data";
import Icon from "../../components/icons";

const nav=[
 ["Home","/#home"],
 ["About Us","/about"],
 ["Training Programmes","/programs"],
 ["Online Programmes","/online-programs"],
 ["Admissions","/admissions"],
 ["Blog","/blog"],
 ["Contact Us","/contact"]
];

const img=n=>`/img/${n}.webp`;
const MAP_URL="https://www.google.com/maps?um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KeNcR-hZ7qc7MVvazlK46X6x&daddr=Door+no:+2329,+Own+Manager,,+Third+Floor,,+RV+Trade+Centre,,+Patturaikkal,,+Thrissur,+Keralam+680022";
const MAP_EMBED="https://www.google.com/maps?q=RV+Trade+Centre,+Patturaikkal,+Thrissur,+Kerala+680022&output=embed";

export default function ContactPage(){
 const [open,setOpen]=useState(false);

 useEffect(()=>{
  const o=new IntersectionObserver(es=>es.forEach(e=>{
   if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}
  }),{threshold:.12});
  document.querySelectorAll(".rv").forEach(e=>o.observe(e));
  return()=>o.disconnect();
 },[]);

 const send=e=>{
  e.preventDefault();
  const d=new FormData(e.target);
  location.href=`mailto:info@ioomglobal.com?subject=Course enquiry&body=${encodeURIComponent([...d].map(x=>x.join(": ")).join("\n"))}`;
 };

 return <>
  <header>
   <Link href="/"><img src="/img/logo-new.webp" alt="IOOM Global"/></Link>
   <button className="menu" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>☰</button>
   <nav className={open?"open":""}>
    {nav.map(([t,h])=><Link key={t} href={h} className={h==="/contact"?"act":""} onClick={()=>setOpen(false)}>{t}</Link>)}
    <Link className="btn blue" href="#enquiry" onClick={()=>setOpen(false)}>Enquire Now</Link>
   </nav>
  </header>

  <section className="ct-hero">
   <div className="wrap ct-hero-in">
    <h1>Contact Us</h1>
    <div className="ct-bc" aria-label="Breadcrumb">
     <Link href="/">Home</Link>
     <span>/</span>
     <b>Contact</b>
    </div>
   </div>
  </section>

  <section className="wrap ct-cards">
   <article className="ct-card rv" style={{"--d":".05s"}}>
    <span className="ct-ic"><Icon n="pin"/></span>
    <h3>Headquarters</h3>
    <p>3rd Floor, RV Trade Centre,<br/>Patturaikkal, Thrissur,<br/>Kerala 680022, India</p>
   </article>
   <article className="ct-card rv" style={{"--d":".16s"}}>
    <span className="ct-ic"><Icon n="phone"/></span>
    <h3>Phone (Thrissur)</h3>
    <p>Speak directly with our team for course &amp; batch details.</p>
    <a className="ct-link" href={"tel:"+PHONE.replace(/ /g,"")}>{PHONE}</a>
   </article>
   <article className="ct-card rv" style={{"--d":".27s"}}>
    <span className="ct-ic"><Icon n="mail"/></span>
    <h3>Email &amp; Website</h3>
    <p><a className="ct-link" href="mailto:info@ioomglobal.com">info@ioomglobal.com</a></p>
    <p style={{marginTop:4}}><Icon n="globe"/> www.ioomglobal.com</p>
   </article>
  </section>

  <section id="enquiry" className="ct-main">
   <div className="wrap ct-grid">
    <div className="ct-form-box rv left">
     <h4>Get In Touch</h4>
     <h2>Send Us an Enquiry</h2>
     <p>Get course details, batch schedules and personalised guidance from our training team.</p>
     <form className="ct-form" onSubmit={send}>
      <input name="Name" placeholder="Your Name" required/>
      <input name="Phone" type="tel" placeholder="Phone Number" required/>
      <input name="Email" type="email" placeholder="Email Address" required/>
      <select name="Programme" defaultValue="">
       <option value="">Select Programmes</option>
       {programs.map(p=><option key={p[1]}>{p[1]}</option>)}
      </select>
      <select name="Learning Mode" defaultValue="">
       <option value="">Preferred Learning Mode</option>
       <option>Classroom Training</option>
       <option>Online Training</option>
       <option>Corporate Training</option>
      </select>
      <textarea name="Message" rows={3} placeholder="Your message or enquiry (optional)"/>
      <button className="btn">Enquire Now →</button>
     </form>
    </div>

    <div className="ct-map-box rv right">
     <div className="ct-map-head">
      <div>
       <h4>Visit Our Campus</h4>
       <h3>IOOM Global – Thrissur</h3>
      </div>
      <a className="btn blue" href={MAP_URL} target="_blank" rel="noopener noreferrer">Directions →</a>
     </div>
     <div className="ct-map-wrap">
      <iframe
       title="IOOM Global Headquarters - RV Trade Centre, Patturaikkal, Thrissur"
       src={MAP_EMBED}
       loading="lazy"
       referrerPolicy="no-referrer-when-downgrade"
       allowFullScreen
      />
     </div>
     <div className="ct-addr-bar">
      <Icon n="pin"/>
      <span>Door No: 2329, 3rd Floor, RV Trade Centre, Patturaikkal, Thrissur, Kerala 680022</span>
     </div>
    </div>
   </div>
  </section>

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

  <style>{`
   nav a.act{color:var(--blue);box-shadow:0 2px var(--gold)}
   .ct-hero{position:relative;background:linear-gradient(120deg,#0b4da2b8,#2563eba3),url("/img/hero2.webp") center 25%/cover no-repeat;color:#fff;min-height:clamp(220px,26vw,360px);display:flex;align-items:center;padding:48px 0;overflow:hidden}
   .ct-hero-in{position:relative;z-index:2;text-align:center;padding:12px 20px;animation:up .6s both}
   .ct-hero h1{margin:0 0 8px;font-size:clamp(1.8rem,3.6vw,2.6rem)}
   .ct-bc{display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border-radius:99px;background:#ffffff1f;border:1px solid #ffffff38;font-size:.92rem}
   .ct-bc a{color:#fff;opacity:.9;transition:.2s}.ct-bc a:hover{color:var(--gold);opacity:1}
   .ct-bc span{opacity:.7}.ct-bc b{color:var(--gold);font-weight:700}

   .ct-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;padding-bottom:24px}
   .ct-card{background:#fff;padding:28px 24px;border-radius:20px;border-top:4px solid var(--blue);box-shadow:0 10px 28px #07215c14;transition:transform .35s,box-shadow .35s,border-color .35s}
   .ct-card:hover{transform:translateY(-8px);border-color:var(--gold);box-shadow:0 18px 38px #07215c24}
   .ct-ic{width:54px;height:54px;border-radius:14px;background:var(--soft);color:var(--blue);display:grid;place-items:center;font-size:26px;margin-bottom:14px;transition:.35s}
   .ct-card:hover .ct-ic{background:var(--blue);color:var(--gold);transform:rotate(-6deg) scale(1.06)}
   .ct-card h3{color:var(--navy);margin-bottom:8px}
   .ct-card p{font-size:.95rem;color:#334155}
   .ct-link{display:inline-block;margin-top:8px;font-weight:700;color:var(--blue)}.ct-link:hover{color:var(--navy);text-decoration:underline}

   .ct-main{background:var(--soft);padding:16px 0}
   .ct-grid{display:grid;grid-template-columns:1fr 1.05fr;gap:28px;align-items:stretch}
   .ct-form-box,.ct-map-box{background:#fff;padding:30px;border-radius:22px;box-shadow:0 12px 32px #07215c14}
   .ct-form-box h2{margin-bottom:8px}
   .ct-form-box>p{margin-bottom:18px;color:#475569;font-size:.95rem}
   .ct-form{display:grid;grid-template-columns:1fr 1fr;gap:12px}
   .ct-form input,.ct-form select,.ct-form textarea{background:var(--soft);border:1px solid #dbe5f5;border-radius:10px;padding:12px 14px;font:inherit;min-width:0;width:100%;transition:border-color .2s,background .2s}
   .ct-form input:focus,.ct-form select:focus,.ct-form textarea:focus{outline:none;border-color:var(--blue);background:#fff}
   .ct-form textarea,.ct-form select[name="Learning Mode"]{grid-column:1/-1}
   .ct-form .btn{grid-column:1/-1;justify-self:start;margin-top:4px}

   .ct-map-box{display:flex;flex-direction:column;gap:16px}
   .ct-map-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
   .ct-map-head h3{color:var(--navy);font-size:1.25rem}
   .ct-map-wrap{flex:1;min-height:320px;border-radius:16px;overflow:hidden;border:2px solid #dbe5f5;background:#e2e8f0}
   .ct-map-wrap iframe{width:100%;height:100%;min-height:320px;border:0;display:block}
   .ct-addr-bar{display:flex;align-items:flex-start;gap:10px;padding:12px 14px;border-radius:12px;background:var(--soft);color:var(--navy);font-size:.9rem;font-weight:600}
   .ct-addr-bar .ic{flex:none;color:var(--blue);font-size:20px;margin-top:2px}

   @media(max-width:1000px){
    .ct-cards,.ct-grid{grid-template-columns:1fr}
   }
   @media(max-width:560px){
    .ct-hero{padding:28px 0}
    .ct-form-box,.ct-map-box{padding:22px 18px}
    .ct-form{grid-template-columns:1fr}
    .ct-map-wrap,.ct-map-wrap iframe{min-height:260px}
   }
  `}</style>
 </>;
}
