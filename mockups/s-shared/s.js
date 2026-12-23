// Shared by the calm mockups: article view, lists and small helpers.
const S={t:p=>`<span lang="${p.lang}">${p.titleHtml}</span>`,sub:p=>p.subtitle.replace(/</g,'&lt;'),
short:d=>W.date(d,{day:'numeric',month:'short',year:'numeric'}),my:d=>W.date(d,{month:'short',year:'numeric'}),
li:(l,f=S.short)=>l.map(p=>`<li><a href="#${p.slug}">${S.t(p)}<time datetime="${p.date}">${f(p.date)}</time></a></li>`).join(''),
pair:s=>`<div class="pair" role="img" aria-label="V.1: a tangle of small squares. V.674: one square.">${W.svg(0,s||.13)}${W.svg(1,s||.13)}</div>`,
about:()=>KIT.site.about.map(p=>`<p>${p}</p>`).join(''),links:()=>`<div class="links">${W.links}</div>`,
more:(n,f)=>`<ul class="li">${S.li(W.posts.slice(0,n),f)}</ul><details class="more"><summary>All 47 posts</summary><ul class="li">${S.li(W.posts.slice(n),f)}</ul></details>`,
top:()=>`<header class="top"><a href="#home">${W.svg(1,.5)}Wouter on Architecture</a><a href="#about">About</a></header>`,
post(o={}){document.body.insertAdjacentHTML('beforeend',`<main data-view="post" hidden>${o.top??S.top()}<div class="frame">${o.aside||''}<div><article><h1 data-f="title"></h1><p class="sub" data-f="subtitle"></p><div class="meta"><span data-f="date"></span><span data-f="min"></span></div><div class="prose" data-f="body"></div></article><nav class="pn" aria-label="More posts"><div data-f="older"></div><div data-f="newer"></div></nav></div></div></main>`)},
put(id,h){document.getElementById(id).innerHTML=h}};
