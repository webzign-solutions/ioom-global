"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {DEV,PHONE,slides,features,programs,join,why,reviews,articles} from "../components/data";
import Icon from "../components/icons";
const nav=[["Home","#home"],["About Us","/about"],["Training Programmes","/programs"],["Online Programmes","/online-programs"],
 ["Admissions","/admissions"],["Blog","/blog"],["Contact Us","/contact"]];
const img=n=>`/img/${n}.webp`;
const Ticks=({l})=><ul className="ticks">{l.map((t,i)=><li key={t} style={{animationDelay:i*.1+"s"}}>{t}</li>)}</ul>;
const Three=({l})=><div className="three">{l.map(([i,t])=><div key={t}><span><Icon n={i}/></span><b>{t}</b></div>)}</div>;
const Head=({k,t,children})=><div className="head rv"><div><h4>{k}</h4><h2>{t}</h2></div>{children}</div>;
const TOPICS={"calc": ["Accounting principles and bookkeeping", "Sales, purchase and expense accounting", "Accounts payable and receivable", "Bank reconciliation", "Payroll accounting", "Inventory and fixed asset accounting", "Trial balance and financial statements", "Tally, Zoho or other relevant accounting software", "Financial planning and budgeting", "Cash flow and fund flow management", "Financial statement analysis", "Cost and management accounting", "Working capital management", "Budgetary control", "MIS and management reporting", "Financial performance analysis"], "search": ["Audit planning and documentation", "Internal controls and risk assessment", "Vouching and verification", "Purchase and sales audit", "Cash, bank and expense verification", "Inventory and fixed asset verification", "Supplier and customer balance confirmations", "Audit working papers and reporting"], "invoice": ["UAE VAT registration, deregistration and return preparation", "Input Tax, Output Tax, adjustments and reconciliations", "UAE Corporate Tax registration and filing", "Taxable income computation and tax adjustments", "Tax documentation and compliance", "UAE Electronic Invoicing framework and key concepts", "Structured electronic invoice data and the Peppol-based model", "Five-corner model and roles of the parties involved", "Accredited Service Providers (ASPs) and business onboarding", "System integration, testing, invoice exchange and reporting", "E-invoicing readiness, data quality and internal controls", "Practical UAE VAT, Corporate Tax and e-Invoicing case studies"], "case": ["Business operations and process management", "Business planning and coordination", "Standard Operating Procedures (SOPs)", "Organisational structure and reporting", "Performance monitoring", "Business communication", "Management Information Systems (MIS)", "Operational and financial decision-making"], "bars": ["Sales planning and target setting", "Lead generation and customer relationship management", "Sales coordination and follow-up", "Quotation and proposal preparation", "Sales order processing", "Customer relationship management (CRM)", "Sales reporting and performance analysis", "Business development techniques"], "box": ["Purchase requisitions and purchase orders", "Vendor identification and evaluation", "Supplier negotiation", "Quotation comparison", "Purchase documentation", "Goods receipt and inventory coordination", "Supplier reconciliation", "Purchase cost monitoring and reporting"], "hr": ["Recruitment and selection", "Employee onboarding", "Attendance and leave management", "Payroll coordination", "Employee records and documentation", "Performance management", "HR policies and procedures", "Employee communication and coordination"]};
export default function Home(){
 const [s,setS]=useState(0),[open,setOpen]=useState(false),[r,setR]=useState(0),[pause,setPause]=useState(false);
 useEffect(()=>{if(pause)return;const t=setTimeout(()=>setS((s+1)%slides.length),5500);return()=>clearTimeout(t)},[s,pause]);
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}}),{threshold:.15});
  document.querySelectorAll(".rv").forEach(e=>o.observe(e));return()=>o.disconnect()},[]);
 const send=e=>{e.preventDefault();const d=new FormData(e.target);
  location.href=`mailto:info@ioomglobal.com?subject=Course enquiry&body=${encodeURIComponent([...d].map(x=>x.join(": ")).join("\n"))}`};
 return <>
 <header><img src="/img/logo-new.webp" alt="IOOM Global"/>
  <button className="menu" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>☰</button>
  <nav className={open?"open":""}>{nav.map(([t,h])=><Link key={t} href={h} onClick={()=>setOpen(false)}>{t}</Link>)}<a className="btn blue" href="#contact" onClick={()=>setOpen(false)}>Enquire Now</a></nav></header>
 <section id="home" className="hero" onMouseEnter={()=>setPause(true)} onMouseLeave={()=>setPause(false)}>
  {slides.map(([p,a,b,c],i)=><div key={p} className={"slide"+(i===s?" on":"")} inert={i!==s}>
   <div className="pic" style={{backgroundImage:`url(${img(p)})`}}/>
   <div className="copy"><h3>IOOM GLOBAL</h3><p>Institute of Own Management</p><h1>{a}<br/>{b}<br/><em>{c}</em></h1>
    <p>Build the skills that businesses need. Professional training in Accounts, Finance, Business Management, Sales, Purchase, HR, Administration, Audit and UAE Taxation.</p>
    <a className="btn" href="#programs">Explore Our Programmes →</a> <a className="btn line" href="#contact">Enquire Now</a></div></div>)}
  <div className="dots">{slides.map((_,i)=><button key={i} aria-label={"Slide "+(i+1)} className={i===s?"on":""} onClick={()=>setS(i)}/>)}</div>
  <svg className="wave" viewBox="0 0 1320 84" preserveAspectRatio="none" aria-hidden="true">
   <path fill="#fff" d="M0 14C90 48 250 72 420 71C600 69 720 19 870 18C960 18 990 63 1100 63C1190 63 1260 46 1320 20V84H0Z"/>
   <path fill="#0b4da2" d="M0 0C90 34 220 52 370 53C300 62 130 54 0 14ZM470 67C630 56 720 9 860 9C970 9 1010 49 1100 49C1180 49 1260 30 1320 0V21C1260 47 1190 64 1100 64C990 64 960 19 870 19C750 19 650 62 470 67Z"/>
   <path fill="#f5b800" d="M0 7C100 42 250 61 390 60C550 58 680 7 900 7L935 12C740 14 610 72 420 72C240 72 90 50 0 14Z"/></svg></section>
 <div className="wrap feats rv">{features.map(([i,t])=><div key={t}><span><Icon n={i}/></span><b>{t}</b></div>)}</div>
 <section id="about" className="wrap two"><div className="frame rv left"><img src={img("about")} alt="Learners studying"/><i className="badge"><Icon n="cap"/></i><i className="badge two2"><Icon n="growth"/></i></div>
  <div className="rv right"><h4>About IOOM Global</h4><h2>Practical Business &amp; Professional Training</h2>
   <p>IOOM Global – Institute of Own Management – aims to develop skilled and confident professionals for today’s business environment. We believe professional education should go beyond textbooks. Learners should understand actual business processes, accounting systems, financial reporting, internal controls, taxation, sales operations, purchasing procedures, HR functions and office administration.</p>
   <p style={{marginTop:14}}>With practical industry exposure and professional guidance supported by the experience of the OBM Group, IOOM Global focuses on developing job-ready skills and workplace confidence. Our approach combines classroom learning, online training, practical assignments and real-world business case studies.</p>
   <Three l={[["bank","Professional Training Institute"],["people","Business-Focused Curriculum"],["growth","Job-Ready Skills"]]}/></div></section>
 <section id="programs" className="wrap"><style>{`
   .card{height:235px}
   #programs{padding-top:24px;padding-bottom:64px}
   .card>img{height:100px}
   .card .body{inset:90px 0 0;padding:8px 12px}
   .card .body .title{margin-bottom:6px}
   .card .body .title span{width:38px;height:38px;font-size:21px}
   .card .body a{position:absolute;right:12px;bottom:4px}
   .card .title{min-height:42px;align-items:center}
   .card .title h3{flex:1;min-width:0;font-size:.98rem;line-height:1.3;text-wrap:balance;overflow-wrap:normal;hyphens:none}
   .card p{font-size:.78rem;line-height:1.38;text-align:left;text-wrap:pretty;hyphens:none}
   .card.list ul{display:none}
   .card.list:hover p,.card.list:focus-within p{display:none!important}
   .card.list .body{scrollbar-width:thin;scrollbar-color:var(--gold) transparent;overscroll-behavior:contain}
   .card.list:hover ul,.card.list:focus-within ul{animation:up .5s both;padding-bottom:22px}
   .card.list:hover .body,.card.list:focus-within .body{padding-top:10px;overflow:auto}
   .card.list:hover ul,.card.list:focus-within ul{display:block;margin-top:6px}
   .card.list li{font-size:.72rem;line-height:1.45;padding-left:12px;text-indent:-12px}
   .card.list li:before{content:"✓ ";color:var(--gold)}
   .card.list:hover p,.card.list:focus-within p{font-size:.74rem;line-height:1.35}
  `}</style><Head k="Our Training Programmes" t="Professional Programmes for Business and Career Growth"><p>Industry-relevant training in the key functions that operate a business, with a practical and workplace-focused approach.</p></Head>
  <div className="grid">{programs.map(([i,t,d,pic,own],n)=>{const topics=TOPICS[i]||own;return <article key={t} tabIndex={0} className={"card rv"+(topics?" list":"")} style={{"--d":(n%4)*.12+"s"}}><img src={img(pic)} alt=""/><div className="body"><div className="title"><span><Icon n={i}/></span><h3>{t}</h3></div><p>{d}</p>{topics&&<ul>{topics.map(x=><li key={x}>{x}</li>)}</ul>}<a href="#contact" aria-label={"Enquire about "+t}>→</a></div></article>})}</div></section>
 <section className="learn"><img className="rv left" src={img("learn")} alt="Mentor guiding learners"/>
  <div className="rv right"><h4>Practical Learning</h4><h2>Learn. Practise. Apply.</h2><p>Our programmes bridge the gap between academic knowledge and real-world business requirements through practical assignments, industry-oriented case studies and professional guidance.</p>
   <h3 style={{marginTop:22}}>Practical learning approach</h3>
   <ul className="approach">{["Demonstrations of accounting and business software","Industry-oriented classroom sessions and online learning","Practical assignments and case studies","Sample business transactions and accounting exercises","Financial reporting and MIS preparation","Audit documentation exercises","UAE VAT, Corporate Tax and e-Invoicing exercises","Business communication and workplace preparation","Assessments and performance feedback"].map((t,i)=><li key={t} style={{"--d":.3+i*.12+"s"}}>{t}</li>)}</ul>
   <Three l={[["gear","Hands-on Training"],["layers","Business Case Studies"],["laptop","Tools & Software Exposure"]]}/></div>
  <style>{`
   .approach{margin-top:14px;display:grid;grid-template-columns:1fr 1fr;gap:12px}
   .approach li{font-size:.84rem;line-height:1.4}
   .approach li:last-child{grid-column:1/-1}
   @media(min-width:1001px){.learn{grid-template-columns:2fr 3fr}}
   .learn>div{padding:28px 3vw}.learn h2{margin-bottom:8px}.learn h3{margin-top:14px!important;font-size:1rem}
   .learn>img{min-height:0;contain:size}
   .learn .three{margin-top:14px;gap:8px}.learn .three>div{padding:8px 6px;font-size:.82rem}.learn .three span{font-size:28px}
   @media(max-width:1000px){.learn>img{contain:none;max-height:260px}}
   @media(max-width:560px){.approach{grid-template-columns:1fr}}
   .approach li{padding:10px 14px;border-radius:10px;background:#ffffff14;border-left:4px solid var(--gold);transition:translate .3s,background .3s,color .3s}
   .learn .rv.in .approach li{animation:up .6s var(--d) both}
   .approach li:hover{translate:10px 0;background:#fff;color:var(--navy)}
  `}</style></section>
 <section id="career" className="wrap two top">
  <div className="panel rv left"><div style={{display:"flex",alignItems:"center",gap:14,marginBottom:14}}><span style={{flex:"none",display:"grid",placeItems:"center",width:58,height:58,borderRadius:"50%",background:"var(--blue)",color:"#fff",fontSize:30}}><Icon n="case"/></span><h3 style={{fontSize:"1.3rem"}}>Career Development Support</h3></div><p>Support learners in developing the skills and confidence required for employment and career progression.</p><Ticks l={["CV guidance and profile building","Interview preparation","Workplace communication skills","Career counselling and job guidance"]}/><p style={{marginTop:18,padding:"10px 14px",background:"#fff",borderLeft:"4px solid var(--gold)",borderRadius:8,fontSize:".9rem"}}><b>Please note:</b> IOOM Global provides career support, but does not guarantee employment or placement.</p></div>
  <div className="panel gold rv right"><div style={{display:"flex",alignItems:"center",gap:14,marginBottom:14}}><span style={{flex:"none",display:"grid",placeItems:"center",width:58,height:58,borderRadius:"50%",background:"var(--blue)",color:"#fff",fontSize:30}}><Icon n="people"/></span><h3 style={{fontSize:"1.3rem"}}>Corporate Training</h3></div><p>IOOM Global can offer customised employee training for organisations in:</p>
   <div className="corp"><Ticks l={["Accounts and finance operations", "Internal controls and audit awareness", "UAE VAT and Corporate Tax awareness", "e-Invoicing readiness", "Sales and customer relationship management", "Purchase and procurement", "HR and administration", "Business reporting and MIS", "SOP implementation"]}/></div>
   <div className="how">{["Organisation-specific training", "Process and compliance focus", "Flexible and practical delivery", "Designed for business impact"].map(x=><span key={x}>{x}</span>)}</div></div>
  <style>{`
   @media(min-width:1001px){#career.top{grid-template-columns:1fr 1.6fr}}
   .corp .ticks{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
   .corp .ticks li{margin:0;padding:9px 12px;background:#fff;border-radius:10px;font-size:.9rem;line-height:1.4;box-shadow:0 3px 10px #07215c12}
   .corp .ticks li:last-child{grid-column:1/-1}
   .how{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px;padding-top:16px;border-top:2px dashed var(--gold)}
   .how span{background:var(--navy);color:#fff;border-radius:30px;padding:5px 14px;font-size:.82rem}
   @media(max-width:560px){.corp .ticks{grid-template-columns:1fr}}
  `}</style></section>
 <section className="joinbg"><style>{`
   .joinbg .chip{display:flex;align-items:center;gap:14px;padding:18px 16px}
   .joinbg .chip span{flex:none;width:52px;height:52px;border-radius:50%;background:var(--soft);display:grid;place-items:center;font-size:28px}
   .joinbg .chip b{line-height:1.35}
   .joinbg .chip:hover span{background:var(--gold);color:var(--navy)}
  `}</style><div className="wrap"><h2 className="rv">Who can join?</h2><div className="grid">{join.map((t,i)=><div key={t} className="chip rv" style={{"--d":(i%4)*.1+"s"}}><span><Icon n={i%2?"people":"cap"}/></span><b>{t}</b></div>)}</div></div></section>
 <section className="wrap"><h2 className="rv">Why choose IOOM Global?</h2><div className="whys">{why.map((t,i)=><div key={t} className={"why rv "+(i%2?"right":"left")}><i>✓</i>{t}</div>)}</div></section>
 <section className="wrap"><Head k="What Our Learners Say" t="Learner Experiences"><div>{[["‹",2,"Previous"],["›",1,"Next"]].map(([c,n,l])=><button key={c} className="arrow" aria-label={l} onClick={()=>setR((r+n)%3)}>{c}</button>)}</div></Head>
  <div className="cols">{reviews.map((_,i)=>{const [q,n,j]=reviews[(i+r)%3];return <blockquote key={n+r} className="pop" style={{"--d":i*.15+"s"}}><p>“{q}”</p><b>{n}</b><small>{j}</small></blockquote>})}</div></section>
 <section id="blog" className="wrap"><Head k="Latest Insights" t="Articles & Updates"><Link className="btn blue" href="/blog">View All Articles →</Link></Head>
  <div className="cols">{articles.map(([t,d],i)=><article key={t} className="post rv" style={{"--d":i*.15+"s"}}><div><img src={img("a"+i)} alt=""/></div><h3>{t}</h3><small><Icon n="cal"/> {d}</small></article>)}</div></section>
 <section id="contact" className="cta"><div className="wrap two rv"><div><h2>Take the Next Step in Your Professional Journey</h2><p>Get course details, batch information and personalised guidance from our training team.</p></div>
  <form onSubmit={send}><input name="Name" placeholder="Your Name" required/><input name="Phone" type="tel" placeholder="Phone Number" required/><input name="Email" type="email" placeholder="Email Address" required/>
   <select name="Programme" defaultValue=""><option value="">Select Programmes</option>{programs.map(p=><option key={p[1]}>{p[1]}</option>)}</select><button className="btn">Enquire Now →</button></form></div></section>
 <footer><div className="wrap fgrid">
  <div><img className="flogo" src="/img/logo-new.webp" alt="IOOM Global" style={{background:"none",padding:0}}/><p>Practical Business &amp; Professional Training</p><p className="soc">{["in","ig","f","▶"].map(x=><a key={x} href="#">{x}</a>)}</p></div>
  <div><h3>Quick Links</h3>{nav.map(([t,h])=><Link key={t} href={h}>{t}</Link>)}<a href="#career">Corporate Training</a></div>
  <div className="fprog"><h3>Training Programmes</h3><div>{programs.map((p,n)=><a key={p[1]} href="#programs"><img src={img(p[3])} alt=""/>{p[1]}</a>)}</div></div></div>
 <div className="wrap bar"><span><Icon n="pin"/> IOOM Global – Institute of Own Management</span><a href={"tel:"+PHONE.replace(/ /g,"")}><Icon n="phone"/> {PHONE}</a><a href="mailto:info@ioomglobal.com"><Icon n="mail"/> info@ioomglobal.com</a><span><Icon n="globe"/> www.ioomglobal.com</span></div>
 <p className="dev">Developed by <a href={DEV.url}>{DEV.name}</a></p></footer>
 <div className="float">
  <a className="call" href={"tel:"+PHONE.replace(/ /g,"")} aria-label="Call Us"><Icon n="phone"/></a>
  <a className="wa" href={"https://wa.me/"+PHONE.replace(/\D/g,"")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5.1-1.3A10 10 0 1012 2zm5.7 14.1c-.2.7-1.4 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3 0-1.4.7-2.1 1-2.4.3-.3.6-.4.8-.4h.6c.2 0 .5-.1.7.5.3.6.9 2.2 1 2.4.1.2.1.4 0 .6-.1.2-.2.4-.4.6-.2.2-.3.4-.5.5-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.5 1.4 1.2 2.5 1.6 2.9 1.8.3.1.5.1.7-.1.2-.2.9-1 1.1-1.4.2-.3.5-.3.8-.2.3.1 2 .9 2.3 1.1.3.2.6.2.7.4.1.2.1.9-.1 1.6z"/></svg></a>
 </div>
 </>}
