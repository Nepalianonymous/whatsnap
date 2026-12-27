/* VDJ Car Circle v7 — original clean-room game by DjNeshan. v5: play fix (capture click vs hub delegation, tap anywhere, no alert freeze, roundRect fallback). v4: tile ONLY inside Games folder Action & Racing category (removed elsewhere incl. Ludo/main), leaderboard/score like other games (vx8Best best + Top-10 tab). */
(function(){if(window.__vdjCarCircle)return;window.__vdjCarCircle=1;
var css=document.createElement('style');css.textContent='#vdjcc{position:fixed;touch-action:none;inset:0;z-index:2147483647 !important;background:radial-gradient(circle at 50% 42%,#0b2a1e,#050d18 70%);display:none;flex-direction:column;align-items:center;color:#fff;font-family:system-ui}#vdjcc.on{display:flex}#vdjcc canvas{flex:1;width:100%;touch-action:none}#vdjcc .bar{width:100%;display:flex;justify-content:space-between;align-items:center;padding:12px 16px;box-sizing:border-box}#vdjcc button{background:#12263a;color:#fff;border:1px solid #2b4a66;border-radius:999px;padding:9px 16px;font-weight:800;cursor:pointer}';
document.head.appendChild(css);
var wrap=document.createElement('div');wrap.id='vdjcc';
wrap.innerHTML='<div class="bar"><b>🚗 VDJ Car Circle</b><span id="vdjcc-info"></span><button id="vdjcc-x">✕ Close</button></div><canvas id="vdjcc-cv"></canvas><div id="vdjcc-msg" style="display:none;position:absolute;inset:0;align-items:center;justify-content:center;text-align:center;font-size:26px;font-weight:900;background:rgba(3,10,20,.55);padding:24px"></div><div style="padding:10px">👆 Tap anywhere to send the car into the circle!</div>';
function mount(){if(!document.body)return setTimeout(mount,300);document.body.appendChild(wrap);init();}
var msgCb=null;function showMsg(html,cb){var m=document.getElementById('vdjcc-msg');msgCb=cb;if(m){m.innerHTML=html;m.style.display='flex';}playing=false;cancelAnimationFrame(raf);}
var cv,ctx,W,H,cars=[],incoming,level=1,left=8,score=0,playing=false,raf,last=0,speed=0.55;
var COLORS=['#00e676','#40c4ff','#ffea00','#ff9100','#ff4081','#b388ff','#ffffff'];
var AC=null;function snd(f,d,type,vol,slide){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();var o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,AC.currentTime);if(slide)o.frequency.exponentialRampToValueAtTime(slide,AC.currentTime+d);g.gain.setValueAtTime(vol||.18,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d);}catch(e){}}
function sndTap(){snd(220,.35,'sawtooth',.10,660);}function sndMerge(){snd(660,.15,'sine',.2);setTimeout(function(){snd(990,.2,'sine',.2);},90);}
function sndCrash(){snd(160,.5,'square',.22,45);}function sndWin(){[523,659,784,1046].forEach(function(f,i){setTimeout(function(){snd(f,.28,'triangle',.22);},i*130);});}
window.__vdjCarCircleSnd={tap:sndTap,merge:sndMerge,crash:sndCrash,win:sndWin};
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
function best(){return (ls('vx8Best')||{}).carcircle||0;}
function cleanName(v){if(typeof v!=='string')return '';v=v.replace(/[<>&👑\u{1F451}]/gu,'').replace(/\s+/g,' ').trim().replace(/\s*[·•|].*$/,'').trim();return (/^(player|guest|user)$/i.test(v)||v.length<2)?'':v.slice(0,20);}
function rawName(k){try{var v=localStorage.getItem(k);if(!v)return '';try{var j=JSON.parse(v);if(typeof j==='string')return cleanName(j);if(j&&typeof j==='object'){var ks=['n','name','u','username','user','displayName','nick'];for(var i=0;i<ks.length;i++){var c=cleanName(j[ks[i]]);if(c)return c;}}return '';}catch(e){return cleanName(v);}}catch(e){return '';}}
function playerName(){var ks=['vx9Name','vx12Me','vx24me','vx8Name','name','username'];for(var i=0;i<ks.length;i++){var n=rawName(ks[i]);if(n)return n;}
 var els=document.querySelectorAll('button,div,span,b');for(var j=0;j<els.length;j++){var t=(els[j].textContent||'').trim();if(t.length<40&&/👑/.test(t)){var c=cleanName(t);if(c)return c;}}
 return 'Player';}
function lbList(){var a=ls('vdjccLB')||[];if(!Array.isArray(a))return [];var me=playerName(),changed=false,out=[];
 a.forEach(function(e){if(!e||typeof e.s!=='number')return;var n=cleanName(e.n);if(!n&&me!=='Player'){n=me;changed=true;}if(!n)n='Player';
  var f=null;out.forEach(function(x){if(x.n.toLowerCase()===n.toLowerCase())f=x;});
  if(f){if(e.s>f.s){f.s=e.s;f.t=e.t||f.t;}changed=true;}else out.push({n:n,s:e.s,t:e.t||0});});
 out.sort(function(x,y){return y.s-x.s;});out=out.slice(0,10);if(changed)ls('vdjccLB',out);return out;}
function saveScore(){if(score<=0)return;var b=ls('vx8Best')||{};if(score>(b.carcircle||0)){b.carcircle=score;ls('vx8Best',b);}
 var name=playerName(),a=lbList(),f=null;
 a.forEach(function(e){if(e.n&&e.n.toLowerCase()===name.toLowerCase())f=e;});
 if(f){if(score>f.s){f.s=score;f.t=Date.now();}}else a.push({n:name,s:score,t:Date.now()});
 a.sort(function(x,y){return y.s-x.s;});ls('vdjccLB',a.slice(0,10));}
window.__vdjCarCircleLB={list:lbList,best:best,save:saveScore,name:playerName};
function info(){var e=document.getElementById('vdjcc-info');if(e)e.textContent='Level '+level+' • Left '+left+' • Score '+score+' • Best '+Math.max(best(),score);}
function reset(lv){level=lv;left=6+lv*2;speed=0.45+lv*0.07;cars=[];var n=4+lv;for(var i=0;i<n;i++)cars.push({a:i/n*Math.PI*2,c:COLORS[i%COLORS.length]});newIncoming();info();}
function newIncoming(){incoming={y:0,c:COLORS[Math.floor(Math.random()*COLORS.length)],go:false};}
function geom(){var cx=W/2,cy=H*0.52,R=Math.min(W,H)*0.30;return{cx:cx,cy:cy,R:R};}
function rr(x,y,w,h,r){if(ctx.roundRect){ctx.roundRect(x,y,w,h,r);return;}ctx.rect(x,y,w,h);}
function drawCar(x,y,ang,c){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.shadowColor=c;ctx.shadowBlur=16;ctx.fillStyle=c;var w=16,h=30;ctx.beginPath();rr(-w/2,-h/2,w,h,6);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='rgba(10,20,35,.85)';ctx.beginPath();rr(-w/2+3,-h/2+6,w-6,9,3);ctx.fill();ctx.beginPath();rr(-w/2+3,h/2-13,w-6,8,3);ctx.fill();ctx.fillStyle='#fff9c4';ctx.fillRect(-w/2+2,-h/2,4,3);ctx.fillRect(w/2-6,-h/2,4,3);ctx.restore();}
function frame(t){if(!playing)return;var dt=Math.min(0.05,(t-last)/1000||0.016);last=t;
 ctx.clearRect(0,0,W,H);var g=geom();
 // roads
 ctx.strokeStyle='#263746';ctx.lineWidth=54;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(g.cx,0);ctx.lineTo(g.cx,g.cy-g.R);ctx.stroke();
 ctx.beginPath();ctx.moveTo(g.cx,g.cy+g.R);ctx.lineTo(g.cx,H);ctx.stroke();
 ctx.beginPath();ctx.arc(g.cx,g.cy,g.R,0,Math.PI*2);ctx.stroke();
 ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2;ctx.setLineDash([10,12]);
 ctx.beginPath();ctx.arc(g.cx,g.cy,g.R,0,Math.PI*2);ctx.stroke();
 ctx.beginPath();ctx.moveTo(g.cx,0);ctx.lineTo(g.cx,g.cy-g.R-27);ctx.stroke();ctx.setLineDash([]);
 // green entry guide
 ctx.strokeStyle='#00e676';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(g.cx-27,0);ctx.lineTo(g.cx-27,g.cy-g.R-10);ctx.moveTo(g.cx+27,0);ctx.lineTo(g.cx+27,g.cy-g.R-10);ctx.stroke();
 ctx.fillStyle='#00e676';ctx.beginPath();ctx.moveTo(g.cx,g.cy-g.R-46);ctx.lineTo(g.cx-13,g.cy-g.R-22);ctx.lineTo(g.cx+13,g.cy-g.R-22);ctx.closePath();ctx.fill();
 // center count
 var grad=ctx.createRadialGradient(g.cx,g.cy,10,g.cx,g.cy,Math.max(12,g.R-30));grad.addColorStop(0,'rgba(0,230,118,.35)');grad.addColorStop(1,'rgba(0,230,118,0)');
 ctx.fillStyle=grad;ctx.beginPath();ctx.arc(g.cx,g.cy,Math.max(10,g.R-28),0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#00e676';ctx.font='900 64px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(left,g.cx,g.cy);
 // circle cars
 cars.forEach(function(car){car.a+=speed*dt;var x=g.cx+Math.cos(car.a)*g.R,y=g.cy+Math.sin(car.a)*g.R;drawCar(x,y,car.a+Math.PI/2+Math.PI/2,car.c);});
 // incoming car from top
 if(incoming){if(!incoming.go)incoming.y=Math.max(46,g.cy-g.R-96);else incoming.y+=520*dt;
  drawCar(g.cx,incoming.y,Math.PI,incoming.c);
  if(incoming.go&&incoming.y>=g.cy-g.R){ // merge at top angle -PI/2
   var entry=-Math.PI/2,crash=false;
   cars.forEach(function(car){var d=Math.abs(((car.a-entry+Math.PI*3)%(Math.PI*2))-Math.PI);if(d<0.34)crash=true;});
   if(crash){sndCrash();saveScore();playing=false;info();showMsg('💥 Crash!<br>Score '+score+'<br><small>Tap to retry Level '+level+'</small>',function(){reset(level);});}
   else{sndMerge();cars.push({a:entry,c:incoming.c});left--;score+=10;info();
    if(left<=0){sndWin();score+=50;saveScore();var doneLv=level;showMsg('🏆 Level '+doneLv+' Complete!<br>+50 bonus<br><small>Tap for Level '+(doneLv+1)+'</small>',function(){reset(doneLv+1);});}
    else newIncoming();}
  }}
 raf=requestAnimationFrame(frame);}
function resize(){if(!cv)return;var r=cv.getBoundingClientRect();if(r.width<50||r.height<50)r={width:window.innerWidth||390,height:(window.innerHeight||640)-110};var d=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);}
function init(){cv=document.getElementById('vdjcc-cv');ctx=cv.getContext('2d');
 var x=document.getElementById('vdjcc-x');
 x.addEventListener('pointerdown',function(e){e.stopPropagation();});
 x.onclick=function(e){e.stopPropagation();saveScore();wrap.classList.remove('on');wrap.style.removeProperty('display');playing=false;cancelAnimationFrame(raf);var m=document.getElementById('vdjcc-msg');if(m)m.style.display='none';};
 wrap.addEventListener('pointerdown',function(e){if(e.target===x)return;e.preventDefault();
  var m=document.getElementById('vdjcc-msg');
  if(m&&m.style.display==='flex'){m.style.display='none';if(msgCb){var cb=msgCb;msgCb=null;cb();}playing=true;last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);return;}
  if(incoming&&!incoming.go){incoming.go=true;sndTap();}});
 window.addEventListener('resize',function(){if(playing)resize();});}

function openGame(){document.body.appendChild(wrap);wrap.style.setProperty('z-index','2147483647','important');wrap.style.setProperty('position','fixed','important');wrap.style.setProperty('display','flex','important');if(!cv)init();
 var m=document.getElementById('vdjcc-msg');if(m)m.style.display='none';msgCb=null;
 wrap.classList.add('on');sndMerge();reset(level);playing=true;last=performance.now();
 requestAnimationFrame(function(){resize();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);});}
window.__vdjCarCircleOpen=openGame;
function racingGrid(){ // ONLY Games folder > Action & Racing category view
 var views=document.querySelectorAll('.v29fv');
 for(var i=0;i<views.length;i++){var h=views[i].querySelector('.v29fh');
  if(h&&/Action\s*&\s*Racing/i.test(h.textContent||''))return views[i].querySelector('.gg.v29fg')||views[i].querySelector('.gg');}
 return null;}
function tile(){
 var grid=racingGrid(),ex=document.getElementById('vdjcc-tile');
 if(!grid){if(ex)ex.remove();return;} // main/Ludo/board/other folder: remove
 if(ex&&ex.parentNode===grid)return;
 if(ex)ex.remove();
 var d=document.createElement('button');d.id='vdjcc-tile';d.type='button';
 d.className='gc v11t v29t';d.setAttribute('data-vdjcc','1');d.setAttribute('role','button');
 var top=lbList()[0];
 d.innerHTML='<span style="display:block;width:64px;height:64px;margin:0 auto 6px;border-radius:50%;background:radial-gradient(circle,#0b2a1e 34%,#263746 36%,#263746 62%,#00e676 64%,#00b0ff);box-shadow:0 0 22px #00e67688,inset 0 0 0 3px #ffffff55;font-size:34px;line-height:64px">🚗</span><b style="font-size:16px">VDJ Car Circle</b><small>Tap merge • sound 🔊'+(best()?' · best '+best():'')+'</small>'+(top?'<em class="v9top">🏆 '+top.n+' '+top.s+'</em>':'<em class="v9top">🏆 No record yet</em>');
 d.style.cssText='background:linear-gradient(160deg,#06281c,#0a1e3a);color:#fff;border:2px solid #00e676;border-radius:18px;padding:14px 8px;font-weight:900;cursor:pointer;width:100%;min-height:118px;box-shadow:0 10px 28px rgba(0,230,118,.4)';
 var opened=0;function go(e){e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();var now=Date.now();if(now-opened<600)return;opened=now;openGame();}
 d.addEventListener('pointerdown',go,true);d.addEventListener('click',go,true);
 grid.insertBefore(d,grid.firstChild);}
function lbTab(){ // leaderboard tab like other games (.v9lbh)
 var host=document.querySelector('.v9lbh');if(!host)return;
 var tabs=host.querySelector('.v9tabs');if(!tabs||tabs.querySelector('[data-lbt="carcircle"]'))return;
 var b=document.createElement('button');b.type='button';b.setAttribute('data-lbt','carcircle');b.textContent='🚗 VDJ Car Circle';
 b.onclick=function(e){e.stopPropagation();tabs.querySelectorAll('button').forEach(function(x){x.classList.remove('on');});b.classList.add('on');
  var box=host.querySelector('.v9lb');if(!box)return;var a=lbList(),me=playerName().toLowerCase();
  box.innerHTML=a.length?a.map(function(en,i){return '<div class="v9lr'+(en.n.toLowerCase()===me?' me':'')+'"><i>'+(['🥇','🥈','🥉'][i]||(i+1))+'</i><span>'+en.n.replace(/[<>&]/g,'')+'</span><b>'+en.s+' pts</b></div>';}).join(''):'<div class="v9lbe">No scores yet — be the first! 🏁</div>';};
 tabs.appendChild(b);}
document.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('#vdjcc-tile'):null;if(t&&!wrap.classList.contains('on')){e.preventDefault();e.stopPropagation();openGame();}},true);
function tick(){tile();lbTab();}
setInterval(tick,800);
mount();tick();
})();
