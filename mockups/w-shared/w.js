// Shared by the five "slogan" mockups: the V.1 -> V.674 morph, a hash router and the article filler.
const W=(()=>{
const unit=[];
KIT.v1.H.forEach(([y,a,b])=>{for(let x=a;x<b;x++)unit.push([x,y,x+1,y])});
KIT.v1.V.forEach(([x,a,b])=>{for(let y=a;y<b;y++)unit.push([x,y,x,y+1])});
while(unit.length%4)unit.push([...unit[unit.length%4]]);
const ang=s=>Math.atan2((s[1]+s[3])/2-3,(s[0]+s[2])/2-3.001);
unit.sort((a,b)=>ang(a)-ang(b));
// perimeter point: start at the left end of the angle range (middle of the left side) and go clockwise
const peri=u=>{u=((u+21)%24+24)%24;return u<6?[u,0]:u<12?[6,u-6]:u<18?[18-u,6]:[0,24-u]};
const N=unit.length,L=24/N;
const segs=unit.map((s,i)=>{const a=peri(i*L),b=peri((i+1)*L);
 const d=(p,q,r,t)=>Math.hypot(p-r,q-t);
 return d(s[0],s[1],...a)+d(s[2],s[3],...b)<=d(s[2],s[3],...a)+d(s[0],s[1],...b)?[s,[...a,...b]]:[[s[2],s[3],s[0],s[1]],[...a,...b]]});
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const path=t=>t<=0?KIT.v1Path():t>=1?KIT.v674Path:segs.map(([a,b],i)=>{const k=ease(Math.min(1,Math.max(0,t*1.6-.6*((i*7)%N)/N)));
 const p=a.map((v,j)=>(v+(b[j]-v)*k).toFixed(3));return `M${p[0]} ${p[1]}L${p[2]} ${p[3]}`}).join('');
const svg=(t,s=.14,extra='aria-hidden="true"')=>`<svg viewBox="-.1 -.1 6.2 6.2" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linecap="square" ${extra}><path d="${path(t)}"/></svg>`;
const date=(d,o={day:'numeric',month:'long',year:'numeric'})=>new Date(d+'T12:00:00').toLocaleDateString('en-GB',o);
const posts=KIT.posts,by=Object.fromEntries(posts.map(p=>[p.slug,p]));
const calm=matchMedia('(prefers-reduced-motion: reduce)');
let homeY=0,view='home';
function fill(p,html){
 const i=posts.indexOf(p),older=posts[i+1],newer=posts[i-1];
 const v={title:p.titleHtml,subtitle:p.subtitle.replace(/</g,'&lt;'),date:date(p.date),min:p.minutes+' min read',topic:KIT.topics[p.topic],n:p.n,body:html,
  older:older?`<a href="#${older.slug}"><small>Older</small>${older.titleHtml}</a>`:'',newer:newer?`<a href="#${newer.slug}"><small>Newer</small>${newer.titleHtml}</a>`:''};
 document.querySelectorAll('[data-f]').forEach(e=>{if(e.dataset.f in v)e.innerHTML=v[e.dataset.f]});
 document.querySelectorAll('[data-view=post] article').forEach(e=>e.lang=p.lang);
 document.querySelectorAll('[data-view=post] [data-f=body] a[href^=http]').forEach(a=>a.rel='noopener');
 const m=[...document.querySelectorAll('[data-view=post] .mermaid-src')];
 if(m.length)diagrams(m);
}
function diagrams(m){const run=()=>{mermaid.initialize({startOnLoad:false,theme:'neutral',securityLevel:'strict'});
 m.forEach(async(e,i)=>{try{const r=await mermaid.render('mm'+Date.now()+i,e.textContent);const d=document.createElement('div');d.className='diagram';d.innerHTML=r.svg;e.replaceWith(d)}catch{}})};
 if(window.mermaid)return run();const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js';s.onload=run;document.head.append(s)}
function start(cb={}){
 const show=v=>{document.querySelectorAll('[data-view]').forEach(e=>e.hidden=!e.dataset.view.split(' ').includes(v));document.body.dataset.at=v;view=v};
 const base=document.title;
 // cb.morph: animate between views with a view transition where the browser has one
 const swap=f=>cb.morph&&document.startViewTransition&&!calm.matches&&document.body.dataset.at?document.startViewTransition(f).updateCallbackDone:f();
 async function go(){
  const h=decodeURIComponent(location.hash.slice(1)),p=by[h];
  if(view==='home')homeY=W.y||0;
  if(p){let html;try{html=await KIT.load(h)}catch{html='<p>This post could not be loaded.</p>'}
   if(decodeURIComponent(location.hash.slice(1))!==h)return;
   await swap(()=>{fill(p,html);show('post');document.title=p.title+' - '+base;scrollTo(0,0);cb.post&&cb.post(p)});}
  else{const own=h&&document.querySelector(`[data-view~="${CSS.escape(h)}"]`),was=view;await swap(()=>{show(own?h:'home');document.title=base;
   const el=!own&&h&&document.getElementById(h);
   if(el)el.scrollIntoView();else scrollTo(0,own?0:was==='post'?homeY:0);
   (own?cb[h]:cb.home)?.(was)});}
 }
 addEventListener('scroll',()=>{if(view==='home')W.y=scrollY},{passive:true});
 addEventListener('hashchange',go);return go();
}
const links=`<a href="${KIT.site.github}">GitHub</a><a href="${KIT.site.linkedin}">LinkedIn</a>`;
return{path,svg,date,posts,by,start,calm,links,y:0,years:[...new Set(posts.map(p=>p.date.slice(0,4)))]};
})();
