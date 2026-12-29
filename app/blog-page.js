import {articles} from "../../components/data";

export const metadata={title:"Articles & Updates | IOOM Global"};

export default function Blog(){
 return <main className="wrap">
  <a className="btn blue" href="/#blog">← Back to Home</a>
  <h2 style={{marginTop:28}}>Articles &amp; Updates</h2>
  <div className="cols">{articles.map(([t,d],i)=><article key={t} className="post"><div><img src={`/img/a${i}.webp`} alt=""/></div><h3>{t}</h3><small>📅 {d}</small></article>)}</div>
 </main>
}
