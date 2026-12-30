"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {DEV,PHONE,programs} from "../../components/data";
import {COMMON_SECTIONS,COMMON_STATEMENT,PROGRAMMES} from "../../components/programmes-data";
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

/* PDF is drawn directly (real text, fixed A4 grid), so nothing shifts or gets cut between pages */
function buildPdf(JsPDF,p,logo){
 const doc=new JsPDF({unit:"mm",format:"a4"});
 const M=14,W=182,BOTTOM=278;
 const NAVY=[7,33,92],BLUE=[11,77,162],GOLD=[245,184,0],SOFT=[238,244,253],CREAM=[255,247,219],TEXT=[51,65,85];
 let y=0;

 const font=(size,color=TEXT,bold=false)=>{
  doc.setFont("helvetica",bold?"bold":"normal");
  doc.setFontSize(size);
  doc.setTextColor(...color);
 };
 const box=(x,top,w,h,color)=>{doc.setFillColor(...color);doc.rect(x,top,w,h,"F")};
 const wrap=(text,w,size,bold=false)=>{font(size,TEXT,bold);return doc.splitTextToSize(text,w)};
 const lines=(arr,x,top,lh)=>arr.forEach((l,i)=>doc.text(l,x,top+i*lh,{baseline:"top"}));
 const ensure=h=>{if(y+h>BOTTOM){doc.addPage();y=16}};
 const heading=(text,need)=>{
  ensure(11+need);
  box(M,y,1.4,6,GOLD);
  font(12.5,NAVY,true);
  doc.text(text,M+4,y+3.2,{baseline:"middle"});
  y+=10;
 };
 const para=(title,text)=>{
  const l=wrap(text,W,10);
  heading(title,l.length*5);
  font(10);
  lines(l,M,y,5);
  y+=l.length*5+6;
 };
 /* two equal columns; each row takes the height of its taller item */
 const columns=(items,inner)=>{
  const colW=(inner-8)/2,rows=[];
  for(let i=0;i<items.length;i+=2){
   const cells=items.slice(i,i+2).map(t=>wrap(t,colW-5,9.5));
   rows.push({cells,h:Math.max(...cells.map(c=>c.length))*4.5+2.2});
  }
  return {rows,colW,h:rows.reduce((a,r)=>a+r.h,0)};
 };
 const drawRow=(row,colW,x)=>{
  row.cells.forEach((cell,i)=>{
   const cx=x+i*(colW+8);
   doc.setFillColor(...BLUE);
   doc.circle(cx+1,y+1.8,.7,"F");
   font(9.5);
   lines(cell,cx+4,y,4.5);
  });
  y+=row.h;
 };

 /* header */
 box(0,0,210,30,NAVY);
 box(0,30,210,1.4,GOLD);
 if(logo){
  const h=20,w=h*logo.ratio;
  box(M,5,w+4,h,[255,255,255]);
  doc.addImage(logo.data,"JPEG",M+2,6,18*logo.ratio,18);
 }
 font(12,GOLD,true);
 doc.text("IOOM Global",196,12,{align:"right"});
 font(9,[255,255,255]);
 doc.text("Institute of Own Management",196,18,{align:"right"});
 doc.text("Practical Business & Professional Training",196,23,{align:"right"});

 /* title block */
 const title=wrap(p.title,W-10,19,true),tag=wrap(p.tagline,W-10,10.5);
 const th=15+title.length*8+tag.length*5+3;
 y=38;
 box(M,y,W,th,SOFT);
 font(8.5,BLUE,true);
 doc.text(`PROGRAMME ${p.num}   |   DURATION: ${p.duration.toUpperCase()}`,M+5,y+7);
 font(19,NAVY,true);
 lines(title,M+5,y+11,8);
 font(10.5,BLUE);
 lines(tag,M+5,y+12+title.length*8,5);
 y+=th+7;

 para("Course Overview",p.overview);
 para("Practical Training & Work Exposure",p.exposure);

 /* timeline: a month card is never split across pages */
 p.months.forEach((m,i)=>{
  const t=wrap(m.title,W-8,10.5,true),g=columns(m.topics,W-8);
  const headH=t.length*5+5;
  const h=headH+g.h+6;
  if(i===0)heading(`Course Timeline – ${p.duration}`,h);
  else ensure(h);
  doc.setDrawColor(219,229,245);
  doc.setLineWidth(.3);
  doc.rect(M,y,W,h);
  box(M,y,W,headH,SOFT);
  box(M,y,1.4,h,BLUE);
  font(10.5,NAVY,true);
  lines(t,M+5,y+2.7,5);
  const end=y+h;
  y+=headH+3;
  g.rows.forEach(r=>drawRow(r,g.colW,M+5));
  y=end+4;
 });
 y+=3;

 const o=columns(p.outcomes,W);
 heading("Learning Outcomes",o.h);
 o.rows.forEach(r=>drawRow(r,o.colW,M));
 y+=6;

 const callout=(label,text,fill,accent)=>{
  const l=wrap(text,W-12,10),h=l.length*5+14;
  ensure(h);
  box(M,y,W,h,fill);
  box(M,y,1.4,h,accent);
  font(11,NAVY,true);
  doc.text(label,M+6,y+7);
  font(10);
  lines(l,M+6,y+10,5);
  y+=h+5;
 };
 callout("Potential Career Opportunities",p.careers,CREAM,GOLD);
 if(p.note)callout("Programme Update Note",p.note,SOFT,BLUE);

 /* footer on every page */
 const total=doc.getNumberOfPages();
 for(let n=1;n<=total;n++){
  doc.setPage(n);
  box(0,283,210,14,NAVY);
  box(0,283,210,.8,GOLD);
  font(8,[255,255,255]);
  doc.text("3rd Floor, RV Trade Centre, Patturaikkal, Thrissur, Kerala 680022",M,289);
  doc.text(`${PHONE}  |  info@ioomglobal.com`,M,293.5);
  doc.text(`Page ${n} of ${total}`,196,291,{align:"right"});
 }
 return doc;
}

export default function ProgramsPage(){
 const [open,setOpen]=useState(false);
 const [drop,setDrop]=useState(false);
 const [active,setActive]=useState(null);
 const [downloading,setDownloading]=useState(false);
 const [failed,setFailed]=useState(false);

 useEffect(()=>{
  setFailed(false);
  if(!active)return;
  const esc=e=>{if(e.key==="Escape")setActive(null)};
  const prev=document.body.style.overflow;
  document.body.style.overflow="hidden";
  window.addEventListener("keydown",esc);
  return()=>{document.body.style.overflow=prev;window.removeEventListener("keydown",esc)};
 },[active]);

 const loadJsPdf=()=>new Promise((res,rej)=>{
  if(window.jspdf)return res(window.jspdf.jsPDF);
  const sc=document.createElement("script");
  sc.src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
  sc.onload=()=>res(window.jspdf.jsPDF);
  sc.onerror=()=>{sc.remove();rej(new Error("jsPDF load failed"))};
  document.head.appendChild(sc);
 });

 const loadLogo=()=>new Promise(res=>{
  const im=new Image();
  im.onload=()=>{
   const c=document.createElement("canvas");
   c.width=600;
   c.height=Math.round(600*im.height/im.width);
   const x=c.getContext("2d");
   x.fillStyle="#fff";
   x.fillRect(0,0,c.width,c.height);
   x.drawImage(im,0,0,c.width,c.height);
   res({data:c.toDataURL("image/jpeg",.95),ratio:c.width/c.height});
  };
  im.onerror=()=>res(null);
  im.src="/img/logo-new.webp";
 });

 const downloadDetails=async p=>{
  if(downloading)return;
  setDownloading(true);
  try{
   const [JsPDF,logo]=await Promise.all([loadJsPdf(),loadLogo()]);
   buildPdf(JsPDF,p,logo).save(`${p.id}-course-details.pdf`);
  }catch(err){
   console.error(err);
   setFailed(true);
  }finally{
   setDownloading(false);
  }
 };

 useEffect(()=>{
  const o=new IntersectionObserver(es=>es.forEach(e=>{
   if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}
  }),{threshold:.1});
  document.querySelectorAll(".rv").forEach(e=>o.observe(e));
  return()=>o.disconnect();
 },[]);

 useEffect(()=>{
  const h=window.location.hash.replace("#","");
  if(h){
   const found=PROGRAMMES.find(p=>p.id===h);
   if(found)setActive(found);
  }
 },[]);

 return <>
  <header>
   <Link href="/"><img src="/img/logo-new.webp" alt="IOOM Global"/></Link>
   <button className="menu" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>☰</button>
   <nav className={open?"open":""}>
    {nav.map(([t,h])=>h==="/programs"?(
     <div key={t} className={"pr-drop"+(drop?" open":"")} onMouseEnter={()=>setDrop(true)} onMouseLeave={()=>setDrop(false)}>
      <div className="pr-drop-btn">
       <Link href={h} className="act" onClick={()=>setOpen(false)}>{t}</Link>
       <button type="button" aria-label="Toggle programmes menu" onClick={()=>setDrop(!drop)}>▾</button>
      </div>
      <div className="pr-drop-menu">
       {PROGRAMMES.map(p=>(
        <button key={p.id} type="button" onClick={()=>{setActive(p);setDrop(false);setOpen(false)}}>
         <span><Icon n={p.icon}/></span>
         {p.title}
        </button>
       ))}
      </div>
     </div>
    ):(
     <Link key={t} href={h} onClick={()=>setOpen(false)}>{t}</Link>
    ))}
    <Link className="btn blue" href="/contact" onClick={()=>setOpen(false)}>Enquire Now</Link>
   </nav>
  </header>

  <section className="pr-hero">
   <div className="wrap pr-hero-in">
    <h1>Training Programmes</h1>
    <div className="pr-bc" aria-label="Breadcrumb">
     <Link href="/">Home</Link>
     <span>/</span>
     <b>Training Programmes</b>
    </div>
   </div>
  </section>

  <section className="wrap pr-intro">
   <div className="pr-stmt rv">
    <span className="pr-dur-pill">Duration: 3 Months</span>
    <p>{COMMON_STATEMENT}</p>
   </div>
  </section>

  <section className="wrap pr-sec">
   <div className="pr-grid">
    {PROGRAMMES.map((p,i)=>(
     <article key={p.id} id={p.id} className="pr-card rv" style={{"--d":((i%2)*.1)+"s"}}>
      <div className="pr-pic">
       <img src={img(p.pic)} alt={p.title}/>
       <span className="pr-num">{p.num}</span>
       <span className="pr-dur"><Icon n="cal"/> {p.duration}</span>
      </div>
      <div className="pr-body">
       <div className="pr-head">
        <span className="pr-ic"><Icon n={p.icon}/></span>
        <div>
         <h2>{p.title}</h2>
         <p className="pr-tag">{p.tagline}</p>
        </div>
       </div>
       <p className="pr-ov">{p.overview}</p>
       <div className="pr-acts">
        <button type="button" className="btn blue" onClick={()=>setActive(p)}>Read More →</button>
        <Link className="pr-enq" href="/contact">Enquire Now</Link>
       </div>
      </div>
     </article>
    ))}
   </div>
  </section>

  <section className="pr-common">
   <div className="wrap">
    <div className="pr-chead rv">
     <h4>Programme Information</h4>
     <h2>Learning Experience &amp; Support</h2>
    </div>
    <div className="cols">
     {COMMON_SECTIONS.map(([title,text],i)=>(
      <article key={title} className="pr-ccard rv" style={{"--d":(i*.12)+"s"}}>
       <h3>{title}</h3>
       <p>{text}</p>
      </article>
     ))}
    </div>
   </div>
  </section>

  {active&&(
   <div className="pr-modal" role="dialog" aria-modal="true" aria-label={active.title} onClick={()=>setActive(null)}>
    <div className="pr-modal-box" onClick={e=>e.stopPropagation()}>
     <button type="button" className="pr-close" aria-label="Close" onClick={()=>setActive(null)}>✕</button>
     <div className="pr-scroll" key={active.id}>
      <div className="pr-mhero">
       <img src={img(active.pic)} alt={active.title}/>
       <div className="pr-mhero-ov">
        <div className="pr-pills">
         <span>Programme {active.num}</span>
         <span><Icon n="cal"/> {active.duration}</span>
        </div>
        <h2>{active.title}</h2>
        <p>{active.tagline}</p>
       </div>
      </div>
      <div className="pr-min">
       <div className="pr-two">
        <div className="pr-info">
         <h3>Course Overview</h3>
         <p>{active.overview}</p>
        </div>
        <div className="pr-info">
         <h3>Practical Training &amp; Work Exposure</h3>
         <p>{active.exposure}</p>
        </div>
       </div>

       <div className="pr-mblock">
        <h3>Course Timeline – {active.duration}</h3>
        <div className="pr-months">
         {active.months.map(m=>(
          <div key={m.title} className="pr-month">
           <h4>{m.title}</h4>
           <ul>{m.topics.map(t=><li key={t}>{t}</li>)}</ul>
          </div>
         ))}
        </div>
       </div>

       <div className="pr-mblock">
        <h3>Learning Outcomes</h3>
        <ul className="pr-outcomes">{active.outcomes.map(o=><li key={o}>{o}</li>)}</ul>
       </div>

       <div className="pr-careers">
        <h3>Potential Career Opportunities</h3>
        <p>{active.careers}</p>
       </div>

       {active.note&&(
        <div className="pr-note">
         <b>Programme Update Note:</b> {active.note}
        </div>
       )}
      </div>
     </div>
     <div className="pr-mcta">
      {failed&&<p role="alert">Could not create the PDF. Please check your connection and try again.</p>}
      <Link className="btn" href="/contact">Enquire Now →</Link>
      <button type="button" className="btn blue" disabled={downloading} onClick={()=>{setFailed(false);downloadDetails(active)}}>{downloading?"Generating PDF...":"Download PDF ↓"}</button>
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
     <div>{programs.map(p=><Link key={p[1]} href="/programs"><img src={img(p[3])} alt=""/>{p[1]}</Link>)}</div>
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
   .pr-drop{position:relative}
   .pr-drop-btn{display:flex;align-items:center;gap:4px}
   .pr-drop-btn button{background:none;border:0;font:inherit;cursor:pointer;color:var(--navy);padding:0 2px}
   .pr-drop-menu{position:absolute;top:100%;left:0;min-width:290px;background:#fff;border-radius:14px;padding:8px;box-shadow:0 16px 40px #07215c26;border:1px solid #dbe5f5;display:none;flex-direction:column;gap:2px;z-index:30}
   .pr-drop.open .pr-drop-menu{display:flex}
   .pr-drop-menu button{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:none;border:0;padding:9px 12px;border-radius:10px;font:inherit;font-size:.88rem;font-weight:600;color:var(--navy);cursor:pointer;transition:.2s}
   .pr-drop-menu button span{color:var(--blue);font-size:17px;display:grid;place-items:center}
   .pr-drop-menu button:hover{background:var(--soft);color:var(--blue)}

   .pr-hero{position:relative;background:linear-gradient(120deg,#0b4da2b8,#2563eba3),url("/img/hero1.webp") center 25%/cover no-repeat;color:#fff;min-height:clamp(220px,26vw,360px);display:flex;align-items:center;padding:48px 0;overflow:hidden}
   .pr-hero-in{position:relative;z-index:2;text-align:center;padding:12px 20px;animation:up .6s both}
   .pr-hero h1{margin:0 0 8px;font-size:clamp(1.8rem,3.6vw,2.6rem)}
   .pr-bc{display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border-radius:99px;background:#ffffff1f;border:1px solid #ffffff38;font-size:.92rem}
   .pr-bc a{color:#fff;opacity:.9;transition:.2s}.pr-bc a:hover{color:var(--gold);opacity:1}
   .pr-bc span{opacity:.7}.pr-bc b{color:var(--gold);font-weight:700}

   .pr-intro{padding-bottom:12px}
   .pr-stmt{background:var(--soft);border-left:5px solid var(--gold);border-radius:16px;padding:22px 26px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px}
   .pr-stmt p{flex:1;min-width:260px;color:var(--navy);font-weight:500}
   .pr-dur-pill{background:var(--navy);color:var(--gold);padding:7px 16px;border-radius:99px;font-size:.86rem;font-weight:700;white-space:nowrap}

   .pr-sec{padding-top:16px;padding-bottom:48px}
   .pr-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
   .pr-card{background:#fff;border-radius:18px;overflow:hidden;border:1px solid #dbe5f5;box-shadow:0 8px 24px #07215c10;display:flex;flex-direction:column;transition:transform .35s,box-shadow .35s,border-color .35s}
   .pr-card:hover{transform:translateY(-6px);border-color:var(--gold);box-shadow:0 18px 38px #07215c20}
   .pr-pic{position:relative;height:150px;overflow:hidden}
   .pr-pic img{width:100%;height:100%;object-fit:cover;transition:transform .6s}
   .pr-card:hover .pr-pic img{transform:scale(1.07)}
   .pr-num{position:absolute;top:10px;left:10px;width:34px;height:34px;border-radius:10px;background:var(--navy);color:var(--gold);font-size:.86rem;font-weight:800;display:grid;place-items:center;box-shadow:0 4px 12px #0004}
   .pr-dur{position:absolute;top:10px;right:10px;padding:4px 10px;border-radius:99px;background:#fff;color:var(--navy);font-size:.76rem;font-weight:700;display:inline-flex;align-items:center;gap:5px;box-shadow:0 4px 12px #0003}
   .pr-dur .ic{color:var(--blue)}

   .pr-body{padding:18px;display:flex;flex-direction:column;flex:1;gap:10px}
   .pr-head{display:flex;align-items:flex-start;gap:12px}
   .pr-ic{flex:none;width:42px;height:42px;border-radius:12px;background:var(--soft);color:var(--blue);display:grid;place-items:center;font-size:21px;transition:.35s}
   .pr-card:hover .pr-ic{background:var(--blue);color:var(--gold);transform:rotate(-6deg)}
   .pr-head h2{margin:0 0 3px;font-size:1.06rem;line-height:1.3;color:var(--navy)}
   .pr-tag{font-size:.82rem;color:var(--blue);font-weight:600;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
   .pr-ov{color:#475569;font-size:.86rem;line-height:1.48;flex:1;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
   .pr-acts{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:10px;border-top:1px solid #eef4fd}
   .pr-acts .btn{padding:8px 16px;font-size:.88rem}
   .pr-enq{font-weight:700;color:var(--navy);font-size:.86rem}.pr-enq:hover{color:var(--blue);text-decoration:underline}

   .pr-common{background:var(--soft);padding:16px 0}
   .pr-chead{text-align:center;margin-bottom:28px}
   .pr-ccard{background:#fff;padding:26px 24px;border-radius:18px;border-top:4px solid var(--blue);box-shadow:0 10px 26px #07215c10}
   .pr-ccard h3{color:var(--navy);margin-bottom:8px}
   .pr-ccard p{color:#475569;font-size:.94rem}

   .pr-modal{position:fixed;inset:0;z-index:50;background:#04163fb8;backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:20px;animation:fade .25s}
   .pr-modal-box{position:relative;display:flex;flex-direction:column;background:#fff;max-width:940px;width:100%;max-height:calc(100vh - 40px);max-height:calc(100dvh - 40px);overflow:hidden;border-radius:20px;box-shadow:0 24px 64px #0007;animation:up .35s}
   .pr-scroll{overflow-y:auto;min-height:0;overscroll-behavior:contain}
   .pr-close{position:absolute;top:14px;right:14px;z-index:3;width:40px;height:40px;border-radius:50%;border:0;background:#fff;color:var(--navy);font-size:18px;font-weight:700;cursor:pointer;box-shadow:0 4px 14px #0005}
   .pr-mhero{position:relative;display:grid;min-height:240px}
   .pr-mhero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
   .pr-mhero-ov{position:relative;background:linear-gradient(180deg,#07215c66,#07215cf0);color:#fff;padding:64px 32px 24px;display:flex;flex-direction:column;justify-content:flex-end;gap:8px}
   .pr-pills{display:flex;flex-wrap:wrap;gap:8px}
   .pr-pills span{display:inline-flex;align-items:center;gap:6px;background:var(--gold);color:var(--navy);padding:3px 12px;border-radius:99px;font-size:.78rem;font-weight:700}
   .pr-mhero-ov h2{color:#fff;margin:0;font-size:clamp(1.45rem,3vw,2.1rem)}
   .pr-mhero-ov p{opacity:.92;font-size:.96rem;line-height:1.5;max-width:640px}

   .pr-min{padding:28px 32px;display:flex;flex-direction:column;gap:28px}
   .pr-two{display:grid;grid-template-columns:1fr 1fr;gap:16px}
   .pr-info{border:1px solid #dbe5f5;border-top:4px solid var(--blue);border-radius:14px;padding:18px 20px}
   .pr-info h3,.pr-careers h3{color:var(--navy);font-size:1.02rem;margin-bottom:8px}
   .pr-info p{color:#334155;font-size:.93rem}
   .pr-mblock>h3{color:var(--navy);font-size:1.16rem;margin-bottom:14px;padding-left:12px;border-left:5px solid var(--gold)}
   .pr-months{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
   .pr-month{background:var(--soft);padding:16px;border-radius:14px;border-top:4px solid var(--blue)}
   .pr-month h4{color:var(--navy);font-size:.95rem;line-height:1.4;margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid #c9d9f2}
   .pr-month li{font-size:.86rem;color:#334155;padding-left:14px;position:relative;margin-bottom:7px;line-height:1.45}
   .pr-month li:before{content:"•";position:absolute;left:0;color:var(--blue);font-weight:700}
   .pr-outcomes{display:grid;grid-template-columns:1fr 1fr;gap:10px 24px}
   .pr-outcomes li{padding-left:24px;position:relative;color:#334155;font-size:.93rem;line-height:1.5}
   .pr-outcomes li:before{content:"✓";position:absolute;left:0;color:var(--blue);font-weight:800}
   .pr-careers{background:#fff7db;padding:18px 20px;border-radius:14px;border-left:5px solid var(--gold)}
   .pr-careers p{color:#1e293b;font-size:.93rem}
   .pr-note{background:var(--soft);padding:14px 18px;border-radius:12px;border-left:5px solid var(--blue);font-size:.9rem;color:#1e293b}
   .pr-mcta{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:12px;padding:14px 32px;border-top:1px solid #dbe5f5;background:#fff}
   .pr-mcta p{width:100%;color:#b42318;font-size:.86rem;text-align:right}
   .pr-mcta .btn{padding:9px 20px;font-size:.92rem;text-align:center}
   @keyframes fade{from{opacity:0}}

   @media(max-width:1000px){
    .pr-grid{grid-template-columns:1fr 1fr}
    .pr-months,.pr-outcomes,.pr-two{grid-template-columns:1fr}
    .pr-drop{width:100%;text-align:center}
    .pr-drop-btn{justify-content:center}
    .pr-drop-menu{position:static;box-shadow:none;border:0;background:var(--soft);margin-top:8px}
   }
   @media(max-width:600px){
    .pr-hero{padding:28px 0}
    .pr-grid{grid-template-columns:1fr}
    .pr-pic{height:170px}
    .pr-modal{padding:0}
    .pr-modal-box{height:100%;max-height:100%;border-radius:0}
    .pr-mhero{min-height:210px}
    .pr-mhero-ov{padding:60px 18px 18px}
    .pr-min{padding:20px 16px;gap:22px}
    .pr-mcta{padding:12px 16px;gap:10px}
    .pr-mcta .btn{flex:1;padding:9px 8px;font-size:.86rem}
   }
  `}</style>
 </>;
}
