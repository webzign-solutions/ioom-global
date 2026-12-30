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

const posts=[
 {
  id:"uae-corporate-tax",
  title:"UAE Corporate Tax – Key Essentials for Businesses",
  date:"12 Dec 2025",
  cat:"UAE Taxation",
  read:"4 min read",
  pic:"a0",
  excerpt:"An overview of UAE Corporate Tax registration, taxable income computation, accounting profit adjustments and record-keeping essentials.",
  body:[
   "With the introduction of UAE Corporate Tax, businesses operating in the Emirates need structured financial records and clear tax compliance processes. Understanding how accounting profit connects to taxable income is now a core skill for finance and accounts professionals.",
   "Key areas include Corporate Tax registration and filing obligations, identifying exempt income and relief provisions, distinguishing deductible from non-deductible expenditure, and maintaining accurate supporting documentation.",
   "At IOOM Global, learners practise UAE VAT, Corporate Tax computations and return preparation workflows using realistic business scenarios so they are prepared for workplace compliance."
  ]
 },
 {
  id:"role-of-mis",
  title:"The Role of MIS in Effective Business Management",
  date:"05 Dec 2025",
  cat:"Finance & MIS",
  read:"3 min read",
  pic:"a1",
  excerpt:"How Management Information Systems (MIS) turn daily accounting and operational data into clear dashboards for business decisions.",
  body:[
   "Recording transactions accurately is only the first step in business accounting. Management teams rely on timely MIS reports to monitor cash flow, working capital, departmental budgets and operational KPIs.",
   "Well-structured monthly MIS combines profit and loss summaries, receivables and payables ageing, cost monitoring and variance analysis in a format decision-makers can act on quickly.",
   "Through our Accounts & Finance and Business Management programmes, students learn how to prepare supporting schedules, financial ratios and management dashboards."
  ]
 },
 {
  id:"practical-training-career",
  title:"How Practical Training Improves Your Career Opportunities",
  date:"28 Nov 2025",
  cat:"Career & Skills",
  read:"4 min read",
  pic:"a2",
  excerpt:"Why hands-on exposure to real business documents, reconciliations and workplace workflows builds confidence beyond textbooks.",
  body:[
   "Many graduates know accounting or management theory from textbooks, yet feel unsure when asked to handle bank reconciliations, supplier ledgers, purchase orders or audit checklists on the job.",
   "Practical training bridges this gap by letting learners work through sample business transactions, software demonstrations, SOPs and simulated case studies.",
   "Combined with CV guidance, interview preparation and workplace communication practice, practical exposure helps learners step into interviews with genuine confidence."
  ]
 },
 {
  id:"uae-e-invoicing",
  title:"Understanding UAE E-Invoicing & the Five-Corner Model",
  date:"20 Nov 2025",
  cat:"UAE Taxation",
  read:"5 min read",
  pic:"p2",
  excerpt:"How structured electronic invoices differ from ordinary PDFs, and what Accredited Service Providers (ASPs) mean for businesses.",
  body:[
   "Under the UAE Electronic Invoicing framework, an e-Invoice is structured invoice data exchanged electronically and reported according to official standards — not simply a PDF, scanned copy or emailed document.",
   "The Peppol-based five-corner model connects suppliers, buyers, Accredited Service Providers (ASPs) and authorities, requiring clean invoice data fields, validation and accounting system readiness.",
   "Staying updated with official UAE Ministry of Finance and FTA guidance helps finance professionals support smooth business onboarding and compliance."
  ]
 },
 {
  id:"internal-controls-audit",
  title:"Internal Controls & Audit Documentation in Modern Businesses",
  date:"14 Nov 2025",
  cat:"Business & Audit",
  read:"4 min read",
  pic:"p1",
  excerpt:"A practical look at vouching, verification, risk assessment and working papers in internal and financial audit support.",
  body:[
   "Strong internal controls protect an organisation's assets, reduce errors and ensure reliable financial reporting. Audit teams verify these controls through structured planning, sampling and evidence collection.",
   "Routine audit support involves reviewing sales and purchase documents, verifying cash and bank reconciliations, checking inventory and fixed asset registers, and documenting clear observations.",
   "Practising audit checklists and working paper formats prepares learners to contribute effectively to audit and compliance teams."
  ]
 },
 {
  id:"bridging-accounting-skills",
  title:"Bridging Textbook Knowledge and Workplace Accounting Skills",
  date:"06 Nov 2025",
  cat:"Career & Skills",
  read:"3 min read",
  pic:"learn",
  excerpt:"From double-entry fundamentals to month-end closing, Excel schedules and accounting software workflows.",
  body:[
   "Moving from academic study to an accounts desk requires familiarity with end-to-end monthly cycles: recording sales and expenses, reconciling customer and supplier ledgers, and handling accruals, prepayments and depreciation.",
   "Proficiency in Excel and accounting software such as Tally or Zoho, alongside clear documentation habits, makes day-to-day finance operations accurate and dependable.",
   "IOOM Global's practical learning approach focuses on these exact workplace routines."
  ]
 }
];

const cats=["All","UAE Taxation","Finance & MIS","Career & Skills","Business & Audit"];

export default function BlogPage(){
 const [open,setOpen]=useState(false);
 const [cat,setCat]=useState("All");
 const [active,setActive]=useState(null);

 const list=cat==="All"?posts:posts.filter(p=>p.cat===cat);

 useEffect(()=>{
  const o=new IntersectionObserver(es=>es.forEach(e=>{
   if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}
  }),{threshold:.1});
  document.querySelectorAll(".rv").forEach(e=>o.observe(e));
  return()=>o.disconnect();
 },[cat]);

 return <>
  <header>
   <Link href="/"><img src="/img/logo-new.webp" alt="IOOM Global"/></Link>
   <button className="menu" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>☰</button>
   <nav className={open?"open":""}>
    {nav.map(([t,h])=><Link key={t} href={h} className={h==="/blog"?"act":""} onClick={()=>setOpen(false)}>{t}</Link>)}
    <Link className="btn blue" href="/contact" onClick={()=>setOpen(false)}>Enquire Now</Link>
   </nav>
  </header>

  <section className="bl-hero">
   <div className="wrap bl-hero-in">
    <h1>Blog</h1>
    <div className="bl-bc" aria-label="Breadcrumb">
     <Link href="/">Home</Link>
     <span>/</span>
     <b>Blog</b>
    </div>
   </div>
  </section>

  <section className="wrap bl-main">
   <div className="bl-bar rv">
    <div className="bl-tabs" role="tablist" aria-label="Filter articles">
     {cats.map(c=>(
      <button key={c} className={cat===c?"on":""} onClick={()=>setCat(c)}>{c}</button>
     ))}
    </div>
    <span className="bl-count">{list.length} {list.length===1?"Article":"Articles"}</span>
   </div>

   <div className="bl-list">
    {list.map((p,i)=>(
     <article key={p.id} className="bl-row rv" style={{"--d":((i%4)*.08)+"s"}} onClick={()=>setActive(p)}>
      <div className="bl-row-pic">
       <img src={img(p.pic)} alt={p.title}/>
       <span className="bl-tag">{p.cat}</span>
      </div>
      <div className="bl-row-body">
       <div className="bl-meta">
        <span><Icon n="cal"/> {p.date}</span>
       </div>
       <h2>{p.title}</h2>
       <p>{p.excerpt}</p>
       <button className="bl-more" type="button" onClick={e=>{e.stopPropagation();setActive(p)}}>Read Article <i>→</i></button>
      </div>
     </article>
    ))}
   </div>
  </section>

  {active&&(
   <div className="bl-modal" role="dialog" aria-modal="true" onClick={()=>setActive(null)}>
    <div className="bl-modal-box" onClick={e=>e.stopPropagation()}>
     <button className="bl-close" aria-label="Close" onClick={()=>setActive(null)}>✕</button>
     <img src={img(active.pic)} alt={active.title}/>
     <div className="bl-modal-in">
      <div className="bl-meta">
       <span className="bl-pill">{active.cat}</span>
       <span><Icon n="cal"/> {active.date}</span>
      </div>
      <h2>{active.title}</h2>
      {active.body.map((para,i)=><p key={i}>{para}</p>)}
      <div className="bl-modal-cta">
       <Link className="btn" href="/contact">Enquire About Programmes →</Link>
       <Link className="btn blue" href="/#programs">Explore Programmes</Link>
      </div>
     </div>
    </div>
   </div>
  )}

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
   .bl-hero{position:relative;background:linear-gradient(120deg,#0b4da2b8,#2563eba3),url("/img/hero1.webp") center 25%/cover no-repeat;color:#fff;min-height:clamp(220px,26vw,360px);display:flex;align-items:center;padding:48px 0;overflow:hidden}
   .bl-hero-in{position:relative;z-index:2;text-align:center;padding:12px 20px;animation:up .6s both}
   .bl-hero h1{margin:0 0 8px;font-size:clamp(1.8rem,3.6vw,2.6rem)}
   .bl-bc{display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border-radius:99px;background:#ffffff1f;border:1px solid #ffffff38;font-size:.92rem}
   .bl-bc a{color:#fff;opacity:.9;transition:.2s}.bl-bc a:hover{color:var(--gold);opacity:1}
   .bl-bc span{opacity:.7}.bl-bc b{color:var(--gold);font-weight:700}

   .bl-main{padding-top:34px;padding-bottom:56px}
   .bl-bar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;margin-bottom:28px;padding-bottom:18px;border-bottom:1px solid #dbe5f5}
   .bl-count{font-size:.88rem;font-weight:700;color:var(--blue);background:var(--soft);padding:6px 14px;border-radius:99px}
   .bl-tabs{display:flex;flex-wrap:wrap;gap:8px}
   .bl-tabs button{padding:8px 16px;border-radius:99px;border:1px solid #cbd5e1;background:#fff;color:var(--navy);font:inherit;font-size:.88rem;font-weight:600;cursor:pointer;transition:.25s}
   .bl-tabs button:hover{border-color:var(--blue);color:var(--blue)}
   .bl-tabs button.on{background:var(--navy);border-color:var(--navy);color:var(--gold);box-shadow:0 6px 16px #07215c26}

   .bl-list{display:grid;grid-template-columns:1fr 1fr;gap:22px}
   .bl-row{display:grid;grid-template-columns:200px 1fr;height:215px;background:#fff;border-radius:20px;overflow:hidden;border:1px solid #dbe5f5;box-shadow:0 10px 26px #07215c10;cursor:pointer;transition:transform .35s,box-shadow .35s,border-color .35s}
   .bl-row:hover{transform:translateY(-6px);border-color:var(--gold);box-shadow:0 20px 44px #07215c22}
   .bl-row-pic{position:relative;height:100%;overflow:hidden}
   .bl-row-pic img{width:100%;height:100%;object-fit:cover;transition:transform .6s}
   .bl-row:hover .bl-row-pic img{transform:scale(1.08)}
   .bl-tag{position:absolute;top:12px;left:12px;padding:5px 12px;border-radius:99px;background:var(--navy);color:var(--gold);font-size:.74rem;font-weight:700;letter-spacing:.03em;box-shadow:0 4px 12px #0003}

   .bl-row-body{padding:18px 22px;display:flex;flex-direction:column;justify-content:center;gap:8px;min-width:0}
   .bl-meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:.8rem;color:#64748b;font-weight:600}
   .bl-meta .ic{color:var(--blue)}
   .bl-row-body h2{margin:0;font-size:1.08rem;line-height:1.3;color:var(--navy);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
   .bl-row-body p{color:#475569;font-size:.88rem;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
   .bl-more{align-self:flex-start;background:none;border:0;color:var(--blue);font:inherit;font-size:.92rem;font-weight:700;cursor:pointer;padding:4px 0;display:inline-flex;align-items:center;gap:6px;transition:.25s}
   .bl-more i{font-style:normal;transition:transform .25s}
   .bl-row:hover .bl-more i{transform:translateX(5px)}

   .bl-modal{position:fixed;inset:0;z-index:50;background:#04163fb3;backdrop-filter:blur(4px);display:grid;place-items:center;padding:20px;animation:fade .25s}
   .bl-modal-box{position:relative;background:#fff;max-width:720px;width:100%;max-height:90vh;overflow:auto;border-radius:22px;box-shadow:0 24px 60px #0006;animation:up .35s}
   .bl-modal-box>img{width:100%;height:260px;object-fit:cover}
   .bl-modal-in{padding:26px 28px 30px;display:flex;flex-direction:column;gap:14px}
   .bl-modal-in h2{margin-bottom:0}
   .bl-modal-in p{color:#334155;line-height:1.7}
   .bl-pill{padding:4px 12px;border-radius:99px;background:var(--soft);color:var(--blue);font-weight:700}
   .bl-modal-cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:8px}
   .bl-close{position:sticky;top:12px;float:right;margin:12px 12px -48px 0;z-index:2;width:38px;height:38px;border-radius:50%;border:0;background:#fff;color:var(--navy);font-size:18px;font-weight:700;cursor:pointer;box-shadow:0 4px 14px #0004}
   @keyframes fade{from{opacity:0}}

   @media(max-width:1000px){
    .bl-list{grid-template-columns:1fr}
   }
   @media(max-width:640px){
    .bl-hero{padding:28px 0}
    .bl-row{grid-template-columns:1fr;height:auto}
    .bl-row-pic{min-height:190px;height:190px}
    .bl-row-body{padding:20px 18px}
    .bl-modal-box>img{height:190px}
    .bl-modal-in{padding:20px 18px 24px}
   }
  `}</style>
 </>;
}
