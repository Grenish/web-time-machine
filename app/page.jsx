import Specimen from './Specimen';
import Wayfinder from './Wayfinder';
import { rooms, specimens } from './exhibit-data';

function Exhibit({ entry, first }) {
  const [year,title,context,look,why,name,url] = entry;
  return <article className="exhibit" id={'y'+year} aria-labelledby={'title-'+year} data-exhibit={year}>
    <header className="exhibit-head">
      <span className="year-label">{year}</span>
      <div><p className="micro">{context}</p><h3 id={'title-'+year}>{title}</h3></div>
      <span className="index" aria-hidden="true">NO. {String(year-1989).padStart(2,'0')} / 37</span>
    </header>
    <figure>
      <div className="artifact"><Specimen year={year} /></div>
      <figcaption className="placard">
        <p className="look"><span className="micro">Look at</span>{look}</p>
        <p className="why"><span className="micro">Why it looked that way</span>{why}</p>
        <div className="evidence">
          <span className="micro">Original reconstruction</span>
          <a href={url}>{name} <span aria-hidden="true">↗</span></a>
        </div>
      </figcaption>
    </figure>
  </article>;
}
export default function Home(){
  return <>
   <a className="skip" href="#collection">Skip to the exhibits</a>
   <div id="top" className="top">
    <header className="topbar wide"><a href="#top" className="mark" aria-label="The Web Design Museum, back to top"><span className="mark-icon" aria-hidden="true">W</span> Museum of Web Design</a><p className="micro">COLLECTION 001 <span className="top-sep">·</span> 1990–2026</p></header>
    <div className="hero wide">
      <div className="hero-copy"><p className="micro hero-kicker">▣ &nbsp; A SCROLLING EXHIBITION</p><h1>What the<br/>Web Looked Like<span>.</span></h1><p className="lede">Thirty-seven years of web design. Scroll to see the interfaces, then look closer at why people made them that way.</p><a className="enter" href="#collection">Start in 1990 <span aria-hidden="true">↓</span></a></div>
      <div className="hero-stamp" aria-hidden="true"><span>EXHIBIT INDEX</span><b>37</b><i>YEARLY<br/>SPECIMENS</i></div>
    </div>
   </div>
   <Wayfinder />
   <main id="collection" aria-label="The complete yearly collection">
    {rooms.map((r,roomIndex)=><section className={'room '+r.theme} key={r.year} aria-labelledby={'room-'+r.year}>
      <div className="wide">
       <header className="room-head"><p className="micro">ROOM 0{roomIndex+1} / {r.year}–{r.end}</p><h2 id={'room-'+r.year}>{r.name}</h2><p>{r.intro}</p></header>
       {specimens.filter(s=>s[0]>=r.year&&s[0]<=r.end).map((s,i)=><Exhibit key={s[0]} entry={s} first={!i} />)}
      </div>
    </section>)}
   </main>
   <footer className="foot"><div className="wide"><p className="micro">THE COLLECTION / 1990–2026</p><h2>The Web never had one look.</h2><p>Each artifact is an original, selected reconstruction, not a copied screenshot or a claim that all sites of that year shared one style. Follow its source for an original example, publication, or supporting historical context.</p><a href="#top">Back to the entrance ↑</a></div></footer>
  </>;
}
