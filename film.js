const $=q=>document.querySelector(q),cv=$('canvas'),c=cv.getContext('2d'),play=$('#play')
let w,h,mobile,t=0,last=0,paused=false,scene=-1
const labels=['Start','2017','2019','B.Tech','2023','2024','2026']
const titles=['Ritesh|Mishra','High|school','Class 12|in Basti','Computer|science','Joining|Technosys','Building in|Flutter','Android|today']
const stories=['Android & Flutter · Lucknow, India','I completed Class 10 at Vikas Sarvoday Inter College in Basti with 82%.','I studied physics, chemistry and maths at Vikas Sarvoday Inter College and finished Class 12 with 78%.','I earned my B.Tech at Kanpur Institute of Technology with an 8.5 CGPA.','I joined Technosys as an Android developer, building apps in Java and Kotlin with MVVM and REST APIs.','I started building cross-platform apps with Dart, using BLoC and Provider to manage state.','I build Android interfaces with Jetpack Compose and explore how Kotlin Multiplatform can share code across apps.']
const start=[0,5,13,21,29,37,45,53],buttons=labels.map((l,i)=>{
 let b=document.createElement('button');b.textContent=l;b.ariaLabel=titles[i].replace('|',' ');b.onclick=()=>{t=start[i]+.4;draw()};$('.stops').append(b);return b
})
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
function grad(y,z,...colors){let g=c.createLinearGradient(0,y,0,z);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function rect(x,y,a,b,f){c.fillStyle=f;c.fillRect(x,y,a,b)}
function poly(f,...pts){c.beginPath();for(let p of pts)c.lineTo(...p);c.closePath();c.fillStyle=f;c.fill()}
function oval(x,y,a,b,f){c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill()}
function glow(x,y,r,f){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,'transparent');oval(x,y,r,r,g)}
function coach(x,y,s,a,d,stop){
 c.save();c.translate(x,y);c.scale(s,s)
 const co=Math.cos(a),si=Math.sin(a)
 function P(X,Y,Z=0){let k=1300/(1300-X*si+Z*co);return [(X*co+Z*si)*k,(Y+60)*k-60]}
 function plane(X,Y,U,V,f,Z=0){poly(f,P(X,Y,Z),P(U,Y,Z),P(U,V,Z),P(X,V,Z))}
 function front(Z,Y,U,V,f,X=175){poly(f,P(X,Y,Z),P(X,Y,U),P(X,V,U),P(X,V,Z))}
 oval(20,-1,218,14,'#03041294');oval(25,-3,190,8,'#0009')
 for(let X of [-116,121]){
 let [u,v]=P(X,-21,104);oval(u,v,19,22,'#090911')
 }
 const paint=grad(-146,-12,'#fff1bc','#ff973c','#ff621a','#ec3c11','#9b1b20')
 plane(-175,-140,175,-16,paint);front(0,-140,104,-16,paint)
 plane(-175,-140,175,-135,'#ffe098')
 plane(-175,-132,175,-61,'#121428')
 const glass=grad(-138,-50,'#191b41','#53396b','#ed7860','#392445','#090f25')
 for(let i=0;i<9;i++){
 let X=-170+i*33
 plane(X,-126,X+30,-72,glass)
 plane(X,-125,X+30,-123,'#ffd29a')
 plane(X,-121,X+3,-72,'#11142988')
 plane(X+2,-85,X+13,-72,'#17152b')
 poly('#ffffff18',P(X+10,-122),P(X+17,-122),P(X+6,-78),P(X,-78))
 }
 plane(129,-129,172,-65,glass)
 plane(-175,-60,175,-57,'#ffce81')
 plane(-175,-53,175,-51,'#fff3c9')
 plane(-175,-23,175,-16,'#322336')
 for(let X of [-85,-28,29,86])plane(X,-48,X+.9,-25,'#83153188')
 for(let j=0;j<6;j++)plane(-170,-48+j*4,-148,-46+j*4,'#451e26')
 for(let X of [-164,-80,0,80,165])plane(X,-138,X+6,-135,'#fffad3')
 front(0,-136,104,-51,'#111224')
 front(4,-116,100,-59,grad(-130,-60,'#222849','#79547b','#f2936d','#17172d'))
 front(50,-116,52,-59,'#272439')
 front(8,-66,95,-58,'#151625')
 for(let z of [10,54])poly('#101320',P(175,-61,z),P(175,-61,z+3),P(175,-84,z+30))
 front(0,-26,104,-15,'#181626')
 for(let j=0;j<4;j++)front(27,-43+j*5,77,-41+j*5,'#1e1825')
 const [u,v]=P(175,-122,52)
 c.save();c.translate(u,v);c.rotate(-.045);c.fillStyle='#ffc057';c.font='bold 10px monospace';c.textAlign='center';c.fillText(stop,0,0,si*85);c.restore()
 for(let Z of [4,82]){
 front(Z,-44,Z+18,-34,'#fff8d7')
 let [x,y]=P(175,-39,Z+9)
 poly('#ffd79a29',[x,y-4],[x+180,y+27],[x+120,y+51],[x,y+4])
 c.globalCompositeOperation='lighter';glow(x,y,36,'#ffb048');glow(x,y,13,'#fffde3');c.globalCompositeOperation='source-over'
 }
 front(41,-24,63,-17,'#ffc64c')
 for(let Z of [-10,109]){front(Z,-113,Z+6,-89,'#141326');front(Z,-114,Z+6,-111,'#ffa34a')}
 for(let X of [-116,121]){
 let [x,y]=P(X,-21),k=1300/(1300-X*si)
 c.save();c.translate(x,y);c.scale(k*co,k)
 for(let [r,f] of [[25,'#26162a'],[22,'#080914'],[16,'#242131'],[13,grad(-13,13,'#ffe1b3','#524457','#b5a8ad')],[10,'#292637'],[6,'#aaa0a6']])oval(0,0,r,r,f)
 c.rotate(d/22);for(let j=0;j<8;j++){c.rotate(Math.PI/4);oval(8,0,1.4,1.4,'#ebcfac')}c.restore()
 }
 c.restore()
}
function draw(){
 const i=start.findLastIndex(v=>v<=t),p=t-start[i],left=start[i+1]-t
 if(scene!==i){
 scene=i
 $('small').textContent=i?'Stop 0'+i+' / 06   ·   '+milestones[i-1].year:'Mobile developer'
 $('h1').innerHTML=titles[i].replace('|','<br><span>')+'</span>'
 $('p').textContent=stories[i]
 buttons.forEach((b,j)=>b.setAttribute('aria-current',i===j))
 }
 buttons.forEach((b,j)=>b.style.setProperty('--done',(j<i?100:j>i?0:100*p/(p+left))+'%'))
 $('time').textContent='0:'+String(Math.floor(t)).padStart(2,'0')+' / 0:53'
 const fade=Math.min(i?smooth(p*2.4):1,smooth(left*2))
 $('article').style.opacity=fade
 $('article').style.transform='translate(0,-50%) translateY('+((1-fade)*14)+'px)'
 const travel=smooth((2.2-left)/3.2),arrive=smooth((2.2+p)/3.2)
 const distance=i?i-1+arrive+travel:Math.min(0,t-2.8)*.32+travel
 const speed=i?Math.abs(Math.sin(Math.PI*(arrive+travel))):1
 const D=distance*1650,base=h*(mobile?.783:.80),scale=Math.min(w/(mobile?525:930),h*(mobile?.00165:.00235))
 const x=w*((mobile?.42:.686)-.032*speed),a=.57+.12*Math.sin(t*.67)
 c.clearRect(0,0,w,h)
 const road=base-36*scale
 rect(0,road,w,h-road,grad(road,h,'#714055','#342737','#12162c','#10132a'))
 for(let j=0;j<150;j++){
 let z=(j*743-D*(.85+j%12*.03))%(w+180)
 rect(z,road+((j*67)%151)/151*(h-road),12+j%50,1,j%3?'#06081744':'#ec98691c')
 }
 for(let j=-1;j<3;j++){
 let y=road+(j+1)*66*scale
 for(let X=-260*scale-(D*scale*(1+j*.19)%(260*scale));X<w;X+=260*scale)poly('#ffda9a91',[X,y],[X+126*scale,y],[X+130*scale,y+4*scale],[X,y+4*scale])
 }
 c.save();c.translate(0,road);c.scale(scale,scale)
 for(let X=-103-(D*.73%103);X<w/scale;X+=103){rect(X,-41,6,42,'#171729');rect(X,-37,5,4,'#ffbf65')}
 for(let y of [-43,-21,-5]){rect(0,y,w/scale,6,'#16192b');rect(0,y,w/scale,1,'#ffc27c')}
 for(let X=(x/scale+227-D*.8%660)%660-660;X<w/scale+70;X+=660){
 rect(X,-225,6,225,'#18152a');rect(X+4,-225,2,225,'#d27e57')
 poly('#1a1627',[X,-220],[X+42,-245],[X+72,-245],[X+72,-238],[X+42,-238],[X,-213])
 rect(X+41,-239,30,4,'#fff6ba')
 c.globalCompositeOperation='lighter';glow(X+56,-235,56,'#ffa546');glow(X+56,-235,18,'#ffebaa')
 oval(X+42,39,111,4,'#ffad541d');c.globalCompositeOperation='source-over'
 }
 c.restore()
 coach(x,base+speed*Math.sin(t*21)*scale,scale,a,D,['RM EXPRESS','BASTI','BASTI','KANPUR','LUCKNOW','FLUTTER','ANDROID'][i])
 for(let j=0;j<42;j++){
 let X=((j*137-t*13-D*.15)%w+w)%w,Y=h*(.54+.32*((j*33)%43)/43)+Math.sin(t+j)*7
 oval(X,Y,1.3,1.3,'rgba(255,201,111,'+(.38+.34*Math.sin(j+t*2))+')')
 }
}
function resize(){
 w=innerWidth;h=innerHeight;mobile=w<=h
 let r=Math.min(devicePixelRatio,2,2600/Math.max(w,h))
 cv.width=w*r;cv.height=h*r;c.scale(r,r);draw()
}
function tick(now){
 if(!paused&&!document.hidden&&last)t+=(now-last)/1000
 last=now
 if(t>=53){location.replace('classic.html');return}
 if(!paused&&!document.hidden)draw()
 requestAnimationFrame(tick)
}
play.onclick=()=>{paused=!paused;play.textContent=paused?'▶':'Ⅱ';play.ariaLabel=paused?'Play tour':'Pause tour'}
document.onvisibilitychange=()=>last=0
onresize=resize
if(location.hash||(!location.search&&matchMedia('(prefers-reduced-motion: reduce)').matches))location.replace('classic.html'+location.hash)
else{resize();requestAnimationFrame(tick)}
