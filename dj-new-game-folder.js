/* VDJ All Games registry v5 (2026-12-28, Dfn screenshot: bahira show vayo)
   Car Circle + Cricket Pro + future new games Games > All Games category
   bhitra MATRA — main flat list/bahira kahilei hoina (v4 fallback hataiyo).
   Register: window.__vdjRegisterNewGame({id,title,sub,icon,open})
   Legacy category tiles (#vdjcc-tile/#vdjck-tile) hide — duplicate nahos. */
(function(){'use strict';if(window.__vdjNewGameFolder>=5)return;window.__vdjNewGameFolder=5;
var REG=[];
function reg(g){if(!g||!g.id)return;for(var i=0;i<REG.length;i++)if(REG[i].id===g.id){REG[i]=g;render();return;}REG.push(g);render();}
window.__vdjRegisterNewGame=reg;
reg({id:'carcircle',title:'VDJ Car Circle',sub:'Tap merge • sound 🔊',icon:'🚗',open:function(){if(window.__vdjCarCircleOpen)window.__vdjCarCircleOpen();}});
reg({id:'cricketpro',title:'VDJ Cricket Pro',sub:'Chase • commentary 🎙',icon:'🏏',open:function(){if(window.__vdjCricketOpen)window.__vdjCricketOpen();}});
var css=document.createElement('style');css.textContent=
'#vdjcc-tile,#vdjck-tile,#vdj-ng-card,#vdj-ng-view{display:none!important}'+
'.vdj-ag-tile{display:block!important;visibility:visible!important;opacity:1!important;background:linear-gradient(160deg,#06281c,#0a1e3a);color:#fff;border:2px solid #00e676;border-radius:18px;padding:14px 8px;font-weight:900;cursor:pointer;width:100%;min-height:118px;touch-action:manipulation}';
(document.head||document.documentElement).appendChild(css);
function cleanup(){ /* v3 NEW GAME folder remove + folder list restore */
 var c=document.getElementById('vdj-ng-card');if(c)c.remove();
 document.querySelectorAll('button,a').forEach(function(el){
  if(/^\s*🆕\s*NEW GAME/.test(el.textContent||'')&&(el.textContent||'').length<60)el.remove();});
 var v=document.getElementById('vdj-ng-view');
 if(v){var sib=v.previousElementSibling;v.remove();if(sib&&sib.style)sib.style.display='';}}
function allGrid(){
 var views=document.querySelectorAll('.v29fv'),i,h;
 for(i=0;i<views.length;i++){h=views[i].querySelector('.v29fh .v29ft b')||views[i].querySelector('.v29fh');
  if(h&&/all\s*games/i.test(h.textContent||''))return{grid:views[i].querySelector('.gg.v29fg')||views[i].querySelector('.gg'),view:views[i]};}
 /* NO fallback: main flat list (bahira) ma tile kahilei nahalne.
    All Games category view (.v29fv, header 'All games') matra target. */
 return null;}
function tileBtn(g){
 var d=document.createElement('button');d.type='button';d.className='gc v11t v29t vdj-ag-tile';
 d.setAttribute('data-vdjng',g.id);
 d.innerHTML='<span style="display:block;width:64px;height:64px;margin:0 auto 6px;border-radius:50%;background:radial-gradient(circle,#0b2a1e 34%,#263746 62%,#00e676 64%,#00b0ff);box-shadow:0 0 22px #00e67688;font-size:34px;line-height:64px">'+g.icon+'</span><b style="font-size:16px">'+g.title+'</b><small style="display:block">'+g.sub+'</small><em class="v9top">🆕 NEW</em>';
 var opened=0;function go(e){e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();
  var now=Date.now();if(now-opened<600)return;opened=now;g.open();}
 d.addEventListener('pointerdown',go,true);d.addEventListener('click',go,true);return d;}
function render(){
 cleanup();
 var ag=allGrid();
 if(!ag||!ag.grid){ /* All Games view chhaina bhane bahira stray tile hataune (search chhodera) */
  document.querySelectorAll('.vdj-ag-tile').forEach(function(t){
   if(!t.closest('#sr')&&t.getAttribute('data-vdjsearch')!=='1')t.remove();});
  return;}
 /* tiles All Games grid ko agadi, order REG jasari; wipe bhaye self-heal */
 for(var i=REG.length-1;i>=0;i--){var g=REG[i];
  var ex=ag.grid.querySelector('[data-vdjng="'+g.id+'"]');
  if(!ex)ag.grid.insertBefore(tileBtn(g),ag.grid.firstChild);
  else if(ag.grid.children[i]!==ex)ag.grid.insertBefore(ex,ag.grid.children[i]||null);}
 /* duplicate tile aru grid ma bhaye hataune (search result chhodera) */
 document.querySelectorAll('.vdj-ag-tile').forEach(function(t){
  if(t.parentNode!==ag.grid&&!t.closest('#sr')&&t.getAttribute('data-vdjsearch')!=='1')t.remove();});
 if(ag.view){var sm=ag.view.querySelector('.v29ft small');
  if(sm){var n=0;ag.grid.querySelectorAll('.gc').forEach(function(t){
    if(t.id!=='vdjcc-tile'&&t.id!=='vdjck-tile')n++;});
   if(n&&sm.textContent!==n+' games')sm.textContent=n+' games';}}}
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
  for(var gi=0;gi<grids.length&&!grid;gi++){var ag=allGrid();
   if(grids[gi]!==(ag&&ag.grid)&&grids[gi].compareDocumentPosition(inp)&2)grid=grids[gi];}
  if(!grid)return;
  hits.forEach(function(g){
   if(!grid.querySelector('[data-vdjng="'+g.id+'"]')){
    var t=tileBtn(g);t.setAttribute('data-vdjsearch','1');grid.insertBefore(t,grid.firstChild);}});
 },350);},true);
document.addEventListener('click',function(){setTimeout(render,60);setTimeout(render,350);},true);
setInterval(render,1200);render();
window.__vdjNewGames=REG;
})();
