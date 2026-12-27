/* VDJ Sponsored video slot v1: existing Adsterra VAST zone (18241833, same tag as theme vv layer)
   into first EMPTY Sponsored slot. Muted, lazy, no disturb, collapse on no-fill. */
(function(){'use strict';if(window.__djVideoSlot)return;window.__djVideoSlot=1;
if(/^\/p\//.test(location.pathname))return; /* clean pages no ads */
var TAG='https://www.videosprofitnetwork.com/watch.xml?key=c64c51240fcbd9294e5e43ea89933ec6';
function emptySlot(){
 var els=document.querySelectorAll('div,section,aside');
 for(var i=0;i<els.length;i++){var e=els[i];
  if(e.dataset&&e.dataset.djvs)continue;
  var t=(e.textContent||'').trim();
  if(!/^SPONSORED$/i.test(t.slice(0,20)))continue;
  if(e.querySelector('iframe,video,img,a[href]'))continue; /* filled slot skip */
  if(e.offsetWidth<200)continue;
  return e;}
 return null;}
function collapse(w){try{w.style.display='none'}catch(e){}}
function play(w){
 var v=w.querySelector('video'),b=w.querySelector('.djvs-b'),done=0;
 var fail=function(){if(!done){done=1;collapse(w)}};
 setTimeout(fail,9000); /* no fill -> collapse */
 var s=document.createElement('script');s.src='https://imasdk.googleapis.com/js/sdkloader/ima3.js';s.async=1;
 s.onerror=fail;
 s.onload=function(){try{
  v.muted=true;v.volume=0;
  var d=new google.ima.AdDisplayContainer(w.querySelector('.djvs-a'),v);d.initialize();
  var l=new google.ima.AdsLoader(d);
  l.addEventListener(google.ima.AdsManagerLoadedEvent.Type.ADS_MANAGER_LOADED,function(ev){
   try{var m=ev.getAdsManager(v);m.setVolume(0);
    m.addEventListener(google.ima.AdEvent.Type.STARTED,function(){done=1});
    m.addEventListener(google.ima.AdEvent.Type.ALL_ADS_COMPLETED,function(){collapse(w)});
    m.addEventListener(google.ima.AdErrorEvent.Type.AD_ERROR,fail);
    m.init(b.clientWidth||640,b.clientHeight||360,google.ima.ViewMode.NORMAL);m.setVolume(0);m.start();
   }catch(x){fail()}},false);
  l.addEventListener(google.ima.AdErrorEvent.Type.AD_ERROR,fail,false);
  var r=new google.ima.AdsRequest();r.adTagUrl=TAG;
  r.linearAdSlotWidth=b.clientWidth||640;r.linearAdSlotHeight=b.clientHeight||360;
  r.setAdWillAutoPlay(true);r.setAdWillPlayMuted(true);l.requestAds(r);
 }catch(x){fail()}};
 document.head.appendChild(s);}
function mount(){
 var slot=emptySlot();if(!slot)return false;
 slot.dataset.djvs='1';
 var w=document.createElement('div');w.className='djvs';w.setAttribute('aria-label','Sponsored video');
 w.innerHTML='<div class="djvs-b" style="position:relative;aspect-ratio:16/9;background:#000;overflow:hidden;border-radius:12px"><video muted playsinline preload="none" style="width:100%;height:100%"></video><div class="djvs-a" style="position:absolute;inset:0"></div></div>';
 slot.appendChild(w);
 if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(en){if(en[0].isIntersecting){io.disconnect();play(w)}},{rootMargin:'200px'});
  io.observe(w);
 }else play(w);
 return true;}
var tries=0;var iv=setInterval(function(){if(mount()||++tries>20)clearInterval(iv)},700);
if(document.readyState!=='loading')mount();
})();
