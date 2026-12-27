/* VDJ Car Circle v2 — original clean-room game by DjNeshan. v2: button forced visible (max z-index, self-heal) + tile inside games hub. */
(function(){if(window.__vdjCarCircle)return;window.__vdjCarCircle=1;
var css=document.createElement('style');css.textContent='#vdjcc-btn{position:fixed!important;right:12px!important;left:auto!important;bottom:92px!important;z-index:2147483000!important;display:block!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important;background:linear-gradient(135deg,#00c853,#00b0ff);color:#fff;border:0;border-radius:999px;padding:12px 18px;font-weight:900;font-size:15px;box-shadow:0 8px 24px rgba(0,200,83,.45);cursor:pointer}#vdjcc{position:fixed;inset:0;z-index:2147483001;background:radial-gradient(circle at 50% 42%,#0b2a1e,#050d18 70%);display:none;flex-direction:column;align-items:center;color:#fff;font-family:system-ui}#vdjcc.on{display:flex}#vdjcc canvas{flex:1;width:100%;touch-action:none}#vdjcc .bar{width:100%;display:flex;justify-content:space-between;align-items:center;padding:12px 16px;box-sizing:border-box}#vdjcc button{background:#12263a;color:#fff;border:1px solid #2b4a66;border-radius:999px;padding:9px 16px;font-weight:800;cursor:pointer}';
document.head.appendChild(css);
var btn=document.createElement('button');btn.id='vdjcc-btn';btn.textContent='🚗 VDJ Car Circle';
var wrap=document.createElement('div');wrap.id='vdjcc';
wrap.innerHTML='<div class="bar"><b>🚗 VDJ Car Circle</b><span id="vdjcc-info"></span><button id="vdjcc-x">✕ Close</button></div><canvas id="vdjcc-cv"></canvas><div style="padding:10px">👆 Tap anywhere to send the car into the circle!</div>';
function mount(){if(!document.body)return setTimeout(mount,300);document.body.appendChild(btn);document.body.appendChild(wrap);init();}
var cv,ctx,W,H,cars=[],incoming,level=1,left=8,score=0,playing=false,raf,last=0,speed=0.55;
var COLORS=['#00e676','#40c4ff','#ffea00','#ff9100','#ff4081','#b388ff','#ffffff'];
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
   if(crash){playing=false;info();alert('💥 Crash! Score '+score+' — Level '+level+' feri try garnuhos!');reset(level);playing=true;last=performance.now();}
   else{cars.push({a:entry,c:incoming.c});left--;score+=10;info();
    if(left<=0){score+=50;alert('🏆 Level '+level+' Complete! +50 bonus');reset(level+1);}
    else newIncoming();}
  }}
 raf=requestAnimationFrame(frame);}
function resize(){var r=cv.getBoundingClientRect();var d=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);}
function init(){cv=document.getElementById('vdjcc-cv');ctx=cv.getContext('2d');
 btn.onclick=function(){wrap.classList.add('on');resize();reset(level);playing=true;last=performance.now();raf=requestAnimationFrame(frame);};
 document.getElementById('vdjcc-x').onclick=function(){wrap.classList.remove('on');playing=false;cancelAnimationFrame(raf);};
 cv.addEventListener('pointerdown',function(e){e.preventDefault();if(incoming&&!incoming.go)incoming.go=true;});
 window.addEventListener('resize',function(){if(playing)resize();});}

function openGame(){wrap.classList.add('on');resize();reset(level);playing=true;last=performance.now();raf=requestAnimationFrame(frame);}
window.__vdjCarCircleOpen=openGame;
function forceBtn(){if(!document.body)return;if(btn.parentNode!==document.body)document.body.appendChild(btn);
 btn.style.setProperty('display','block','important');btn.style.setProperty('visibility','visible','important');
 btn.style.setProperty('opacity','1','important');btn.style.setProperty('z-index','2147483000','important');
 btn.style.setProperty('position','fixed','important');btn.style.setProperty('right','12px','important');
 btn.style.setProperty('bottom','92px','important');btn.style.setProperty('pointer-events','auto','important');}
function tile(){ // games folder bhitra tile: Ludo/game tile ko grid ma prepend
 if(document.getElementById('vdjcc-tile'))return;
 var anchor=null;
 ['button,a','div'].forEach(function(sel){if(anchor)return;var els=document.querySelectorAll(sel);
  for(var i=0;i<els.length;i++){var t=(els[i].textContent||'').trim();
   if(t.length<30&&/^(🎲\s*)?Ludo\b/i.test(t)&&!els[i].closest('#vdjcc')&&els[i].id!=='vdjcc-tile'){anchor=els[i];break;}}});
 if(!anchor||!anchor.parentNode)return;
 var d=document.createElement('button');d.id='vdjcc-tile';
 d.innerHTML='🚗<br><b>VDJ Car Circle</b><br><small>Tap merge game</small>';
 d.style.cssText='background:linear-gradient(135deg,#00c853,#00b0ff);color:#fff;border:0;border-radius:16px;padding:16px 10px;font-weight:900;font-size:15px;cursor:pointer;width:100%;min-height:96px;box-shadow:0 8px 24px rgba(0,200,83,.45)';
 d.onclick=openGame;
 anchor.parentNode.insertBefore(d,anchor.parentNode.firstChild);}
setInterval(function(){forceBtn();tile();},800);
mount();forceBtn();tile();
})();
