import Shell from "../../components/shell";
import Icon from "../../components/icons";
import {PHONE,join} from "../../components/data";
import {COMMON_STATEMENT,PROGRAMMES} from "../../components/programmes-data";
import AdmissionForm from "./form";
import "./admissions.css";
export const metadata={title:"Admissions | IOOM Global",description:"Admissions for IOOM Global practical business and professional training programmes."};

const FLOATS=[["layers","Training Programmes",PROGRAMMES.length+" programmes"],["cal","Duration","3 Months"],["laptop","Learning options","Classroom and online"]];

const CARDS=[["cal","Duration","3 Months"],["layers","Training Programmes",PROGRAMMES.length+" programmes"],["laptop","Learning options","Classroom and online"],["target","Career support","Career guidance and interview preparation"],["phone","Enquiry phone",PHONE]];

export default function Page(){return <Shell act="/admissions">
<div className="ad">
 <section className="ad-hero">
  <div className="ad-wrap ad-hero-in">
   <div className="ad-copy">
    <h1>Admissions</h1>
    <p className="ad-sub">Learn. Practise. Apply. Get Job-Ready.</p>
    <p>Practical Business &amp; Professional Training</p>
    <div className="ad-btns"><a className="btn" href="#apply">Apply Now</a><a className="btn line" href={"tel:"+PHONE.replace(/ /g,"")}>{PHONE}</a></div>
   </div>
   <div className="ad-art">
    <div className="ad-photo"><img src="/img/hero3.webp" alt="IOOM Global learner in a training classroom"/></div>
    {FLOATS.map(([i,k,v],n)=><div key={k} className={"ad-float ad-f"+n}><span><Icon n={i}/></span><p><b>{k}</b>{v}</p></div>)}
   </div>
  </div>
 </section>

 <div className="ad-ticker" aria-hidden="true"><div>{[0,1].map(n=><span key={n}>{["Practical Business & Professional Training","Classroom Training","Online Training","Corporate Training"].map(t=><i key={t}>{t}</i>)}</span>)}</div></div>

 <section className="ad-wrap ad-sec">
  <h2 className="rv">Admission information</h2>
  <div className="ad-cards">{CARDS.map(([i,k,v],n)=><div key={k} className="ad-card rv" style={{"--d":n*.12+"s"}}><span><Icon n={i}/></span><h3>{k}</h3><p>{v}</p></div>)}</div>
 </section>

 <section className="ad-dark"><div className="ad-wrap ad-sec ad-two">
  <div className="rv left"><h2>Who Can Join?</h2><div className="ad-entry"><p>{COMMON_STATEMENT}</p></div></div>
  <ul>{join.map((t,n)=><li key={t} className="ad-row rv right" style={{"--d":n*.08+"s"}}><span><Icon n="cap"/></span>{t}</li>)}</ul>
 </div></section>

 <section id="apply" className="ad-apply"><div className="ad-wrap ad-sec">
  <h2 className="rv">Admission Enquiry</h2>
  <AdmissionForm/>
 </div></section>
</div>
</Shell>}
