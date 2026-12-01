import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
test('countdown holds the run at the lift, survives pause and restarts at three',()=>{
 const painted=[],context=new Proxy({fillText:text=>painted.push(text)},{get:(obj,key)=>obj[key]||(()=>{})});
 class El{constructor(tag){this.tag=tag;this.children=[];this.nodes=new Map();this.style={};this.dataset={};this.classList={toggle(){}};this.textContent='';this.hidden=false}append(el){this.children.push(el)}querySelector(q){if(!this.nodes.has(q))this.nodes.set(q,new El('mock'));return this.nodes.get(q)}setAttribute(){}getContext(){return context}getBoundingClientRect(){return {width:360,height:640,left:0}}focus(){}remove(){this.removed=true}}
 const host=new El('host');let frame;const events=new Map(),window={SnowlineRider:{drawSprite(){}}};
 const document={hidden:false,createElement:tag=>new El(tag),addEventListener:(name,fn)=>events.set(name,fn),removeEventListener:name=>events.delete(name)};
 vm.runInNewContext(fs.readFileSync('public/ski-game.js','utf8'),{window,document,Date,Math,localStorage:{getItem:()=>null,setItem(){}},devicePixelRatio:1,matchMedia:()=>({matches:false}),ResizeObserver:class{observe(){}disconnect(){}},requestAnimationFrame:fn=>{frame=fn;return 1},cancelAnimationFrame(){}});
 const game=window.SnowlineSkiGame.start(host),hud=host.children.find(e=>e.className==='ski-hud'),count=host.children.find(e=>e.className==='ski-countdown');
 frame(100);assert.equal(count.textContent,'3');assert.equal(painted.includes('LIFT'),true);
 frame(1100);assert.equal(count.textContent,'2');frame(2100);assert.equal(count.textContent,'1');assert.equal(hud.querySelector('.ski-distance').textContent,'');
 game.pause(true);frame(8100);assert.equal(count.textContent,'1');assert.equal(count.hidden,true);
 game.pause(false);frame(9100);assert.equal(count.textContent,'1');frame(10100);assert.equal(count.textContent,'GO!');assert.match(hud.querySelector('.ski-distance').textContent,/m$/);
 game.restart();assert.equal(count.textContent,'3');assert.equal(hud.querySelector('.ski-distance').textContent,'0 m');
 game.stop();assert.equal(count.removed,true);assert.equal(events.size,0);
});
