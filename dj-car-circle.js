/* VDJ Car Circle v3 — original clean-room game by DjNeshan. v3: NO fixed main-menu button, games-folder tile only (HD logo) + WebAudio sound effects. */
(function(){if(window.__vdjCarCircle)return;window.__vdjCarCircle=1;
var css=document.createElement('style');css.textContent='#vdjcc{position:fixed;inset:0;z-index:2147483001;background:radial-gradient(circle at 50% 42%,#0b2a1e,#050d18 70%);display:none;flex-direction:column;align-items:center;color:#fff;font-family:system-ui}#vdjcc.on{display:flex}#vdjcc canvas{flex:1;width:100%;touch-action:none}#vdjcc .bar{width:100%;display:flex;justify-content:space-between;align-items:center;padding:12px 16px;box-sizing:border-box}#vdjcc button{background:#12263a;color:#fff;border:1px solid #2b4a66;border-radius:999px;padding:9px 16px;font-weight:800;cursor:pointer}';
document.head.appendChild(css);
var wrap=document.createElement('div');wrap.id='vdjcc';
wrap.innerHTML='<div class="bar"><b>🚗 VDJ Car Circle</b><span id="vdjcc-info"></span><button id="vdjcc-x">✕ Close</button></div><canvas id="vdjcc-cv"></canvas><div style="padding:10px">👆 Tap anywhere to send the car into the circle!</div>';
function mount(){if(!document.body)return setTimeout(mount,300);document.body.appendChild(wrap);init();}
var cv,ctx,W,H,cars=[],incoming,level=1,left=8,score=0,playing=false,raf,last=0,speed=0.55;
var COLORS=['#00e676','#40c4ff','#ffea00','#ff9100','#ff4081','#b388ff','#ffffff'];
var AC=null;function snd(f,d,type,vol,slide){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();var o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,AC.currentTime);if(slide)o.frequency.exponentialRampToValueAtTime(slide,AC.currentTime+d);g.gain.setValueAtTime(vol||.18,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d);}catch(e){}}
function sndTap(){snd(220,.35,'sawtooth',.10,660);}function sndMerge(){snd(660,.15,'sine',.2);setTimeout(function(){snd(990,.2,'sine',.2);},90);}
function sndCrash(){snd(160,.5,'square',.22,45);}function sndWin(){[523,659,784,1046].forEach(function(f,i){setTimeout(function(){snd(f,.28,'triangle',.22);},i*130);});}
window.__vdjCarCircleSnd={tap:sndTap,merge:sndMerge,crash:sndCrash,win:sndWin};
function info(){var e=document.getElementById('vdjcc-info');if(e)e.textContent='Level '+level+' • Left '+left+' • Score '+score;}
function reset(lv){level=lv;left=6+lv*2;speed=0.45+lv*0.07;cars=[];var n=4+lv;for(var i=0;i<n;i++)cars.push({a:i/n*Math.PI*2,c:COLORS[i%COLORS.length]});newIncoming();info();}
function newIncoming(){incoming={y:0,c:COLORS[Math.floor(Math.random()*COLORS.length)],go:false};}
function geom(){var cx=W/2,cy=H*0.52,R=Math.min(W,H)*0.30;return{cx:cx,cy:cy,R:R};}
function drawCar(x,y,ang,c){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.shadowColor=c;ctx.shadowBlur=16;ctx.fillStyle=c;var w=16,h=30;ctx.beginPath();ctx.roundRect(-w/2,-h/2,w,h,6);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='rgba(10,20,35,.85)';ctx.beginPath();ctx.roundRect(-w/2+3,-h/2+6,w-6,9,3);ctx.fill();ctx.beginPath();ctx.roundRect(-w/2+3,h/2-13,w-6,8,3);ctx.fill();ctx.fillStyle='#fff9c4';ctx.fillRect(-w/2+2,-h/2,4,3);ctx.fillRect(w/2-6,-h/2,4,3);ctx.restore();}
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
 var grad=ctx.createRadialGradient(g.cx,g.cy,10,g.cx,g.cy,g.R-30);grad.addColorStop(0,'rgba(0,230,118,.35)');grad.addColorStop(1,'rgba(0,230,118,0)');
 ctx.fillStyle=grad;ctx.beginPath();ctx.arc(g.cx,g.cy,g.R-28,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#00e676';ctx.font='900 64px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(left,g.cx,g.cy);
 // circle cars
 cars.forEach(function(car){car.a+=speed*dt;var x=g.cx+Math.cos(car.a)*g.R,y=g.cy+Math.sin(car.a)*g.R;drawCar(x,y,car.a+Math.PI/2+Math.PI/2,car.c);});
 // incoming car from top
 if(incoming){if(!incoming.go)incoming.y=Math.max(46,g.cy-g.R-96);else incoming.y+=520*dt;
  drawCar(g.cx,incoming.y,Math.PI,incoming.c);
  if(incoming.go&&incoming.y>=g.cy-g.R){ // merge at top angle -PI/2
   var entry=-Math.PI/2,crash=false;
   cars.forEach(function(car){var d=Math.abs(((car.a-entry+Math.PI*3)%(Math.PI*2))-Math.PI);if(d<0.34)crash=true;});
   if(crash){sndCrash();playing=false;info();alert('💥 Crash! Score '+score+' — Level '+level+' feri try garnuhos!');reset(level);playing=true;last=performance.now();}
   else{sndMerge();cars.push({a:entry,c:incoming.c});left--;score+=10;info();
    if(left<=0){sndWin();score+=50;alert('🏆 Level '+level+' Complete! +50 bonus');reset(level+1);}
    else newIncoming();}
  }}
 raf=requestAnimationFrame(frame);}
function resize(){var r=cv.getBoundingClientRect();var d=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);}
function init(){cv=document.getElementById('vdjcc-cv');ctx=cv.getContext('2d');
 document.getElementById('vdjcc-x').onclick=function(){wrap.classList.remove('on');playing=false;cancelAnimationFrame(raf);};
 cv.addEventListener('pointerdown',function(e){e.preventDefault();if(incoming&&!incoming.go){incoming.go=true;sndTap();}});
 window.addEventListener('resize',function(){if(playing)resize();});}

function openGame(){sndMerge();wrap.classList.add('on');resize();reset(level);playing=true;last=performance.now();raf=requestAnimationFrame(frame);}
window.__vdjCarCircleOpen=openGame;
function tile(){ // games folder bhitra matra tile, main menu ma kei chhaina
 if(document.getElementById('vdjcc-tile'))return;
 var anchor=null,els=document.querySelectorAll('button,a,div');
 for(var i=0;i<els.length;i++){var t=(els[i].textContent||'').trim();
  if(t.length<40&&/(VDJ\s*)?Ludo\b/i.test(t)&&!els[i].closest('#vdjcc')&&els[i].id!=='vdjcc-tile'&&els[i].parentNode){anchor=els[i];break;}}
 if(!anchor)return;
 var d=document.createElement('button');d.id='vdjcc-tile';d.type='button';
 d.innerHTML='<span style="display:block;width:64px;height:64px;margin:0 auto 6px;border-radius:50%;background:radial-gradient(circle,#0b2a1e 34%,#263746 36%,#263746 62%,#00e676 64%,#00b0ff);box-shadow:0 0 22px #00e67688,inset 0 0 0 3px #ffffff55;font-size:34px;line-height:64px">🚗</span><b style="font-size:16px">VDJ Car Circle</b><br><small>Tap merge • sound 🔊</small>';
 d.style.cssText='background:linear-gradient(160deg,#06281c,#0a1e3a);color:#fff;border:2px solid #00e676;border-radius:18px;padding:14px 8px;font-weight:900;cursor:pointer;width:100%;min-height:118px;box-shadow:0 10px 28px rgba(0,230,118,.4)';
 d.onclick=openGame;
 anchor.parentNode.insertBefore(d,anchor.parentNode.firstChild);}
setInterval(tile,800);
mount();tile();
})();
