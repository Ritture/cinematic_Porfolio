import {Chess} from './chess.js'
function setup(root,reset){
root.innerHTML='<div class="row"><select aria-label="Opponent"><option>Vs computer</option><option>Two players</option></select><button class="btn" id="newGame">New game</button></div><div id="game"></div>'
const select=root.querySelector('select'),start=()=>reset(root.querySelector('#game'),!select.selectedIndex)
select.onchange=root.querySelector('#newGame').onclick=start;start()}
export function chess(root,win,live,beep){
let epoch=0;setup(root,(el,solo)=>{
const id=++epoch,g=new Chess(),pieces={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'},values={p:100,n:320,b:330,r:500,q:900,k:0};
let chosen='',last=null,promote=null
function bot(){if(id!==epoch||!live())return;let max=-Infinity,m;
for(let a of g.moves({verbose:true})){g.move(a);let replies=g.moves({verbose:true});let s=values[a.captured]||0;if(a.promotion)s+=800;if(!replies.length&&g.inCheck())s+=100000;if(g.inCheck())s+=32;s-=Math.max(0,...replies.map(b=>(values[b.captured]||0)+(b.promotion?800:0)));s+=Math.random()*12+8-Math.abs(a.to.charCodeAt(0)-100.5)-Math.abs(a.to[1]-4.5);g.undo();if(s>max){m=a;max=s}}
if(m)play(m)}
function play(m){last=g.move(m);chosen='';promote=null;beep(360);draw()}
function draw(){const over=g.isGameOver(),turn=g.turn(),side=turn==='w'?'White':'Black',cpu=solo&&turn==='b'&&!over
let msg=g.isCheckmate()?'Checkmate! '+(turn==='w'?'Black':'White')+' wins.':over?'Draw'+(g.isStalemate()?' by stalemate.':'.'):cpu?'Computer thinking…':side+' to move'+(g.inCheck()?' • Check!':'')
el.innerHTML='<div class="row" role="status">'+msg+'<span>'+(last?last.san:'')+'</span></div><div class="board"></div><div class="actions"></div><p style="margin-top:15px">White starts at the bottom. Select a piece, then a highlighted square. '+(solo?'You play White.':'Pass the device after each move.')+'</p>'
if(g.isCheckmate()&&(!solo||turn==='b'))win()
const board=el.querySelector('.board'),actions=el.querySelector('.actions'),moves=chosen?g.moves({square:chosen,verbose:true}):[]
for(let y=8;y>=1;y--)for(let x=0;x<8;x++){const sq='abcdefgh'[x]+y,p=g.get(sq),b=document.createElement('button'),legal=moves.filter(a=>a.to===sq);
b.className='sq'+((x+y)%2?' dark':'')+(p?' filled':'')+(p?.color==='w'?' white':'')+(chosen===sq?' selected':'')+(legal.length?' legal':'')+(last&&[last.from,last.to].includes(sq)?' last':'');b.textContent=p?pieces[p.type]:'';b.ariaLabel=sq+(p?' '+(p.color==='w'?'white ':'black ')+({p:'pawn',n:'knight',k:'king',q:'queen',b:'bishop',r:'rook'})[p.type]:'');b.disabled=over||cpu||!!promote
b.onclick=()=>{if(legal.length>1){promote=legal;draw()}else if(legal.length)play(legal[0]);else{chosen=chosen!==sq&&p?.color===turn?sq:'';draw()}};board.append(b)}
if(promote){actions.textContent='Promote to ';promote.forEach(m=>{let b=document.createElement('button');b.className='btn';b.textContent=({q:'Queen',n:'Knight',r:'Rook',b:'Bishop'})[m.promotion];b.onclick=()=>play(m);actions.append(b)})}
if(cpu)setTimeout(bot,300)}
draw()})}
const track=[[6,1],[6,2],[6,3],[6,4],[6,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,7],[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,9],[6,10],[6,11],[6,12],[6,13],[6,14],[7,14],[8,14],[8,13],[8,12],[8,11],[8,10],[8,9],[9,8],[10,8],[11,8],[12,8],[13,8],[14,8],[14,7],[14,6],[13,6],[12,6],[11,6],[10,6],[9,6],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0],[7,0],[6,0]]
const safe=[0,8,13,21,26,34,39,47]
export function ludo(root,win,live,beep){
let epoch=0;setup(root,(el,solo)=>{
const id=++epoch,names=['Red','Blue'],colors=['#ce393e','#275ac9'],tints=['#ffadaa','#a0caff'],pos=[[-1,-1,-1,-1],[-1,-1,-1,-1]]
let side=0,roll=0,winner=-1,last='Roll a six to leave the yard.',sixes=0
const idx=(s,p)=>(p+s*26)%52,coord=(s,p,i)=>p<0?[1+2*(i%2)+s*9,1+2*Math.floor(i/2)+s*9]:p>=51?[7,s?64-p:p-50]:track[idx(s,p)]
const valid=()=>pos[side].map((p,i)=>p<0?roll===6?i:-1:p+roll<=56?i:-1).filter(i=>i>=0)
function later(f){setTimeout(()=>{if(live()&&id===epoch)f()},580)}
function finish(extra){if(!extra){side=1-side;sixes=0}roll=0;draw()}
function dice(){if(roll||winner>=0)return;roll=1+Math.floor(Math.random()*6);beep(320);sixes=roll===6?sixes+1:0;last=names[side]+' rolled '+roll+'.';if(sixes===3){last+=' Three sixes, turn lost.';finish(false)}else if(!valid().length){last+=' No move.';finish(roll===6)}else draw()}
function capture(p){return p<51&&!safe.includes(idx(side,p))&&pos[1-side].some(v=>v>=0&&v<51&&idx(1-side,v)===idx(side,p))}
function move(i){if(!roll||!valid().includes(i))return;let p=pos[side][i]<0?0:pos[side][i]+roll;pos[side][i]=p;beep(520);let hit=capture(p);if(hit){pos[1-side]=pos[1-side].map(v=>v>=0&&v<51&&idx(1-side,v)===idx(side,p)?-1:v);last+=' Capture!'}if(p===56)last+=' Home!';if(pos[side].every(v=>v===56)){winner=side;if(!solo||side===0)win();draw();return}finish(roll===6||hit||p===56)}
function draw(){const cpu=solo&&side===1,over=winner>=0;
el.innerHTML='<div class="row"><strong role="status" style="color:'+colors[side]+'">'+names[side]+(over?' wins!':cpu?' • Computer':roll?' • Choose a token':' • Your roll')+'</strong><button class="gold" id="die">'+(over?'Finished':roll?'⚄  Rolled '+roll:'Roll dice')+'</button></div><div class="board ludo"></div><div class="row" style="margin-top:10px"><b>Red home '+pos[0].filter(v=>v===56).length+'/4</b><b>Blue home '+pos[1].filter(v=>v===56).length+'/4</b></div><p>'+last+'</p><details><summary>How to play</summary><p>Red starts on the left, Blue on the right. Roll six to enter. Tap a highlighted token to move clockwise. Stars are safe. Landing on rivals elsewhere sends them back, including stacked rivals. Six, capture or reaching home earns another roll. Three consecutive sixes cancel the third roll. Bring all four home by exact rolls to win.</p></details>'
const btn=el.querySelector('#die');btn.disabled=cpu||!!roll||over;btn.onclick=dice;if(roll&&!over)btn.textContent=String.fromCodePoint(9855+roll)+' Rolled '+roll
const board=el.querySelector('.board'),cells=[]
for(let y=0;y<15;y++)for(let x=0;x<15;x++){let c=document.createElement('div');c.className='cell';if((x<6||x>8)&&(y<6||y>8)){c.style.background=[colors[0],'#56ae76','#eebd35',colors[1]][+(x>8)+2*(y>8)];if((x%9)>0&&(x%9)<5&&(y%9)>0&&(y%9)<5)c.style.background='#fff6d8'}if(x===7&&y>0&&y<14)c.style.background=y<7?'#a5dfb1':'#ffe18e';if(y===7&&x>0&&x<14)c.style.background=tints[+(x>7)];if(x===7&&y===7)c.textContent='★';board.append(c);cells.push(c)}
safe.forEach(i=>{let [y,x]=track[i],cell=cells[y*15+x];cell.textContent='★';if(i===0||i===26)cell.style.background=tints[+(i===26)]})
let options=valid()
pos.forEach((list,s)=>list.forEach((p,i)=>{if(p===56)return;let [y,x]=coord(s,p,i),c=cells[y*15+x],b=document.createElement('button');if(!c.children.length)c.textContent='';else c.classList.add('multi');b.className='pawn';b.textContent=i+1;b.ariaLabel=names[s]+' token '+(i+1);b.style.background=colors[s];b.disabled=true;if(!cpu&&!over&&roll&&s===side&&options.includes(i)){b.disabled=false;b.classList.add('pick');b.onclick=e=>{e.stopPropagation();move(i)};c.onclick=()=>move(i)}c.append(b)}))
if(cpu&&!over)later(()=>{if(!roll)return dice();function rank(i){let p=pos[side][i],q=p<0?0:p+roll;return q===56?250:capture(q)?200:p<0?150:q+Math.random()*10}move(options.sort((a,b)=>rank(b)-rank(a))[0])})}
draw()})}
