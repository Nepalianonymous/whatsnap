/* VDJ Ads v4 (2026-12-27): Dfn order - TOP ma video ads, muni/aru thau banner
   ads pani show, high income, no disturb. Root causes fixed:
   - v3 le banner sabai hide gareko thiyo -> v4 unhide, banner everywhere fill
   - V70 gate (__VDJ_V70_OFF=1) le queue hold -> gate off + held queue release
   - vx8 host (tab.bot) 403 -> ads vx8 ma depend chhaina, self-contained
   - Adsterra banner host bancadeltempoidea.org invoke.js 404 -> banner
     Adcash aclib (live) primary, Adsterra key slot ma try pani
   - VAST direct fetch CORS block (no ACAO header) -> Google IMA SDK player
     (Adsterra video zone ko intended route), muted autoplay, top slot
   - Video no-fill/error -> top ma banner fallback, 60s pachi video retry
   Clean /p/ pages skip. No popunder/redirect/interstitial/smartlink. */
(function(){'use strict';if(window.__djVideoSlotV4)return;window.__djVideoSlotV4=1;window.__djVideoSlot=1;
if(/^\/p\//.test(location.pathname))return;
var TAG='https://www.videosprofitnetwork.com/watch.xml?key=c64c51240fcbd9294e5e43ea89933ec6';
var AC_ZONES=['12558386','12558402']; /* Adcash 728x90 / 300x250 existing */
var BANNER_CAP=/\/20\d\d\//.test(location.pathname)?3:4;

/* 1) V70 gate OFF + held queue release */
window.__VDJ_V70_OFF=0;window._vdjAdsAllowed=true;
try{var q=window.vdjAdQueue;
 if(q&&q.__v51held&&q.__v51held.length)window.vdjAdQueue=q.__v51held.slice();
}catch(e){}

/* 2) Unhide banners (v3 hide + theme rail-hide override) */
var st=document.createElement('style');st.id='djvs-style';
st.textContent='.djvs-off{display:block!important}'
 +'.vdj-ad-rail,.vdj-ad-unit{display:flex!important}'
 +'.vdj-ad-unit{flex-direction:column}'
 +'ins.adsbygoogle{display:block!important}'
 +'.djvs-wrap{width:min(100%,calc(100vw - 16px),640px);margin:10px auto;clear:both;text-align:center}'
 +'.djvs-b{position:relative;width:100%;aspect-ratio:16/9;background:#000;overflow:hidden;border-radius:12px}'
 +'.djvs-b video{width:100%;height:100%;display:block}'
 +'.djvs-lab{font:11px system-ui;color:#888;letter-spacing:.08em}'
 +'.djvs-banner{width:min(100%,calc(100vw - 16px),728px);margin:10px auto;text-align:center;overflow:hidden}';
(document.head||document.documentElement).appendChild(st);
function unhide(){document.querySelectorAll('.djvs-off').forEach(function(e){
 e.classList.remove('djvs-off');e.style.display='';});}

/* 3) Banner fill everywhere: existing [data-vdj-ad] slots, Adcash primary.
      Filled slot (iframe bhako) chhoindaina. Cap homepage 4 / post 3. */
var acP=null,filled=0;
function aclib(){
 if(window.aclib)return Promise.resolve();
 if(acP)return acP;
 acP=new Promise(function(a,b){var s=document.createElement('script');
  s.src='https://acscdn.com/script/aclib.js';s.async=1;
  s.onload=a;s.onerror=function(){acP=null;b()};document.head.appendChild(s)});
 return acP;}
function fillBanner(el,zone){
 if(!el||el.querySelector('iframe')||el.getAttribute('data-djvs-filled'))return;
 el.setAttribute('data-djvs-filled','1');filled++;
 var box=document.createElement('div');box.className='djvs-banner';
 box.innerHTML='<div class="djvs-lab">SPONSORED</div>';
 el.appendChild(box);
 aclib().then(function(){
  /* aclib currentScript ko parent ma render garchha -> box bhitra bata run */
  var sc=document.createElement('script');
  sc.textContent='try{aclib.runBanner({zoneId:"'+zone+'"})}catch(e){}';
  box.appendChild(sc);
 }).catch(function(){});
}
function bannerSlots(){
 var nodes=[].slice.call(document.querySelectorAll('[data-vdj-ad]'))
  .filter(function(e){return !e.closest('[role="dialog"]')&&!e.querySelector('iframe')});
 return nodes.slice(0,BANNER_CAP);}
function fillBanners(){
 unhide();
 bannerSlots().forEach(function(el,i){
  var run=function(){fillBanner(el,AC_ZONES[i%AC_ZONES.length])};
  if('IntersectionObserver' in window&&i>0){
   var io=new IntersectionObserver(function(en){
    if(en[0].isIntersecting){io.disconnect();run()}},{rootMargin:'300px'});
   io.observe(el);
  }else run();});
 /* Slot nai chhaina bhane middle + bottom afnai banner slot */
 if(!document.querySelector('[data-vdj-ad]')&&document.body){
  var mid=document.createElement('div');mid.setAttribute('data-vdj-ad','djvs-mid');
  var main=document.querySelector('main,.post-body,#main-wrapper,article')||document.body;
  main.appendChild(mid);
  var bot=document.createElement('div');bot.setAttribute('data-vdj-ad','djvs-bot');
  document.body.appendChild(bot);
  fillBanner(mid,AC_ZONES[1]);fillBanner(bot,AC_ZONES[0]);}
 try{if(window.vdjObserveAds)window.vdjObserveAds()}catch(e){}
 try{if(window.vdjProcessQueue)window.vdjProcessQueue()}catch(e){}}

/* 4) TOP video: header muni afnai slot, IMA muted autoplay, banner fallback */
var wrap=null,imaDone=0;
function topAnchor(){
 return document.querySelector('header,.header-wrapper,#header-wrap,nav,.nav-bar')
  ||document.body.firstElementChild;}
function bannerFallback(){
 if(!wrap)return;var b=wrap.querySelector('.djvs-b');
 b.style.aspectRatio='auto';b.style.background='transparent';b.innerHTML='';
 fillBanner(b,AC_ZONES[0]);
 setTimeout(playVideo,60000); /* video feri try */
}
function playVideo(){
 if(!wrap)return;imaDone=0;
 var b=wrap.querySelector('.djvs-b');
 b.style.aspectRatio='16/9';b.style.background='#000';
 b.innerHTML='<video muted playsinline preload="auto" style="width:100%;height:100%"></video>';
 var video=b.querySelector('video');
 var fail=function(){if(!imaDone){imaDone=1;bannerFallback()}};
 setTimeout(fail,12000);
 var s=document.createElement('script');
 s.src='https://imasdk.googleapis.com/js/sdkloader/ima3.js';s.async=1;
 s.onerror=fail;
 s.onload=function(){
  try{
   var container=new google.ima.AdDisplayContainer(b,video);
   container.initialize();
   var loader=new google.ima.AdsLoader(container);
   loader.addEventListener(google.ima.AdsManagerLoadedEvent.Type.ADS_MANAGER_LOADED,
    function(ev){
     try{
      var mgr=ev.getAdsManager(video);
      mgr.addEventListener(google.ima.AdEvent.Type.STARTED,function(){imaDone=1});
      mgr.addEventListener(google.ima.AdEvent.Type.ALL_ADS_COMPLETED,
       function(){setTimeout(playVideo,30000)}); /* continue rotate */
      mgr.addEventListener(google.ima.AdErrorEvent.Type.AD_ERROR,fail);
      mgr.init(b.clientWidth||320,b.clientHeight||180,google.ima.ViewMode.NORMAL);
      mgr.start();
     }catch(e){fail()}});
   loader.addEventListener(google.ima.AdErrorEvent.Type.AD_ERROR,fail);
   var req=new google.ima.AdsRequest();
   req.adTagUrl=TAG;
   req.linearAdSlotWidth=b.clientWidth||320;
   req.linearAdSlotHeight=b.clientHeight||180;
   req.nonLinearAdSlotWidth=b.clientWidth||320;
   req.nonLinearAdSlotHeight=90;
   loader.requestAds(req);
  }catch(e){fail()}};
 document.head.appendChild(s);}
function mountTop(){
 if(wrap||!document.body)return;
 wrap=document.createElement('div');wrap.className='djvs-wrap';
 wrap.setAttribute('aria-label','Sponsored video');
 wrap.innerHTML='<div class="djvs-lab">SPONSORED</div><div class="djvs-b"></div>';
 var a=topAnchor();
 if(a&&a.parentNode)a.parentNode.insertBefore(wrap,a.nextSibling);
 else document.body.insertBefore(wrap,document.body.firstChild);
 playVideo();}

function boot(){unhide();mountTop();fillBanners();}
if(document.readyState==='loading')
 document.addEventListener('DOMContentLoaded',boot);else boot();
/* Pachhi aune slot/banner pani unhide+fill (games hub jasto late DOM) */
var sweeps=0,iv=setInterval(function(){
 unhide();fillBanners();
 if(++sweeps>10)clearInterval(iv);},3000);
window.__djVideoSlotApi={mountTop:mountTop,fillBanners:fillBanners,
 filled:function(){return filled},playVideo:playVideo};
})();
