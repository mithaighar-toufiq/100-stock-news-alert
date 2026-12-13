
"use strict";
var KEY="tousi100";
var seedStocks={ACME:{name:"Acme Industries",price:142.5},NOVT:{name:"Nova Tech",price:88.2},HELI:{name:"Helio Energy",price:54.75},ORBT:{name:"Orbital Systems",price:210.4},MEDX:{name:"Medix Labs",price:67.9},FOOD:{name:"FreshFoods Co",price:33.15}};
var headlines=[["ACME","Acme Industries reports simulated quarterly growth"],["NOVT","Nova Tech unveils fictional AI chip roadmap"],["HELI","Helio Energy signs sample solar contract"],["ORBT","Orbital Systems demo satellite launch window"],["MEDX","Medix Labs publishes mock trial results"],["FOOD","FreshFoods expands pretend delivery network"],["ACME","Analysts debate Acme valuation in sample note"],["NOVT","Nova Tech hiring spree in simulated report"]];
var state=load();
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.watch)return s}catch(e){}return{watch:[{sym:"ACME",thr:2},{sym:"NOVT",thr:3}],prices:{},history:{},alerts:[]}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function price(sym){if(state.prices[sym]==null)state.prices[sym]=seedStocks[sym]?seedStocks[sym].price:100;return state.prices[sym]}
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function render(){
 var w=$("watch");
 if(!state.watch.length){w.innerHTML='<p class="empty">Watchlist empty — add a symbol above (ACME, NOVT, HELI, ORBT, MEDX, FOOD or any ticker).</p>'}
 else{var h="<table><tr><th>Symbol</th><th>Price</th><th>Day move</th><th>Alert at</th><th></th></tr>";
  state.watch.forEach(function(it,i){var p=price(it.sym),base=seedStocks[it.sym]?seedStocks[it.sym].price:100,mv=(p-base)/base*100;
   h+="<tr><td><b>"+esc(it.sym)+"</b><br><small>"+esc(seedStocks[it.sym]?seedStocks[it.sym].name:"Custom ticker")+"</small></td><td>$"+p.toFixed(2)+'</td><td class="'+(mv>=0?"up":"down")+'">'+(mv>=0?"+":"")+mv.toFixed(2)+"%</td><td>±"+it.thr+'%</td><td><button data-i="'+i+'" class="rm ghost">Remove</button></td></tr>'});
  w.innerHTML=h+"</table>";
  var btns=w.querySelectorAll?w.querySelectorAll(".rm"):[];
  for(var i=0;i<btns.length;i++)(function(b){b.addEventListener("click",function(){state.watch.splice(+b.dataset.i,1);save();render()})})(btns[i]);
 }
 var a=$("alerts");
 a.innerHTML=state.alerts.length?state.alerts.slice().reverse().map(function(x){return '<div class="alert">'+esc(x)+"</div>"}).join(""):'<p class="empty">No alerts yet. Add a stock and simulate ticks.</p>';
 drawChart();renderNews("");
}
function renderNews(q){
 var list=headlines.filter(function(n){return !q||(n[0]+" "+n[1]).toLowerCase().indexOf(q.toLowerCase())>-1});
 $("news").innerHTML=list.length?list.map(function(n){return '<div class="news"><b>'+esc(n[0])+"</b> "+esc(n[1])+"<br><small>SIMULATED headline — not real news</small></div>"}).join(""):'<p class="empty">No simulated headlines match that filter.</p>';
}
function drawChart(){
 var c=$("chart");if(!c||!c.getContext)return;var sym=state.watch.length?state.watch[0].sym:null;
 $("chartSym").textContent=sym||"—";var ctx=c.getContext("2d");if(!ctx)return;
 ctx.clearRect(0,0,c.width,c.height);if(!sym)return;
 var hist=state.history[sym]&&state.history[sym].length>1?state.history[sym]:[price(sym)*0.98,price(sym)*0.99,price(sym)];
 var min=Math.min.apply(null,hist),max=Math.max.apply(null,hist),pad=(max-min)*0.2||1;min-=pad;max+=pad;
 ctx.strokeStyle="#c9a227";ctx.lineWidth=2;ctx.beginPath();
 hist.forEach(function(p,i){var x=20+i*(c.width-40)/(hist.length-1),y=c.height-20-(p-min)/(max-min)*(c.height-40);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});
 ctx.stroke();ctx.fillStyle="#93a5b5";ctx.font="12px monospace";ctx.fillText("$"+max.toFixed(1),4,14);ctx.fillText("$"+min.toFixed(1),4,c.height-6);
}
function tick(){
 state.watch.forEach(function(it){
  var old=price(it.sym),chg=(Math.random()-0.47)*6,p=Math.max(1,old*(1+chg/100));
  state.prices[it.sym]=p;state.history[it.sym]=(state.history[it.sym]||[old]).concat(p).slice(-40);
  if(Math.abs(chg)>=it.thr)state.alerts.push(it.sym+" moved "+(chg>=0?"+":"")+chg.toFixed(2)+"% to $"+p.toFixed(2)+" (threshold ±"+it.thr+"%) — SIMULATED "+new Date().toLocaleTimeString());
 });
 state.alerts=state.alerts.slice(-20);save();render();
}
$("addBtn").addEventListener("click",function(){
 var sym=$("symbol").value.trim().toUpperCase(),thr=parseFloat($("threshold").value);
 if(!/^[A-Z]{1,8}$/.test(sym)){$("err").textContent="Enter a valid ticker: 1–8 letters.";return}
 if(isNaN(thr)||thr<=0||thr>50){$("err").textContent="Alert threshold must be between 0.1 and 50 (%).";return}
 if(state.watch.some(function(x){return x.sym===sym})){$("err").textContent=sym+" is already on your watchlist.";return}
 $("err").textContent="";state.watch.push({sym:sym,thr:thr});price(sym);save();render();
});
$("tickBtn").addEventListener("click",tick);
var auto=null;
$("autoBtn").addEventListener("click",function(){if(auto){clearInterval(auto);auto=null;$("autoBtn").textContent="Auto-tick: OFF"}else{auto=setInterval(tick,2500);$("autoBtn").textContent="Auto-tick: ON"}});
$("clearBtn").addEventListener("click",function(){state.alerts=[];save();render()});
$("newsBtn").addEventListener("click",function(){renderNews($("newsQ").value.trim())});
render();
