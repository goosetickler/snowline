import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
test('Today links show the full state, expand the target and include resorts beyond the first page',()=>{
 const html=fs.readFileSync('public/index.html','utf8'),filtered=html.slice(html.indexOf('function filtered(){')).split('\n')[0],start=html.indexOf('function openHighlight('),end=html.indexOf("document.querySelectorAll('[data-view]')",start),navigate=html.slice(start,end);
 const fields={search:{value:'old search'},pass:{value:'Ikon'},region:{value:'WI'}};let scrolled=false;
 const resorts=[{id:'granite',name:'Granite Peak',state:'WI'},{id:'wil mot',name:'Wilmot',state:'WI'},...Array.from({length:15},(_,i)=>({id:'co'+i,name:String(i).padStart(2,'0'),state:'CO'}))].map(r=>({...r,country:'United States',passName:'Epic'}));
 const scope={resorts,tab:'all',selectionChosen:true,selectedResortId:'granite',openId:null,shownCount:12,currentView:'today',saved:new Set(),$:id=>fields[id],window:{RESORT_SERVICES:{resorts:{}},SnowlineUI:{supported:()=>true},scrollY:0,scrollTo:()=>scrolled=true,SnowlineReport:{render(){}}},document:{getElementById:()=>({getBoundingClientRect:()=>({top:200}),dataset:{}}),querySelector:()=>({getBoundingClientRect:()=>({height:50})})},populateRegions:value=>fields.region.value=value,saveFilters(){},matchMedia:()=>({matches:true}),requestAnimationFrame:fn=>fn()};
 scope.setView=view=>{scope.currentView=view;scope.visible=scope.filtered()};vm.runInNewContext(filtered+'\n'+navigate,scope);
 scope.openHighlight('granite');assert.equal(fields.region.value,'WI');assert.equal(scope.visible.length,2);assert.equal(scope.selectedResortId,null);assert.equal(scope.openId,'granite');assert.equal(scrolled,true);
 scope.openHighlight('co14');assert.equal(fields.region.value,'CO');assert.equal(scope.visible.length,15);assert.equal(scope.shownCount,15);assert.equal(scope.openId,'co14');
});
