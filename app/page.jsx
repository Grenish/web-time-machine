import { eras } from './timeline';

function NetworkGraphic() {
  return <div className="hero-graphic" aria-hidden="true">
    <svg viewBox="0 0 320 210" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 105h276M160 15v180M45 47l229 116M45 163 274 47" stroke="#c6d1bc" strokeDasharray="3 5"/>
      <ellipse cx="160" cy="105" rx="136" ry="79" stroke="#c6d1bc"/>
      <ellipse cx="160" cy="105" rx="76" ry="79" stroke="#c6d1bc"/>
      <path d="M24 105 82 47l78 58 46-66 90 66-43 58-93-58-48 59-88-59m58-58 124-8 47 124-141 1L82 47Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      {[ [24,105],[82,47],[160,105],[206,39],[296,105],[253,163],[112,164] ].map(([x,y],i)=><circle key={x} cx={x} cy={y} r={i===2?11:6} fill={i===2?'#d5f268':'#f6f5ef'} stroke="currentColor" strokeWidth="2"/>)}
      <text x="24" y="196" fill="#355a43" fontSize="9" letterSpacing="1.6" fontFamily="monospace">FIG. 01 / NETWORK OF NETWORKS</text>
    </svg>
  </div>;
}
export default function Home() {
  const count=eras.reduce((sum,e)=>sum+e.events.length,0);
  return <>
    <a className="skip" href="#timeline">Skip to the timeline</a>
    <header id="top" className="mast wrap">
      <a className="wordmark" href="#top"><span className="signal" aria-hidden="true">◎</span> Internet History</a>
      <span className="mast-range">1960s — 2026</span>
    </header>
    <main className="wrap">
      <section className="hero" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">1960s — 2026 / {count} milestones</p>
          <h1 id="page-title">The Internet<br/><span>Timeline.</span></h1>
          <p>From a handful of research computers to billions of people online. Follow the protocols, infrastructure, and everyday services that changed how we connect.</p>
        </div>
        <NetworkGraphic/>
      </section>
      <nav className="era-nav" aria-labelledby="era-nav-title">
        <p className="eyebrow" id="era-nav-title">Jump to an era</p>
        <ol>{eras.map((e,i)=><li key={e.id}><a href={'#'+e.id}><span aria-hidden="true">{String(i+1).padStart(2,'0')}</span>{e.nav}</a></li>)}</ol>
      </nav>
      <aside className="note"><p><strong>Internet ≠ Web.</strong> The Internet connects independent networks. The Web is one service that runs on it, alongside email, messaging, and games.</p></aside>
      <section id="timeline" aria-label="Timeline of Internet milestones" className="timeline">
        {eras.map(e=><section className="chapter" id={e.id} aria-labelledby={e.id+'-title'} key={e.id}>
          <header className="chapter-label">
            <p className="eyebrow">{e.years}</p>
            <h2 id={e.id+'-title'}><strong>{e.label}</strong></h2>
            <p>{e.lead}</p>
          </header>
          <ol className="events">
            {e.events.map(([date,category,title,body,...sources])=><li className="event" key={title}>
              <span className="when">{date}</span>
              <article className="description">
                <h3>{title}</h3>
                <p>{body}</p>
                <div className="event-meta">
                  <span className="kind">{category}</span>
                  {sources.map(([name,url])=><a href={url} key={url} aria-label={name+' source for '+title}>{name} <span aria-hidden="true">↗</span></a>)}
                </div>
              </article>
            </li>)}
          </ol>
        </section>)}
      </section>
    </main>
    <footer className="foot">
      <div className="wrap">
        <p className="eyebrow">About this timeline</p>
        <h2>A selected history, not a single origin story.</h2>
        <p>Many people and projects shaped the Internet in parallel. Each entry links to a source so you can follow the evidence beyond this timeline.</p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  </>;
}

