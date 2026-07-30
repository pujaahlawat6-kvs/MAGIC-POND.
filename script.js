const c=document.getElementById('pond');
const ctx=c.getContext('2d');
const slider=document.getElementById('slider');
const day=document.getElementById('day');
const count=document.getElementById('count');
const msg=document.getElementById('msg');
let timer;

const pts=[];
for(let i=0;i<400;i++){
 let a=i*2.399963,r=Math.sqrt(i/400)*270;
 pts.push([300+r*Math.cos(a),300+r*Math.sin(a)]);
}

function draw(d){
 day.textContent=d;
 const n=2**(d-1);
 count.textContent=n.toLocaleString();
 ctx.clearRect(0,0,600,600);
 ctx.beginPath();ctx.arc(300,300,280,0,Math.PI*2);
 ctx.fillStyle="#bfefff";ctx.fill();
 let icons=Math.min(256,n);
 if(n>256){icons=256;}
 for(let i=0;i<icons;i++){
   let p=pts[i];
   ctx.fillStyle="green";
   ctx.beginPath();ctx.arc(p[0],p[1],6,0,Math.PI*2);ctx.fill();
   ctx.fillStyle="pink";
   ctx.beginPath();ctx.arc(p[0],p[1],2.5,0,Math.PI*2);ctx.fill();
 }
 if(d===29) msg.innerHTML="Prediction: The pond is HALF full today. What will happen tomorrow?";
 else if(d===30) msg.innerHTML="Correct! One more doubling makes the pond completely full.";
 else msg.innerHTML="Lotuses double every day.";
}
slider.oninput=e=>draw(+e.target.value);
document.getElementById("play").onclick=()=>{
 clearInterval(timer);
 timer=setInterval(()=>{
  let d=+slider.value;
  if(d<30){slider.value=++d;draw(d);}else clearInterval(timer);
 },700);
}
document.getElementById("reset").onclick=()=>{clearInterval(timer);slider.value=1;draw(1);}
draw(1);
