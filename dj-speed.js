/* DJ Speed+SEO v2 additive only: preconnect, lazy, speculation prefetch, canonical/OG/JSON-LD fill, offscreen animation pause. Purano system/ads/games/FM no touch. */
(function(){if(window.__djSpeed)return;window.__djSpeed=2;
var H=['https://cdn.jsdelivr.net','https://nepalianonymous.github.io','https://blogger.googleusercontent.com','https://www.google-analytics.com','https://fonts.googleapis.com','https://fonts.gstatic.com'];
H.forEach(function(h){['preconnect','dns-prefetch'].forEach(function(r){var l=document.createElement('link');l.rel=r;l.href=h;if(r==='preconnect')l.crossOrigin='anonymous';document.head.appendChild(l);});});
var st=document.createElement('style');st.textContent='.post,.blog-posts .post-outer,aside .widget{content-visibility:auto;contain-intrinsic-size:auto 600px}img{max-width:100%;height:auto}.dj-off,.dj-off *{animation-play-state:paused!important}';document.head.appendChild(st);
/* SEO fill: canonical clean (?m=1/utm hataune), description/OG/Twitter missing bhaye matra, JSON-LD WebSite+Organization */
try{var u=new URL(location.href);['m','utm_source','utm_medium','utm_campaign','utm_term','utm_content','fbclid'].forEach(function(k){u.searchParams.delete(k);});
var can=document.querySelector('link[rel=canonical]');if(!can){can=document.createElement('link');can.rel='canonical';document.head.appendChild(can);}can.href=u.href;
var desc=(document.querySelector('meta[name=description]')||{}).content||'';
if(!desc){var p=document.querySelector('.post-body p,.entry-content p,p');desc=p?p.textContent.trim().slice(0,155):'Vdjneshan: Nepal & world news, free tools, games, live TV and music 24/7.';
var md=document.createElement('meta');md.name='description';md.content=desc;document.head.appendChild(md);}
var img=(document.querySelector('.post-body img,.entry-content img,img')||{}).src||'';
[['og:title',document.title],['og:description',desc],['og:url',u.href],['og:type','website'],['og:image',img],['twitter:card','summary_large_image'],['twitter:title',document.title],['twitter:description',desc],['twitter:image',img]].forEach(function(kv){if(!kv[1])return;var s='meta[property="'+kv[0]+'"],meta[name="'+kv[0]+'"]';if(!document.querySelector(s)){var m=document.createElement('meta');m.setAttribute(kv[0].indexOf('og:')===0?'property':'name',kv[0]);m.content=kv[1];document.head.appendChild(m);}});
if(!document.querySelector('script[data-djld]')){var ld=document.createElement('script');ld.type='application/ld+json';ld.setAttribute('data-djld','1');
ld.textContent=JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':'WebSite',name:'Vdjneshan',url:'https://neshanrai.blogspot.com/',potentialAction:{'@type':'SearchAction',target:'https://neshanrai.blogspot.com/search?q={search_term_string}','query-input':'required name=search_term_string'}},{'@type':'Organization',name:'Vdjneshan',url:'https://neshanrai.blogspot.com/',sameAs:['https://facebook.com/VdjNeshan','https://instagram.com/djneshan','https://youtube.com/c/DjNeshan','https://tiktok.com/@dfnneyo']}]});
document.head.appendChild(ld);}}catch(e){}
/* Speculation Rules: same-origin post/page link moderate prefetch (Chrome), aru browser ignore */
try{if(HTMLScriptElement.supports&&HTMLScriptElement.supports('speculationrules')){var sr=document.createElement('script');sr.type='speculationrules';
sr.textContent=JSON.stringify({prefetch:[{source:'document',where:{and:[{href_matches:'/*'},{not:{href_matches:'/*\\?*'}},{not:{selector_matches:'a[rel~=nofollow]'}}]},eagerness:'moderate'}]});
document.head.appendChild(sr);}}catch(e){}
function opt(){var imgs=document.querySelectorAll('img:not([data-djsp])');imgs.forEach(function(im,i){im.setAttribute('data-djsp','1');im.decoding='async';if(!im.sizes)im.sizes='(max-width:640px) 100vw, 800px';var r=im.getBoundingClientRect();if(r.top>innerHeight*1.2){if(!im.loading)im.loading='lazy';}else if(i<2){im.loading='eager';try{im.fetchPriority='high';}catch(e){}}});
document.querySelectorAll('iframe:not([data-djsp])').forEach(function(f){f.setAttribute('data-djsp','1');var r=f.getBoundingClientRect();if(r.top>innerHeight&&!f.loading)f.loading='lazy';});}
opt();new MutationObserver(function(){clearTimeout(window.__djspT);window.__djspT=setTimeout(opt,600);}).observe(document.documentElement,{childList:true,subtree:true});
/* Offscreen section animation pause (scroll smooth, battery) */
try{var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('dj-off',!e.isIntersecting);});},{rootMargin:'200px'});
document.querySelectorAll('aside .widget,.post-outer,footer').forEach(function(el){io.observe(el);});}catch(e){}
var done={},n=0;function pre(a){var url=a&&a.href;if(!url||done[url]||n>20||a.origin!==location.origin||url.indexOf('#')>-1)return;done[url]=1;n++;var l=document.createElement('link');l.rel='prefetch';l.href=url;document.head.appendChild(l);}
document.addEventListener('pointerover',function(e){pre(e.target.closest&&e.target.closest('a'));},{passive:true});
document.addEventListener('touchstart',function(e){pre(e.target.closest&&e.target.closest('a'));},{passive:true});
})();
