/* DJ Speed v1 additive only: preconnect, lazy img/iframe, content-visibility, link prefetch */
(function(){if(window.__djSpeed)return;window.__djSpeed=1;
var H=['https://cdn.jsdelivr.net','https://nepalianonymous.github.io','https://blogger.googleusercontent.com','https://www.google-analytics.com'];
H.forEach(function(h){['preconnect','dns-prefetch'].forEach(function(r){var l=document.createElement('link');l.rel=r;l.href=h;if(r==='preconnect')l.crossOrigin='anonymous';document.head.appendChild(l);});});
var st=document.createElement('style');st.textContent='.post,.blog-posts .post-outer,aside .widget{content-visibility:auto;contain-intrinsic-size:auto 600px}img{max-width:100%}';document.head.appendChild(st);
function opt(){var imgs=document.querySelectorAll('img:not([data-djsp])');imgs.forEach(function(im,i){im.setAttribute('data-djsp','1');im.decoding='async';var r=im.getBoundingClientRect();if(r.top>innerHeight*1.2){if(!im.loading)im.loading='lazy';}else if(i<2){im.loading='eager';try{im.fetchPriority='high';}catch(e){}}});
document.querySelectorAll('iframe:not([data-djsp])').forEach(function(f){f.setAttribute('data-djsp','1');var r=f.getBoundingClientRect();if(r.top>innerHeight&&!f.loading)f.loading='lazy';});}
opt();new MutationObserver(function(){clearTimeout(window.__djspT);window.__djspT=setTimeout(opt,400);}).observe(document.documentElement,{childList:true,subtree:true});
var done={};function pre(a){var u=a&&a.href;if(!u||done[u]||a.origin!==location.origin||u.indexOf('#')>-1)return;done[u]=1;var l=document.createElement('link');l.rel='prefetch';l.href=u;document.head.appendChild(l);}
document.addEventListener('pointerover',function(e){pre(e.target.closest&&e.target.closest('a'));},{passive:true});
document.addEventListener('touchstart',function(e){pre(e.target.closest&&e.target.closest('a'));},{passive:true});
})();
