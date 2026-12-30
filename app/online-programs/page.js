import Link from "next/link";
import Shell from "../../components/shell";
import Icon from "../../components/icons";
import {DETAIL,FACTS,SUPPORT,wa} from "../../components/online-data";
export const metadata={title:"Online Programmes | IOOM Global",description:"Live, interactive online programmes from IOOM Global, starting with the Accounts Internship Programme."};
export default function Page(){return <Shell act="/online-programs">
 <section className="on-band"><div className="wrap"><h1>Online Programmes</h1><p>Learn Accounting Practically – Anytime, Anywhere</p></div></section>
 <section className="wrap"><article className="on-feature rv">
  <img src="/img/hero2.webp" alt="IOOM Global online accounts internship learner attending practical accounting training on a laptop."/>
  <div><h2>Online Accounts Internship Programme</h2><p>A structured three-month online internship programme designed for graduates, freshers and aspiring accounting professionals.</p>
   <ul className="on-ticks">{FACTS.slice(0,4).map(f=><li key={f[1]}><b>{f[1]}:</b> {f[2]}</li>)}</ul>
   <div className="on-acts"><Link className="btn blue" href={DETAIL}>View programme details</Link><a className="btn" href={wa()} target="_blank" rel="noopener noreferrer">Enquire Now</a></div>
  </div></article></section>
 <section className="on-soft"><div className="wrap"><h2>Online delivery and student support</h2><ul className="on-grid">{SUPPORT.map(s=><li key={s} className="rv">{s}</li>)}</ul></div></section>
</Shell>}
