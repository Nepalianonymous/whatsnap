/* VDJ NEW GAME folder v1 (2026-12-28, Dfn order)
   Games folder bhitra sadhai "🆕 NEW GAME" folder — naya game jati add
   huncha, sabai tesmai baschha. Car Circle + Cricket Pro yahi folder ma.
   Future game: window.__vdjRegisterNewGame({id,title,sub,icon,open})
   call gare pugchha — tile auto NEW GAME folder ma aauchha, search/count
   pani auto milchha. Purano games/folders chhoiyena. */
(function(){'use strict';if(window.__vdjNewGameFolder)return;window.__vdjNewGameFolder=1;
var REG=[];
function reg(g){if(!g||!g.id)return;for(var i=0;i<REG.length;i++)if(REG[i].id===g.id){REG[i]=g;render();return;}REG.push(g);render();}
window.__vdjRegisterNewGame=reg;
reg({id:'carcircle',title:'VDJ Car Circle',sub:'Tap merge • sound 🔊',icon:'🚗',open:function(){if(window.__vdjCarCircleOpen)window.__vdjCarCircleOpen();}});
reg({id:'cricketpro',title:'VDJ Cricket Pro',sub:'Chase • commentary 🎙',icon:'🏏',open:function(){if(window.__vdjCricketOpen)window.__vdjCricketOpen();}});
var css=document.createElement('style');css.textContent=
'#vdjcc-tile,#vdjck-tile{display:none!important}'+
'#vdj-ng-card{background:linear-gradient(160deg,#3a0a2e,#0a1e3a);color:#fff;border:2px solid #ff2ea6;border-radius:18px;padding:16px 10px;font-weight:900;cursor:pointer;width:100%;box-shadow:0 10px 28px rgba(255,46,166,.45);text-align:center}'+
'#vdj-ng-view .gc{background:linear-gradient(160deg,#06281c,#0a1e3a);color:#fff;border:2px solid #00e676;border-radius:18px;padding:14px 8px;font-weight:900;cursor:pointer;width:100%;min-height:118px}';
(document.head||document.documentElement).appendChild(css);
function hub(){var v=document.querySelector('.v29fv');return v?v.parentNode:null;}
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
function view(){
 var h=hub();if(!h)return null;
 var v=document.getElementById('vdj-ng-view');
 if(!v){v=document.createElement('div');v.id='vdj-ng-view';v.className='v29fv';v.style.display='none';
  v.innerHTML='<div class="v29fh"><button class="v29bk" type="button">‹ Folders</button><div class="v29ft"><b>🆕 NEW GAME</b><small></small></div></div><div class="gg v11g v29fg"></div>';
  v.querySelector('.v29bk').addEventListener('click',function(e){e.stopPropagation();closeView();});
  h.appendChild(v);}
 return v;}
function openView(){var v=view();if(!v)return;
 document.querySelectorAll('.v29fv').forEach(function(x){x.style.display=(x===v?'':'none');});
 var fl=folderList();if(fl)fl.list.style.display='none';render();}
function closeView(){var v=document.getElementById('vdj-ng-view');if(v)v.style.display='none';
 var fl=folderList();if(fl)fl.list.style.display='';}
function card(){
 var fl=folderList();if(!fl)return;
 var c=document.getElementById('vdj-ng-card');
 if(!c){c=document.createElement('button');c.id='vdj-ng-card';c.type='button';
  c.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();openView();},true);}
 if(c.parentNode!==fl.list)fl.list.insertBefore(c,fl.list.firstChild);
 c.innerHTML='<span style="font-size:34px;display:block">🆕</span><b style="font-size:17px">NEW GAME</b><small style="display:block">'+REG.length+' games</small>';}
function counts(){
 document.querySelectorAll('.v29fv').forEach(function(v){
  if(v.id==='vdj-ng-view')return;
  var grid=v.querySelector('.gg'),sm=v.querySelector('.v29ft small');
  if(!grid||!sm)return;
  var n=0;grid.querySelectorAll('.gc').forEach(function(t){
   if(t.id!=='vdjcc-tile'&&t.id!=='vdjck-tile')n++;});
  if(n)sm.textContent=n+' games';});}
function render(){
 card();var v=view();if(!v)return;
 var grid=v.querySelector('.gg');grid.innerHTML='';
 REG.forEach(function(g){grid.appendChild(tileBtn(g));});
 var sm=v.querySelector('.v29ft small');if(sm)sm.textContent=REG.length+' games';
 counts();}
/* search fix: naya game search garda result ma dekhaune */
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
setInterval(render,1200);render();
window.__vdjNewGames=REG;
})();
