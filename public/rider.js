/* Expansion-only Easter egg. No idle animation loop, images or network requests. */
(()=>{'use strict';
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let active=null,raf=0,pending=0,scrollTimer=0,scrolling=false;
const rand=(a,b)=>a+Math.random()*(b-a);
function visible(details){const r=details.querySelector(':scope > summary').getBoundingClientRect();return r.top<innerHeight-40&&r.bottom>50&&Math.min(r.bottom,innerHeight)-Math.max(r.top,0)>r.height*.6}
function eligible(){return !document.hidden&&!motion.matches&&!scrolling&&active?.details.isConnected&&active.details.open}
function cleanup(){cancelAnimationFrame(raf);raf=0;if(active)active.canvas.remove();active=null}
function path(t,a){return {x:12+(a.width-24)*(a.reverse?1-t:t),y:a.laneTop+Math.sin(t*Math.PI*3.1)*2+t*3}}
function line(ctx,x1,y1,x2,y2,color,width){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
function sprite(ctx,a,p,t){const slope=(14+7*3.1*Math.PI*Math.cos(t*Math.PI*3.1))/(a.width-40),angle=Math.atan(slope)*(a.reverse?-1:1),lean=Math.sin(t*Math.PI*3.1)*.17;
ctx.save();ctx.translate(p.x,p.y);ctx.rotate(angle);ctx.scale(a.reverse?-.72:.72,.72);ctx.lineCap='round';ctx.lineJoin='round';
// Vector sprite drawn at 28 pixels: no image decoding or asset downloads.
if(a.kind==='snowboarder'){ctx.fillStyle='#c8fa77';ctx.beginPath();ctx.roundRect(-14,3,29,4,3);ctx.fill();line(ctx,-7,3,-2,-6,'#172d44',3.5);line(ctx,6,3,-2,-6,'#172d44',3.5)}else{line(ctx,-13,2,15,2,'#c8fa77',2);line(ctx,-14,7,14,7,'#b1e5f0',2);line(ctx,-7,1,-1,-7,'#172d44',3);line(ctx,4,5,-1,-7,'#172d44',3);line(ctx,1,-10,13,-4,'#b8e4ed',1);line(ctx,12,-5,18,8,'#b8e4ed',.8)}
ctx.rotate(lean);line(ctx,-1,-7,4,-16,a.jacket,6);line(ctx,3,-13,10,-9,a.jacket,3);line(ctx,1,-13,-5,-10,a.jacket,3);ctx.fillStyle='#e9f2ed';ctx.beginPath();ctx.arc(5,-21,4,0,Math.PI*2);ctx.fill();ctx.fillStyle='#132736';ctx.beginPath();ctx.roundRect(5,-23,5,2.5,1);ctx.fill();ctx.restore()}
function frame(now){if(!active||!eligible()){raf=0;return}const a=active,dt=a.last?Math.min(45,now-a.last):0;a.last=now;a.elapsed+=dt;const t=Math.min(1,a.elapsed/a.duration),ctx=a.ctx;
ctx.clearRect(0,0,a.width,a.height);if(t<1){const p=path(t,a);a.emit+=dt;if(a.emit>65){a.emit=0;for(let k=0;k<2;k++)a.particles.push({x:p.x+rand(-3,3),y:p.y+rand(1,6),life:0,max:rand(450,850),vx:rand(-.009,.009),vy:rand(-.012,.003),size:rand(.6,1.6)})}a.track.push({...p,life:0})}
a.track=a.track.filter(p=>{p.life+=dt;return p.life<1100});if(a.track.length>1){for(let i=1;i<a.track.length;i++){const p=a.track[i-1],n=a.track[i];line(ctx,p.x,p.y+4,n.x,n.y+4,'rgba(188,230,239,'+(.16*(1-p.life/1100))+')',a.kind==='skier'?2:3)}}
a.particles=a.particles.filter(p=>{p.life+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;return p.life<p.max});for(const p of a.particles){ctx.fillStyle='rgba(221,247,255,'+(.6*Math.pow(1-p.life/p.max,2))+')';ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill()}
if(t<1){ctx.globalAlpha=Math.min(1,t*12,(1-t)*12);sprite(ctx,a,path(t,a),t);ctx.globalAlpha=1}if(a.elapsed>a.duration+1150){cleanup();return}raf=requestAnimationFrame(frame)}
function start(details){if(motion.matches||document.hidden||!details.isConnected||!details.open||!visible(details))return;cleanup();const card=details.closest('.resort-card'),rect=card.getBoundingClientRect(),summary=details.querySelector(':scope > summary').getBoundingClientRect(),lane=details.querySelector('.metrics').getBoundingClientRect(),canvas=document.createElement('canvas'),dpr=Math.min(devicePixelRatio||1,2);canvas.className='snowline-rider-canvas';canvas.setAttribute('aria-hidden','true');canvas.style.cssText='position:absolute;left:0;top:0;width:100%;height:'+Math.ceil(summary.bottom-rect.top)+'px;pointer-events:none;z-index:2';canvas.width=Math.round(rect.width*dpr);canvas.height=Math.ceil((summary.bottom-rect.top)*dpr);card.append(canvas);const ctx=canvas.getContext('2d');if(!ctx){canvas.remove();return}ctx.scale(dpr,dpr);active={canvas,ctx,details,width:rect.width,height:summary.bottom-rect.top,laneTop:lane.top-rect.top+2,duration:rand(4200,5700),elapsed:0,last:0,emit:0,particles:[],track:[],kind:Math.random()<.5?'skier':'snowboarder',reverse:Math.random()<.5,jacket:Math.random()<.5?'#72dce2':'#ffac7a'};if(eligible())raf=requestAnimationFrame(frame)}
function maybeStart(){} // Expansion no longer triggers an animation.
function play(details){clearTimeout(pending);cleanup();if(motion.matches||document.hidden)return;pending=setTimeout(()=>{pending=0;start(details)},100)}
addEventListener('scroll',()=>{scrolling=true;cancelAnimationFrame(raf);raf=0;clearTimeout(scrollTimer);if(active)active.canvas.style.visibility='hidden';scrollTimer=setTimeout(()=>{scrolling=false;if(active&&eligible()&&visible(active.details)){active.canvas.style.visibility='visible';active.last=0;raf=requestAnimationFrame(frame)}else cleanup()},180)},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(pending);cleanup()}});
document.addEventListener('toggle',e=>{if(active&&e.target===active.details&&!e.target.open)cleanup()},true);
addEventListener('resize',()=>{clearTimeout(pending);cleanup()},{passive:true});
motion.addEventListener('change',()=>{clearTimeout(pending);cleanup()});
function atmosphere(ctx,width,height,elapsed){ctx.save();ctx.fillStyle='#bcecf3';for(let i=0;i<32;i++){const x=((i*83.3+Math.sin(elapsed/3500+i)*18)%width+width)%width,y=(i*49+elapsed*(.016+(i%4)*.007))%height;ctx.globalAlpha=.2+(i%3)*.12;ctx.beginPath();ctx.arc(x,y,.8+i%2*.7,0,Math.PI*2);ctx.fill()}ctx.restore()}
function createStorm(width,height){
const flakes=Array.from({length:Math.min(560,Math.max(220,Math.round(width*height/1500)))},(_,i)=>({x:rand(0,width),y:rand(0,height),depth:(i%3+1)/3,phase:rand(0,Math.PI*2)}));
let elapsed=0,nextGust=4,gustAge=0,gustDuration=0,gustDirection=1,wind=0;
return {draw(ctx,dt){
elapsed+=dt;nextGust-=dt;
if(nextGust<=0){gustAge=0;gustDuration=rand(3,6);gustDirection=Math.random()<.5?-1:1;nextGust=gustDuration+rand(5,12)}
gustAge+=dt;
const gust=gustAge<gustDuration?Math.sin(Math.PI*gustAge/gustDuration):0;
wind+=(gustDirection*gust*210+Math.sin(elapsed*.18)*22-wind)*Math.min(1,dt*2);
const intensity=.68+.32*(.5+.5*Math.sin(elapsed*.16));
ctx.save();ctx.fillStyle='#e3f7ff';
for(let i=0;i<flakes.length;i++){
const f=flakes[i],d=f.depth;
f.x+=dt*(wind*(.35+d)+Math.sin(elapsed*.8+f.phase)*12);
f.y+=dt*(24+d*58+gust*26);
f.x=(f.x%width+width)%width;f.y=(f.y%height+height)%height;
if(i/flakes.length>intensity)continue;
ctx.globalAlpha=(.2+d*.46)*intensity;
ctx.beginPath();ctx.ellipse(f.x,f.y,.55+d*1.6,.7+d*2.2,Math.atan2(-wind,100)*.45,0,Math.PI*2);ctx.fill();
}
ctx.restore();
}};
}
function loading(host,options={}){let handle=0,ended=false;const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');host.append(canvas);const rect=host.getBoundingClientRect(),width=rect.width,height=rect.height,dpr=Math.min(devicePixelRatio||1,2);canvas.width=width*dpr;canvas.height=height*dpr;const ctx=canvas.getContext('2d');if(!ctx||motion.matches)return()=>canvas.remove();ctx.scale(dpr,dpr);const scenery=Array.from({length:34},(_,i)=>({kind:i%5,x:rand(12,width-12),y:rand(0,height),scale:rand(.7,1.25)}));const storm=options.pan?createStorm(width,height):null;let lastPaint=0;const start=performance.now(),riders=Array.from({length:8},(_,i)=>({kind:i%2?'skier':'snowboarder',jacket:['#72dce2','#ffac7a','#c8fa77','#b0c5ff'][i%4],reverse:i%2===1,width:width,lane:(i+.5)/8,duration:rand(3300,7600),delay:rand(0,900),trail:[]}));function draw(now){if(ended)return;if(document.hidden){handle=requestAnimationFrame(draw);return}if(now-lastPaint<32){handle=requestAnimationFrame(draw);return}const stormDt=lastPaint?Math.min(.08,(now-lastPaint)/1000):0;lastPaint=now;ctx.clearRect(0,0,width,height);for(const o of scenery){const y=options.pan?((o.y-(now-start)*.012)%height+height)%height:o.y;ctx.save();ctx.translate(o.x,y);ctx.scale(o.scale,o.scale);ctx.globalAlpha=.55;if(o.kind===0){ctx.fillStyle='#244b4a';ctx.beginPath();ctx.moveTo(0,-16);ctx.lineTo(-10,3);ctx.lineTo(-6,3);ctx.lineTo(-13,13);ctx.lineTo(13,13);ctx.lineTo(6,3);ctx.lineTo(10,3);ctx.closePath();ctx.fill();line(ctx,0,12,0,18,'#8f9b98',3)}else if(o.kind===1){ctx.fillStyle='#5a747f';ctx.beginPath();ctx.ellipse(0,0,9,5,-.2,0,Math.PI*2);ctx.fill();line(ctx,-5,-2,5,-3,'#b3cbd1',2)}else if(o.kind===2){ctx.strokeStyle='#9bbac733';ctx.lineWidth=2;for(let k=0;k<3;k++){ctx.beginPath();ctx.ellipse(k*10-10,k%2*5,6,3,0,Math.PI,Math.PI*2);ctx.stroke()}}else if(o.kind===3){ctx.fillStyle='#b4e8f0';ctx.font='13px sans-serif';ctx.fillText('❄',-5,0)}else{line(ctx,0,0,0,21,'#9bbac7',1.5);ctx.fillStyle='#d8b975';ctx.beginPath();ctx.roundRect(-13,-7,26,12,2);ctx.fill();ctx.fillStyle='#233943';ctx.font='bold 7px sans-serif';ctx.fillText('SLOW',-10,1)}ctx.restore()}for(const a of riders){const elapsed=(now-start-a.delay);if(elapsed<0)continue;const t=(elapsed%a.duration)/a.duration,p={x:a.reverse?width+25-t*(width+50):-25+t*(width+50),y:height*a.lane+Math.sin(t*9+a.lane*8)*8};a.trail=a.trail.filter(v=>now-v.at<650);if(t<.02)a.trail=[];a.trail.push({...p,at:now});for(let j=1;j<a.trail.length;j++){const old=a.trail[j-1],next=a.trail[j];line(ctx,old.x,old.y,next.x,next.y,'rgba(190,234,245,'+(.2*(1-(now-old.at)/650))+')',2)}ctx.save();ctx.translate(p.x,p.y);sprite(ctx,a,{x:0,y:0},t);ctx.restore()}if(storm)storm.draw(ctx,stormDt);handle=requestAnimationFrame(draw)}handle=requestAnimationFrame(draw);return()=>{if(ended)return;ended=true;cancelAnimationFrame(handle);canvas.style.transition='opacity 360ms ease-out';canvas.style.opacity='0';setTimeout(()=>canvas.remove(),400)}}
window.SnowlineRider={maybeStart,play,loading,drawSprite:sprite,atmosphere};
})();
