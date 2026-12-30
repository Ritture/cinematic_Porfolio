import {chess,ludo} from './boards.js'
const room=document.querySelector('#arcade'),buttons=room.querySelectorAll('[data-board]')
let active
function show(name){
 if(active===name)return
 active=name
 buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.board===name))
 const root=document.createElement('div')
 document.querySelector('#tabletop').replaceChildren(root)
 ;({chess,ludo})[name](root,()=>{},()=>root.isConnected,()=>{})
}
function route(){
 const name=location.hash.slice(1)
 if(['chess','ludo'].includes(name)){
 show(name)
 room.scrollIntoView({behavior:'instant'})
 }else if(!active)show('chess')
}
buttons.forEach(b=>b.onclick=()=>{show(b.dataset.board);history.replaceState(null,'','#'+active)})
addEventListener('hashchange',route);route()
