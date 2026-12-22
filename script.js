
const $=id=>document.getElementById(id),viewer=$('viewer'),movie=$('movie'),tabs=$('switches');
const projects=[['Reality Check','Motion graphics','0:22'],['Three Editing Tips','Talking head','0:22'],['Inside Zomato','Podcast edit','0:17'],['In Motion','Kinetic typography','0:16'],['Arivihan Maths','Educational explainer','0:57']];
const posters=['assets/poster-1.jpg', 'assets/poster-2.jpg', 'assets/poster-3.jpg', 'assets/poster-4.jpg', 'assets/poster-5.jpg'];
let active=0;
projects.forEach(([name,type,duration],i)=>{
 const card=document.createElement('button');card.className='card';card.onclick=()=>show(i);
 card.innerHTML='<span class="scene"><img alt="" src="'+posters[i]+'"><span class="badge"><i class="play"></i></span><span class="dur">'+duration+'</span></span><strong>'+name+'</strong><small>'+type+'</small>';
 document.querySelector('.grid').append(card);
});
function show(i){active=i;viewer.classList.toggle("wide",i===8);$('title').textContent=i===8?'Dishant • Showreel':projects[i][0];tabs.hidden=i>=3;viewer.showModal();version(false,true)}
const driveFiles=["1F-B2m_9bK--vOQZ6PRrJqHEr-gulsT8F", "1IZSL0qx353aOhd6u7bsptisKplA8mi6-", "1Ug2erc8J76x6Z_HpUTMw_Ff7EdwVIgLJ", "15fVyAQB7rW1RrOajTolSWx6hIpU10nqG", "1gTO8NrGPMYvhSLPiRBHPPnFvU57TFv0u", "1aA_8uNt3njVYjK07zplgdYe-HBAbySBl", "1da-D1SdyWWlGjQ_rQawPBE47QUTmFUPc", "1nqfb5fDBdH1LPnaFzyNUVJWWvAgjvTEm", "1AxWDyTU_IHnA1P5h4LXY89KhH03Ec8fU"];
function version(compare,reset=false){
 const id=driveFiles[active+(compare?5:0)];
 if(!id||(!reset&&movie.dataset.current===id))return;
 [...tabs.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(compare))));
 const base='https://drive.google.com/file/d/'+id;
 movie.dataset.current=id;
 movie.title=$('title').textContent+(compare?' • Before & after':'');
 $('external').href=base+'/view';
 movie.src=base+'/preview';
}
viewer.onclose=()=>{movie.src='about:blank';delete movie.dataset.current};
viewer.onclick=e=>{if(e.target===viewer){let r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}};
$('copy').onclick=async()=>{let area=document.querySelector('textarea');try{await navigator.clipboard.writeText(area.value);$('copy').textContent='Copied'}catch{area.select();$('copy').textContent='Select and copy text'}setTimeout(()=>$('copy').textContent='Copy brief',2000)}

;(()=>{
const box=$('home'),cv=$('flow'),ctx=cv.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)'),tau=Math.PI*2,{sin,cos}=Math;
let w,h,r,x=0,y=0,tx=0,ty=0,mx=-999,my=-999,t=0,last=0,visible=true,id;
const stars=Array.from({length:170},()=>[Math.random(),Math.random(),Math.random()]);
function size(){w=box.clientWidth;h=box.clientHeight;let d=Math.min(devicePixelRatio,1.75);cv.width=w*d;cv.height=h*d;ctx.setTransform(d,0,0,d,0,0);r=w<=740?Math.min(w*.39,144):Math.min(w*.195,h*.38);paint()}
function move(e){if(reduce.matches)return;let b=box.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top;tx=mx/w*2-1;ty=my/h*2-1}
function reset(){tx=ty=0;mx=my=-999}
box.addEventListener('pointermove',move);box.addEventListener('pointerdown',move);box.addEventListener('pointerleave',reset);box.addEventListener('pointercancel',reset);box.addEventListener('pointerup',e=>{if(e.pointerType==='touch')reset()});
function paint(){
ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';
const cx=w*(w<=740?.5:.744)+x*r*.1,cy=h*(w<=740?.335:.52)+y*r*.12;
for(let [a,b,k] of stars){
let u=a*w+sin(t*.6+30*b)*10+x*k*22,v=b*h+cos(t*.4+20*a)*12+y*k*22;
let d=Math.hypot(u-mx,v-my),f=Math.max(0,1-d/145);
ctx.fillStyle='rgba(183,133,255,'+(.09+k*.45)+')';ctx.beginPath();ctx.arc(u+(u-mx)*f,v+(v-my)*f,.3+k+f,0,tau);ctx.fill()}
ctx.save();ctx.translate(cx,cy);ctx.rotate(-.32+x*.24);
let tilt=.57+y*.95+sin(t*.33)*.21,angle=.65+x*1.3+t*.26;
let ca=cos(angle),sa=sin(angle),ct=cos(tilt),st=sin(tilt);
for(let j=0;j<48;j++){
let q=j*tau/48;
ctx.beginPath();
for(let i=0;i<=216;i++){
let a=i*tau/216,b=3*a+t*.32,rad=.69+.255*cos(b)+.135*cos(q+2*a+t*.55);
let X=rad*cos(2*a),Y=rad*sin(2*a),Z=.33*sin(b)+.16*sin(q+2*a+t*.55);
let u=X*ca-Z*sa,z=Z*ca+X*sa,v=Y*ct-z*st,depth=Y*st+z*ct,s=r*3.6/(3.6-depth);
ctx.lineTo(u*s,v*s)}
ctx.strokeStyle=j%8===0?'rgba(158,97,255,.8)':'hsla('+(258+20*sin(q+t*.4))+',100%,64%,.29)';
ctx.lineWidth=j%8===0?1.55:.8;ctx.stroke();
if(j%8===0){ctx.lineWidth=9;ctx.strokeStyle='rgba(83,19,200,.048)';ctx.stroke()}
}ctx.restore()}
function loop(now){if(!visible||reduce.matches)return;id=requestAnimationFrame(loop);if(now-last<30)return;t+=Math.min(50,now-last)/1000;last=now;x+=(tx-x)*.11;y+=(ty-y)*.11;paint()}
function start(){cancelAnimationFrame(id);if(reduce.matches){reset();x=y=0;paint()}else if(visible)id=requestAnimationFrame(loop)}
size();new ResizeObserver(size).observe(box);new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start()}).observe(box);reduce.addEventListener('change',start);start()
})();
