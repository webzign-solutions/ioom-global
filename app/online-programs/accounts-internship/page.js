import Shell from "../../../components/shell";
import Icon from "../../../components/icons";
import * as d from "../../../components/online-data";
import "./internship.css";
export const metadata={title:"Online Accounts Internship Programme | IOOM Global",description:"Build practical bookkeeping, accounting software, Excel, reconciliation and financial reporting skills through IOOM Global's three-month online Accounts Internship Programme."};

const Enq=({children="Enquire Now",c=""})=><a className={"btn "+c} href={d.wa()} target="_blank" rel="noopener noreferrer">{children}</a>;
const Title=({children})=><h2 className="ai-title rv">{children}</h2>;
const Ticks=({items})=><ul className="ai-ticks">{items.map(t=><li key={t}>{t}</li>)}</ul>;
const GAIN_ICONS=["layers","invoice","people","bank","bars","laptop","cal","growth","target"];
const WHO_ICONS=["cap","case","growth","calc","coins"];
const STEPS=[["people","Attendance"],["invoice","Weekly practical assignments"],["laptop","Software exercises"],["cal","Monthly assessments"],["target","Final accounting project"],["ribbon","Internship Completion Certificate"]];
const LINKS=[["overview","Programme overview"],["curriculum","Curriculum"],["practical","Practical learning"],["enrol","Who should enrol"],["admissions","Fee and admissions"]];

export default function Page(){return <Shell act="/online-programs">
<div className="ai">
 <section className="ai-hero">
  <div className="ai-hero-copy">
   <span className="ai-pill"><Icon n="laptop"/> Online Programme</span>
   <h1>Accounts Internship Programme (Online)</h1>
   <p className="ai-sub">Learn Accounting Practically – Anytime, Anywhere</p>
   <p>Build practical accounting skills through a structured three-month online internship programme designed for graduates, freshers and aspiring accounting professionals. Learn bookkeeping, accounting software, Excel, reconciliations and financial reporting through live interactive sessions, guided assignments and mentor support.</p>
   <Enq/>
   <small>Admissions open for the upcoming online batch. Limited seats available.</small>
  </div>
  <img src="/img/hero2.webp" alt="IOOM Global online accounts internship learner attending practical accounting training on a laptop."/>
 </section>

 <div className="ai-facts">{d.FACTS.map(([i,k,v])=><div key={k}><span><Icon n={i}/></span><h3>{k}</h3><p>{v}</p></div>)}</div>
 <nav className="ai-jump" aria-label="On this page">{LINKS.map(([h,t])=><a key={h} href={"#"+h}>{t}</a>)}</nav>

 <section id="overview" className="ai-sec">
  <Title>Programme overview</Title>
  <div className="ai-over">
   <div className="rv"><p className="ai-lead">{d.OVERVIEW[0]}</p>{d.OVERVIEW.slice(1).map(t=><p key={t}>{t}</p>)}</div>
   <div className="ai-pic rv"><img src="/img/p0.webp" alt=""/></div>
  </div>
  <div className="ai-cols3">{d.MORE.map(([k,v],i)=><div key={k} className="ai-card rv"><span className="ai-ic"><Icon n={["cap","laptop","people"][i]}/></span><h3>{k}</h3><p>{v}</p></div>)}</div>
 </section>

 <section className="ai-band"><div className="ai-sec">
  <Title>What you will gain</Title>
  <ul className="ai-cols3">{d.GAINS.map((t,i)=><li key={t} className="ai-gain rv"><span className="ai-ic"><Icon n={GAIN_ICONS[i]}/></span>{t}</li>)}</ul>
 </div></section>

 <section id="curriculum" className="ai-sec">
  <Title>Three-month curriculum</Title>
  <div className="ai-cols3 ai-months">{d.MONTHS.map(([t,items],i)=><article key={t} className="rv" style={{"--d":i*.15+"s"}}>
   <div className="ai-mhead"><b>{i+1}</b><div><small>Month {i+1}</small><h3>{t}</h3></div></div><Ticks items={items}/></article>)}</div>
 </section>

 <section id="practical" className="ai-dark"><div className="ai-sec">
  <Title>Practical learning</Title>
  <p className="ai-intro">Practical business-style assignments using simulated company records. You receive a fictional business case with sample source documents and transaction data, and you will:</p>
  <ol className="ai-flow">{d.TASKS.map(t=><li key={t} className="rv">{t}</li>)}</ol>
 </div></section>

 <section className="ai-sec">
  <Title>Online delivery and support</Title>
  <ul className="ai-support">{d.SUPPORT.map(t=><li key={t} className="rv">{t}</li>)}</ul>
 </section>

 <section id="enrol" className="ai-band"><div className="ai-sec">
  <Title>Who should enrol</Title>
  <ul className="ai-who">{d.WHO.map((t,i)=><li key={t} className="ai-card rv"><span className="ai-ic"><Icon n={WHO_ICONS[i]}/></span>{t}</li>)}</ul>
  <div className="ai-entry rv"><Icon n="laptop"/><p><b>Entry requirement</b>{d.ENTRY}</p></div>
 </div></section>

 <section className="ai-sec">
  <Title>Assessment and completion</Title>
  <ol className="ai-steps rv">{STEPS.map(([i,t])=><li key={t}><span><Icon n={i}/></span>{t}</li>)}</ol>
  <p className="ai-intro">{d.ASSESS}</p>
 </section>

 <section id="admissions" className="ai-band"><div className="ai-sec ai-adm">
  <div className="ai-ticket rv"><h2>Fee and admissions</h2><dl>{d.ADMIT.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><Enq>Apply for the Next Batch</Enq></div>
  <div className="rv"><h2>Frequently asked questions</h2>{d.FAQ.map(([q,a])=><details key={q} name="faq" className="ai-faq"><summary>{q}</summary><p>{a}</p></details>)}</div>
 </div></section>

 <section className="ai-dark ai-end"><div className="ai-sec">
  <h2>Start Your Accounting Career with Practical Skills</h2>
  <p>Join the IOOM Global Online Accounts Internship Programme and develop practical accounting skills through live training, guided assignments and mentor support.</p>
  <div><Enq/><Enq c="line">Apply for the Next Batch</Enq></div>
 </div></section>
</div>
</Shell>}
