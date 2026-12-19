'use client';
import { useEffect, useRef, useState } from 'react';
const dates = Array.from({length:37},(_,i)=>1990+i);
const decades=[1990,2000,2010,2020];

export default function Wayfinder(){
  const [year,setYear]=useState(1990);
  const details=useRef(null);
  const yearSummary=useRef(null);
  useEffect(()=>{
    const list=Array.from(document.querySelectorAll('[data-exhibit]'));
    let frame=0;
    const track=()=>{
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        const line=Math.min(window.innerHeight*.37,240);
        let shown=1990;
        for(const node of list){if(node.getBoundingClientRect().top>line)break;shown=Number(node.dataset.exhibit);}
        setYear(shown);
      });
    };
    track();
    addEventListener('scroll',track,{passive:true});
    addEventListener('resize',track);
    return ()=>{cancelAnimationFrame(frame);removeEventListener('scroll',track);removeEventListener('resize',track);};
  },[]);
  function close(e){
    if(e.key==='Escape' && details.current?.open){details.current.open=false;yearSummary.current?.focus();}
  }
  return <aside className="wayfinder">
    <nav className="wide controlbar" aria-label="Exhibition years">
      <div className="readout" aria-label={'Viewing '+year}><span className="lamp" aria-hidden="true"/><strong>{year}</strong><span className="readout-total" aria-hidden="true">/ 2026</span></div>
      <div className="decades" aria-label="Jump by decade">{decades.map(d=><a key={d} href={'#y'+d} aria-current={Math.floor(year/10)*10===d?'location':undefined}>{String(d).slice(2)}s</a>)}</div>
      <details ref={details} className="picker" onKeyDown={close}><summary ref={yearSummary}>Find a year <span aria-hidden="true">▾</span></summary>
        <ul>{dates.map(d=><li key={d}><a href={'#y'+d} aria-current={year===d?'location':undefined} onClick={()=>{if(details.current)details.current.open=false;yearSummary.current?.focus({preventScroll:true});}}>{d}</a></li>)}</ul>
      </details>
    </nav>
  </aside>;
}
