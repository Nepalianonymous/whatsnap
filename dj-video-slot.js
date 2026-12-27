/* VDJ Video-Only Ads v2 (2026-12-27): Dfn order - euta matra muted video ad,
   randomly top/middle/bottom rotate continue, banner ads hide, mobile auto-fit.
   Existing Adsterra VAST zone 18241833 reuse. No redirect/disturb.
   No-fill/error -> collapse + backoff retry arko thau ma. Clean /p/ pages skip. */
(function(){'use strict';if(window.__djVideoSlotV2)return;window.__djVideoSlotV2=1;window.__djVideoSlot=1;
if(/^\/p\//.test(location.pathname))return;
var TAG='https://www.videosprofitnetwork.com/watch.xml?key=c64c51240fcbd9294e5e43ea89933ec6';
var SLOT_SEL='.adB,.vdj-ad-unit,.vx2-ad,.inline-ad,.header-ads,.x75,[data-vdj-ad]';
var lastBucket=-1,wrap=null,activeSlot=null,busy=0,fails=0,timer=null,sdkP=null,manager=null;

/* Banner + purano vv video layer hide (euta matra video dekhine) */
var st=document.createElement('style');st.id='djvs-style';
st.textContent='#vv-p,#vv-g,ins.adsbygoogle{display:none!important}'
 +'.djvs-off{display:none!important}'
 +'.djvs-slot>*:not(.djvs-wrap){display:none!important}'
 +'.djvs-wrap{width:min(100%,calc(100vw - 16px),640px);margin:10px auto;clear:both;text-align:center}'
 +'.djvs-b{position:relative;width:100%;aspect-ratio:16/9;background:#000;overflow:hidden;border-radius:12px}'
 +'.djvs-b video{width:100%;height:100%;display:block}'
 +'.djvs-a{position:absolute;inset:0}'
 +'.djvs-lab{font:11px system-ui;color:#888;letter-spacing:.08em}';
(document.head||document.documentElement).appendChild(st);

function slots(){
 var all=[].slice.call(document.querySelectorAll(SLOT_SEL)),out=[];
 all.forEach(function(e){
  if(e.closest('.djvs-wrap')||e.closest('[role="dialog"]'))return;
  for(var i=0;i<all.length;i++)if(all[i]!==e&&all[i].contains(e))return; /* outermost matra */
  out.push(e);});
 return out;}
function hideBanners(){
 document.querySelectorAll('#vv-p,#vv-g').forEach(function(e){e.remove()});
 slots().forEach(function(e){
  e.classList.add('djvs-slot');
  if(e!==activeSlot)e.classList.add('djvs-off');else e.classList.remove('djvs-off');});}
function pick(){
 var s=slots();if(!s.length)return null;
 var buckets=[[],[],[]];
 s.forEach(function(e,i){buckets[Math.min(2,Math.floor(i*3/s.length))].push(e)});
 var avail=[0,1,2].filter(function(b){return buckets[b].length});
 var choices=avail.filter(function(b){return b!==lastBucket});
 if(!choices.length)choices=avail;
 var b=choices[Math.floor(Math.random()*choices.length)];
 lastBucket=b;
 return buckets[b][Math.floor(Math.random()*buckets[b].length)];}
function sdk(){
 if(window.google&&google.ima)return Promise.resolve();
 if(sdkP)return sdkP;
 sdkP=new Promise(function(a,b){var s=document.createElement('script');
  s.src='https://imasdk.googleapis.com/js/sdkloader/ima3.js';s.async=1;
  s.onload=a;s.onerror=function(){sdkP=null;b()};document.head.appendChild(s)});
 return sdkP;}
function schedule(ms){
 clearTimeout(timer);
 timer=setTimeout(function(){
  if(document.hidden){schedule(5000);return}
  rotate();},ms);}
function finish(ok){
 if(!busy)return;busy=0;manager=null;
 if(wrap)wrap.remove();wrap=null;
 if(activeSlot){activeSlot.classList.add('djvs-off');activeSlot=null}
 if(ok){fails=0;schedule(20000+Math.random()*20000)} /* complete -> 20-40s pachi arko thau */
 else{fails++;schedule(Math.min(60000,15000*Math.pow(2,fails-1))+Math.random()*5000)} /* no-fill backoff retry */
 hideBanners();}
function play(){
 if(!wrap)return;
 var v=wrap.querySelector('video'),b=wrap.querySelector('.djvs-b'),started=0;
 var fail=function(){if(!started)finish(false)};
 setTimeout(fail,9000);
 sdk().then(function(){try{
  if(!wrap||!document.contains(wrap))return;
  v.muted=true;v.volume=0;
  var d=new google.ima.AdDisplayContainer(wrap.querySelector('.djvs-a'),v);d.initialize();
  var l=new google.ima.AdsLoader(d);
  l.addEventListener(google.ima.AdsManagerLoadedEvent.Type.ADS_MANAGER_LOADED,function(ev){
   try{manager=ev.getAdsManager(v);manager.setVolume(0);
    manager.addEventListener(google.ima.AdEvent.Type.STARTED,function(){started=1;fails=0});
    manager.addEventListener(google.ima.AdEvent.Type.ALL_ADS_COMPLETED,function(){finish(true)});
    manager.addEventListener(google.ima.AdErrorEvent.Type.AD_ERROR,function(){finish(started?true:false)});
    manager.init(b.clientWidth||360,b.clientHeight||203,google.ima.ViewMode.NORMAL);
    manager.setVolume(0);manager.start();
   }catch(x){fail()}},false);
  l.addEventListener(google.ima.AdErrorEvent.Type.AD_ERROR,fail,false);
  var r=new google.ima.AdsRequest();r.adTagUrl=TAG;
  r.linearAdSlotWidth=b.clientWidth||360;r.linearAdSlotHeight=b.clientHeight||203;
  r.setAdWillAutoPlay(true);r.setAdWillPlayMuted(true);l.requestAds(r);
 }catch(x){fail()}}).catch(fail);}
function rotate(){
 if(busy)return;
 hideBanners();
 var slot=pick();
 if(!slot){schedule(8000);return}
 activeSlot=slot;busy=1;
 slot.classList.remove('djvs-off');
 slot.style.width='100%';slot.style.maxWidth='100%';slot.style.height='auto';slot.style.minHeight='0';
 wrap=document.createElement('div');wrap.className='djvs-wrap';wrap.setAttribute('aria-label','Sponsored video');
 wrap.innerHTML='<div class="djvs-lab">SPONSORED</div><div class="djvs-b"><video muted playsinline preload="none"></video><div class="djvs-a"></div></div>';
 slot.appendChild(wrap);
 hideBanners();
 /* Screen ma aayepachi matra request (unseen impression hudaina, disturb hudaina) */
 if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(en){
   if(en[0].isIntersecting){io.disconnect();play()}},{rootMargin:'120px'});
  io.observe(wrap);
 }else play();}
window.addEventListener('resize',function(){
 try{if(manager&&wrap){var b=wrap.querySelector('.djvs-b');
  manager.resize(b.clientWidth,b.clientHeight,google.ima.ViewMode.NORMAL)}}catch(e){}});
hideBanners();
var tries=0,iv=setInterval(function(){
 hideBanners();
 if(slots().length){clearInterval(iv);rotate()}
 else if(++tries>30)clearInterval(iv);},700);
if(slots().length)rotate();
setInterval(hideBanners,2500); /* pachhi load hune banner pani hide */
window.__djVideoSlotApi={rotate:rotate,slots:slots,pick:pick,finish:finish,
 bucket:function(){return lastBucket}};
})();
