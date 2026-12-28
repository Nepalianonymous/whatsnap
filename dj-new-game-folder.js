/* VDJ NEW GAME folder v3 (2026-12-28, panel tiles empty live fix)
   v2 bug: SIG cache le grid ekchoti banepachi feri check gardaina thiyo —
   hub le live ma grid/view wipe wa replace garda panel khali basthyo.
   v3: render le actual tile ids check garchha, mismatch/empty bhaye
   self-heal rebuild, open garda force rebuild, grid/tile visibility
   !important, view inner wipe bhaye header+grid feri banchha.
   Animated neon logo + pointerdown first-tap ustai. */
(function(){'use strict';if(window.__vdjNewGameFolder)return;window.__vdjNewGameFolder=3;
var REG=[],SIG='';
function reg(g){if(!g||!g.id)return;for(var i=0;i<REG.length;i++)if(REG[i].id===g.id){REG[i]=g;SIG='';render();return;}REG.push(g);SIG='';render();}
window.__vdjRegisterNewGame=reg;
reg({id:'carcircle',title:'VDJ Car Circle',sub:'Tap merge • sound 🔊',icon:'🚗',open:function(){if(window.__vdjCarCircleOpen)window.__vdjCarCircleOpen();}});
reg({id:'cricketpro',title:'VDJ Cricket Pro',sub:'Chase • commentary 🎙',icon:'🏏',open:function(){if(window.__vdjCricketOpen)window.__vdjCricketOpen();}});
var css=document.createElement('style');css.textContent=
'#vdjcc-tile,#vdjck-tile{display:none!important}'+
'@keyframes vdjngSpin{to{transform:rotate(360deg)}}'+
'@keyframes vdjngPulse{0%,100%{box-shadow:0 0 14px #ff2ea6,0 0 34px #00b0ff66}50%{box-shadow:0 0 26px #ff2ea6,0 0 54px #00e67688}}'+
'@keyframes vdjngFloat{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-4px) scale(1.06)}}'+
'@keyframes vdjngShine{0%{left:-70%}55%,100%{left:130%}}'+
'@keyframes vdjngBadge{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(8deg) scale(1.18)}}'+
'#vdj-ng-card{position:relative;overflow:hidden;background:linear-gradient(160deg,#3a0a2e,#0a1e3a);color:#fff;border:2px solid #ff2ea6;border-radius:18px;padding:14px 10px;font-weight:900;cursor:pointer;width:100%;text-align:center;animation:vdjngPulse 2.2s ease-in-out infinite;-webkit-tap-highlight-color:transparent;touch-action:manipulation}'+
'#vdj-ng-card:active{transform:scale(.97)}'+
'#vdj-ng-card .ng-shine{position:absolute;top:0;bottom:0;width:45%;background:linear-gradient(100deg,transparent,#ffffff55,transparent);animation:vdjngShine 2.8s ease-in-out infinite;pointer-events:none}'+
'#vdj-ng-card .ng-logo{position:relative;display:block;width:72px;height:72px;margin:0 auto 6px}'+
'#vdj-ng-card .ng-ring{position:absolute;inset:0;border-radius:50%;background:conic-gradient(#ff2ea6,#ffd600,#00e676,#00b0ff,#7c4dff,#ff2ea6);animation:vdjngSpin 3.5s linear infinite}'+
'#vdj-ng-card .ng-core{position:absolute;inset:5px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#263746,#050914 70%);font-size:34px;line-height:62px;animation:vdjngFloat 2s ease-in-out infinite}'+
'#vdj-ng-card .ng-badge{position:absolute;top:-6px;right:-14px;background:#ff2ea6;color:#fff;font-size:11px;padding:2px 7px;border-radius:99px;animation:vdjngBadge 1.6s ease-in-out infinite}'+
'#vdj-ng-view .gg{display:grid!important;grid-template-columns:repeat(2,1fr);gap:10px;visibility:visible!important;opacity:1!important}'+
'#vdj-ng-view .vdj-ng-tile{display:block!important;visibility:visible!important;opacity:1!important;background:linear-gradient(160deg,#06281c,#0a1e3a);color:#fff;border:2px solid #00e676;border-radius:18px;padding:14px 8px;font-weight:900;cursor:pointer;width:100%;min-height:118px;touch-action:manipulation}'+
'@media (prefers-reduced-motion:reduce){#vdj-ng-card,#vdj-ng-card *{animation:none!important}}';
(document.head||document.documentElement).appendChild(css);
function folderList(){
 var cards=document.querySelectorAll('button,a,div'),best=null;
 for(var i=0;i<cards.length;i++){var t=cards[i].textContent||'';
  if(/Action\s*&\s*Racing/.test(t)&&/games/.test(t)&&t.length<90&&!cards[i].querySelector('.v29fv')&&cards[i].children.length<6&&cards[i].parentNode&&cards[i].parentNode.children.length>1)
   if(!best||t.length<(best.textContent||'').length)best=cards[i];}
 return best?{card:best,list:best.parentNode}:null;}
function tileBtn(g){
 var d=document.createElement('button');d.type='button';d.className='gc v11t v29t vdj-ng-tile';
 d.setAttribute('data-vdjng',g.id);
 d.innerHTML='<span style="display:block;width:64px;height:64px;margin:0 auto 6px;border-radius:50%;background:radial-gradient(circle,#0b2a1e 34%,#263746 62%,#00e676 64%,#00b0ff);box-shadow:0 0 22px #00e67688;font-size:34px;line-height:64px">'+g.icon+'</span><b style="font-size:16px">'+g.title+'</b><small style="display:block">'+g.sub+'</small><em class="v9top">🆕 NEW</em>';
 var opened=0;function go(e){e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();
  var now=Date.now();if(now-opened<600)return;opened=now;g.open();}
 d.addEventListener('pointerdown',go,true);d.addEventListener('click',go,true);return d;}
function buildInner(v){
 v.innerHTML='<div class="v29fh"><button class="v29bk" type="button">‹ Folders</button><div class="v29ft"><b>🆕 NEW GAME</b><small></small></div></div><div class="gg v11g v29fg"></div>';
 var bk=v.querySelector('.v29bk'),last=0;
 function back(e){e.preventDefault();e.stopPropagation();var n=Date.now();if(n-last<600)return;last=n;closeView();}
 bk.addEventListener('pointerdown',back,true);bk.addEventListener('click',back,true);
 SIG='';}
function view(){
 var v=document.getElementById('vdj-ng-view');
 if(!v){v=document.createElement('div');v.id='vdj-ng-view';v.className='v29fv';v.style.display='none';buildInner(v);}
 else if(!v.querySelector('.gg')||!v.querySelector('.v29bk'))buildInner(v); /* hub wipe self-heal */
 /* view sadhai folder list kai chheu ma — purano hidden hub ma hoina */
 var fl=folderList();
 if(fl&&fl.list.parentNode&&(v.parentNode!==fl.list.parentNode||v.previousSibling!==fl.list))
  fl.list.parentNode.insertBefore(v,fl.list.nextSibling);
 return v;}
function openView(){var v=view();if(!v||!v.parentNode)return;
 document.querySelectorAll('.v29fv').forEach(function(x){if(x!==v)x.style.display='none';});
 var fl=folderList();if(fl)fl.list.style.display='none';
 v.style.setProperty('display','block','important');render(true);}
function closeView(){var v=document.getElementById('vdj-ng-view');if(v)v.style.display='none';
 var fl=folderList();if(fl)fl.list.style.display='';}
function card(){
 var fl=folderList();if(!fl)return;
 var c=document.getElementById('vdj-ng-card');
 if(!c){c=document.createElement('button');c.id='vdj-ng-card';c.type='button';
  c.innerHTML='<span class="ng-shine"></span><span class="ng-logo"><span class="ng-ring"></span><span class="ng-core">🎮</span><span class="ng-badge">NEW</span></span><b style="font-size:17px">🆕 NEW GAME</b><small class="ng-count" style="display:block"></small>';
  var last=0;function go(e){e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();
   var n=Date.now();if(n-last<600)return;last=n;openView();}
  c.addEventListener('pointerdown',go,true);c.addEventListener('click',go,true);}
 if(c.parentNode!==fl.list)fl.list.insertBefore(c,fl.list.firstChild);
 var sm=c.querySelector('.ng-count'),txt=REG.length+' games';
 if(sm&&sm.textContent!==txt)sm.textContent=txt;}
function counts(){
 document.querySelectorAll('.v29fv').forEach(function(v){
  if(v.id==='vdj-ng-view')return;
  var grid=v.querySelector('.gg'),sm=v.querySelector('.v29ft small');
  if(!grid||!sm)return;
  var n=0;grid.querySelectorAll('.gc').forEach(function(t){
   if(t.id!=='vdjcc-tile'&&t.id!=='vdjck-tile')n++;});
  if(n&&sm.textContent!==n+' games')sm.textContent=n+' games';});}
function render(force){
 card();var v=view();if(!v)return;
 var sig=REG.map(function(g){return g.id;}).join(',');
 var grid=v.querySelector('.gg');
 /* actual DOM check — hub wipe/replace bhaye SIG ustai bhaye pani heal */
 var have=grid?Array.prototype.map.call(grid.querySelectorAll('.vdj-ng-tile'),function(t){return t.getAttribute('data-vdjng');}).join(','):'';
 if(force||sig!==SIG||have!==sig){SIG=sig;if(!grid){buildInner(v);grid=v.querySelector('.gg');}
  grid.innerHTML='';
  REG.forEach(function(g){grid.appendChild(tileBtn(g));});}
 var sm=v.querySelector('.v29ft small'),txt=REG.length+' games';
 if(sm&&sm.textContent!==txt)sm.textContent=txt;
 counts();}
document.addEventListener('input',function(e){
 var inp=e.target;if(!inp||!/search/i.test((inp.placeholder||'')+' '+(inp.id||'')+' '+(inp.className||'')))return;
 var q=(inp.value||'').trim().toLowerCase();if(!q)return;
 var hits=REG.filter(function(g){return g.title.toLowerCase().indexOf(q)>-1||g.id.indexOf(q)>-1;});
 if(!hits.length)return;
 setTimeout(function(){
  document.querySelectorAll('div,p,span,small').forEach(function(el){
   if(el.children.length===0&&/^\s*0\s+found\s*$/i.test(el.textContent||''))
    el.textContent=hits.length+' found';});
  var grids=document.querySelectorAll('.gg'),grid=null;
  for(var gi=0;gi<grids.length&&!grid;gi++){if(!grids[gi].closest('#vdj-ng-view')&&grids[gi].compareDocumentPosition(inp)&2)grid=grids[gi];}
  if(!grid)return;
  hits.forEach(function(g){
   if(!grid.querySelector('[data-vdjng="'+g.id+'"]'))grid.insertBefore(tileBtn(g),grid.firstChild);});
 },350);},true);
try{var moT=0;new MutationObserver(function(){
 var v=document.getElementById('vdj-ng-view');
 if(!v||v.style.display==='none')return;
 var grid=v.querySelector('.gg');
 if(grid&&grid.querySelectorAll('.vdj-ng-tile').length===REG.length)return;
 clearTimeout(moT);moT=setTimeout(function(){render();},60);
}).observe(document.documentElement,{childList:true,subtree:true});}catch(e){}
setInterval(render,1200);render();
window.__vdjNewGames=REG;window.__vdjOpenNewGames=openView;
})();
