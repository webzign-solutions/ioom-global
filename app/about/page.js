"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {DEV,PHONE,programs,why} from "../../components/data";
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

const journey=[
 ["01","Foundation & OBM Group Backing","Built on the practical industry experience of the OBM Group to bridge the gap between textbook theory and real workplace expectations."],
 ["02","Business-Focused Curriculum","Structured around the core functions that actually run a business: Accounts, Finance, Audit, UAE Taxation & E-Invoicing, Business, Sales, Purchase, HR and Administration."],
 ["03","Hands-On Simulated Training","Designed around real business workflows — sample transactions, MIS reporting, audit working papers, SOPs, and UAE VAT, Corporate Tax & e-Invoicing case studies."],
 ["04","Career & Corporate Readiness","Supporting graduates, job seekers, working professionals and organisations through classroom and online training, career guidance and customised corporate programmes."]
];

const pillars=[
 ["calc","Accounts & Finance"],
 ["search","Audit Management"],
 ["invoice","UAE VAT, Corporate Tax & E-Invoicing"],
 ["case","Business Management"],
 ["bars","Sales Management"],
 ["box","Purchase & Procurement"],
 ["hr","HR Management"],
 ["laptop","Office & Administration"]
];

export default function AboutPage(){
 const [open,setOpen]=useState(false);

 useEffect(()=>{
  const o=new IntersectionObserver(es=>es.forEach(e=>{
   if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}
  }),{threshold:.12});
  document.querySelectorAll(".rv").forEach(e=>o.observe(e));
  return()=>o.disconnect();
 },[]);

 return <>
  <header>
   <Link href="/"><img src="/img/logo-new.webp" alt="IOOM Global"/></Link>
   <button className="menu" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>☰</button>
   <nav className={open?"open":""}>
    {nav.map(([t,h])=><Link key={t} href={h} className={h==="/about"?"act":""} onClick={()=>setOpen(false)}>{t}</Link>)}
    <Link className="btn blue" href="/#contact" onClick={()=>setOpen(false)}>Enquire Now</Link>
   </nav>
  </header>

  <section className="ab-hero">
   <div className="wrap ab-hero-in">
    <h1>About Us</h1>
    <div className="ab-bc" aria-label="Breadcrumb">
     <Link href="/">Home</Link>
     <span>/</span>
     <b>About</b>
    </div>
   </div>
  </section>

  <section className="wrap two" id="about-intro">
   <div className="frame rv left">
    <img src={img("about")} alt="Learners studying at IOOM Global"/>
    <i className="badge"><Icon n="cap"/></i>
    <i className="badge two2"><Icon n="growth"/></i>
   </div>
   <div className="rv right">
    <h4>About IOOM Global</h4>
    <h2>Going Beyond Textbooks to Build Workplace Confidence</h2>
    <p>IOOM Global – Institute of Own Management – aims to develop skilled and confident professionals for today’s business environment. We believe professional education should go beyond textbooks. Learners should understand actual business processes, accounting systems, financial reporting, internal controls, taxation, sales operations, purchasing procedures, HR functions and office administration.</p>
    <p style={{marginTop:14}}>With practical industry exposure and professional guidance supported by the experience of the OBM Group, IOOM Global focuses on developing job-ready skills and workplace confidence. Our approach combines classroom learning, online training, practical assignments and real-world business case studies.</p>
    <div className="three ab-three">
     <div><span><Icon n="bank"/></span><b>OBM Group Experience</b></div>
     <div><span><Icon n="people"/></span><b>Business-Focused</b></div>
     <div><span><Icon n="growth"/></span><b>Job-Ready Skills</b></div>
    </div>
   </div>
  </section>

  <section className="ab-vm">
   <div className="wrap">
    <div className="ab-head rv">
     <h4>Who We Are</h4>
     <h2>Our Vision, Mission &amp; Training Approach</h2>
     <p>Every programme combines conceptual clarity with practical assignments, simulated business documents, software demonstrations and workplace scenarios.</p>
    </div>
    <div className="cols">
     <article className="ab-card rv" style={{"--d":".05s"}}>
      <span className="ab-ic"><Icon n="target"/></span>
      <h3>Our Vision</h3>
      <p>To develop skilled, ethical and confident business professionals who understand how organisations operate from day-to-day transactions to management reporting.</p>
     </article>
     <article className="ab-card rv" style={{"--d":".18s"}}>
      <span className="ab-ic"><Icon n="ribbon"/></span>
      <h3>Our Mission</h3>
      <p>To bridge the gap between academic education and industry expectations through practical assignments, real business case studies and experienced mentorship.</p>
     </article>
     <article className="ab-card rv" style={{"--d":".31s"}}>
      <span className="ab-ic"><Icon n="layers"/></span>
      <h3>How We Train</h3>
      <p>Classroom and online sessions, trainer-led software demonstrations, reporting exercises, assessments and project work tailored to each intake.</p>
     </article>
    </div>
   </div>
  </section>

  <section className="wrap ab-hist">
   <div className="ab-head rv">
    <h4>Our Journey</h4>
    <h2>From Industry Insight to Practical Education</h2>
    <p>How IOOM Global evolved to focus on the core operational functions that power modern businesses.</p>
   </div>
   <div className="timeline">
    {journey.map(([num,title,desc],i)=>(
     <div key={num} className={"tl-item rv "+(i%2?"right":"left")} style={{"--d":(i*.12)+"s"}}>
      <div className="tl-dot">{num}</div>
      <div className="tl-box">
       <h3>{title}</h3>
       <p>{desc}</p>
      </div>
     </div>
    ))}
   </div>
  </section>

  <section className="ab-pillars">
   <div className="wrap">
    <div className="ab-head rv">
     <h4>Core Programme Areas</h4>
     <h2>Eight Functions That Operate a Business</h2>
     <p>Industry-relevant training designed for graduates, job seekers and working professionals.</p>
    </div>
    <div className="ab-pgrid">
     {pillars.map(([ic,label],i)=>(
      <Link key={label} href="/#programs" className="ab-pil rv" style={{"--d":((i%4)*.08)+"s"}}>
       <span><Icon n={ic}/></span>
       <b>{label}</b>
       <i>→</i>
      </Link>
     ))}
    </div>
   </div>
  </section>

  <section className="wrap">
   <div className="ab-head rv">
    <h4>Why Choose IOOM Global</h4>
    <h2>Practical Learning, Transparent Guidance</h2>
   </div>
   <div className="whys">
    {why.map((t,i)=><div key={t} className={"why rv "+(i%2?"right":"left")}><i>✓</i>{t}</div>)}
   </div>
   <div className="ab-note rv">
    <b>Career Support &amp; Transparency:</b> Learners receive CV guidance, interview preparation, workplace communication training and guidance on relevant opportunities. IOOM Global provides career support and does not guarantee employment or placement.
   </div>
  </section>

  <section className="cta">
   <div className="wrap ab-cta rv">
    <div>
     <h2>Take the Next Step in Your Professional Journey</h2>
     <p>Speak with our training team for programme details, schedules and personalised guidance.</p>
    </div>
    <div className="ab-acts">
     <Link className="btn" href="/#contact">Enquire Now →</Link>
     <Link className="btn line" href="/#programs">View Programmes</Link>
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
  .ab-hero{position:relative;background:linear-gradient(120deg,#0b4da2b8,#2563eba3),url("/img/about-banner.webp") center/cover no-repeat;color:#fff;min-height:clamp(220px,28vw,380px);display:flex;align-items:center;padding:48px 0;overflow:hidden}
   .ab-hero-in{position:relative;z-index:2;text-align:center;padding:12px 20px;animation:up .6s both}
   .ab-hero h1{margin:0 0 8px;font-size:clamp(1.8rem,3.6vw,2.6rem)}
   .ab-bc{display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border-radius:99px;background:#ffffff1f;border:1px solid #ffffff38;font-size:.92rem}
   .ab-bc a{color:#fff;opacity:.9;transition:.2s}.ab-bc a:hover{color:var(--gold);opacity:1}
   .ab-bc span{opacity:.7}.ab-bc b{color:var(--gold);font-weight:700}
   .ab-acts{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}

   .ab-three>div{padding:16px 10px;border-radius:16px;background:var(--soft);border-bottom:4px solid var(--gold);transition:transform .35s,background .35s,color .35s}
   .ab-three>div:hover{transform:translateY(-8px);background:var(--blue);color:#fff}
   .ab-three span{width:54px;height:54px;margin:0 auto 8px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:28px;color:var(--blue)}
   .ab-three>div:hover span{background:var(--gold);color:var(--navy)}

   .ab-head{text-align:center;max-width:680px;margin:0 auto 32px}
   .ab-vm{background:var(--soft);padding:20px 0}
   .ab-card{background:#fff;padding:28px 24px;border-radius:20px;border-top:4px solid var(--blue);box-shadow:0 10px 28px #07215c12;transition:transform .35s,box-shadow .35s,border-color .35s}
   .ab-card:hover{transform:translateY(-10px);border-color:var(--gold);box-shadow:0 20px 40px #07215c22}
   .ab-ic{width:54px;height:54px;border-radius:14px;background:var(--soft);color:var(--blue);display:grid;place-items:center;font-size:28px;margin-bottom:14px;transition:.4s}
   .ab-card:hover .ab-ic{background:var(--blue);color:var(--gold);transform:rotate(-6deg) scale(1.08)}
   .ab-card h3{color:var(--navy);margin-bottom:8px}

   .timeline{position:relative;max-width:860px;margin:0 auto;padding:10px 0}
   .timeline:before{content:"";position:absolute;left:28px;top:0;bottom:0;width:3px;background:linear-gradient(var(--blue),var(--gold))}
   .tl-item{position:relative;padding-left:74px;margin-bottom:24px}
   .tl-item:last-child{margin-bottom:0}
   .tl-dot{position:absolute;left:6px;top:16px;width:46px;height:46px;border-radius:50%;background:var(--navy);color:var(--gold);border:3px solid var(--gold);display:grid;place-items:center;font-weight:800;font-size:.92rem;box-shadow:0 6px 16px #07215c2a;transition:transform .35s}
   .tl-item:hover .tl-dot{transform:scale(1.12) rotate(8deg);background:var(--blue);color:#fff}
   .tl-box{background:var(--soft);padding:22px 24px;border-radius:16px;border-left:4px solid var(--blue);transition:transform .35s,box-shadow .35s,background .35s}
   .tl-item:hover .tl-box{transform:translateX(6px);background:#fff;box-shadow:0 12px 30px #07215c1a}
   .tl-box h3{color:var(--navy);margin-bottom:6px;font-size:1.12rem}

   .ab-pillars{background:linear-gradient(120deg,var(--navy),var(--blue));color:#fff;padding:16px 0}
   .ab-pillars h2,.ab-pillars h4{color:#fff}.ab-pillars h4{color:var(--gold)}
   .ab-pgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
   .ab-pil{display:flex;align-items:center;gap:12px;padding:16px;border-radius:14px;background:#ffffff14;border:1px solid #ffffff26;transition:transform .3s,background .3s,color .3s}
   .ab-pil span{flex:none;width:42px;height:42px;border-radius:10px;background:#ffffff1a;color:var(--gold);display:grid;place-items:center;font-size:22px;transition:.3s}
   .ab-pil b{flex:1;font-size:.92rem;line-height:1.3}
   .ab-pil i{font-style:normal;color:var(--gold);transition:transform .3s}
   .ab-pil:hover{transform:translateY(-6px);background:#fff;color:var(--navy)}
   .ab-pil:hover span{background:var(--blue);color:#fff}
   .ab-pil:hover i{transform:translateX(4px);color:var(--blue)}

   .ab-note{margin-top:24px;padding:16px 20px;border-radius:12px;background:#fff7db;border-left:4px solid var(--gold);font-size:.94rem}
   .ab-cta{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px}
   .ab-cta p{opacity:.9;max-width:560px}

   @media(max-width:1000px){
    .ab-pgrid{grid-template-columns:1fr 1fr}
   }
   @media(max-width:560px){
    .ab-hero{padding:28px 0}
    .ab-pgrid{grid-template-columns:1fr}
    .timeline:before{left:20px}
    .tl-item{padding-left:56px}
    .tl-dot{left:0;width:40px;height:40px;font-size:.82rem}
    .tl-box{padding:18px 16px}
   }
  `}</style>
 </>;
}
