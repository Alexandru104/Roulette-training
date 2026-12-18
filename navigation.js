const homeView=document.getElementById('home')
const exerciseView=document.getElementById('exercise')
function showView(){
 const callsOpen=location.hash==='#annonces'
 document.getElementById('calls').hidden=!callsOpen
 const playing=location.hash==='#calcul'
 const picture=location.hash==='#pictures'
 const series=location.hash==='#series'
 document.getElementById('seriesPage').hidden=!series
 const order=location.hash==='#ordre'
 document.getElementById('orderPage').hidden=!order
 if(order)centerOrder()
 homeView.hidden=callsOpen||playing||picture||order||series
 document.getElementById('pictures').hidden=!picture
 if(!picture)clearTimeout(pictureTimer)
 exerciseView.hidden=!playing
 document.title=(callsOpen?'Les annonces':series?'Les séries':order?'Ordre de paiement':picture?'Les figures':playing?'Calcul des paiements':'Exercices')+' · Atelier'
 if(!playing){
  if(menu.open)menu.close()
  clearTimeout(timer)
 }else{
  const n=Number(winner.textContent)
  race(n)
  focusWinner()
  revealActive()
  if(active===-1&&!returnRound)timer=setTimeout(round,1100)
 }
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',showView)
showView()

function menuChip(x,y,r){
 return '<g transform="translate('+x+' '+y+')"><circle cy="3" r="'+r+'" fill="#542534"/><circle r="'+r+'" fill="#ff91ad" stroke="#461c32" stroke-width="2"/><circle r="'+(r-3)+'" fill="none" stroke="#fff5ed" stroke-width="4" stroke-dasharray="6 6" pathLength="96"/><circle r="'+(r-7)+'" fill="#d95681"/></g>'
}
function menuSample(){
 let grid=''
 for(let n=1;n<=9;n++){
  const x=3+78*Math.floor((n-1)/3),y=3+78*(2-(n-1)%3)
  grid+=rect(x,y,78,78,color(n),'#fff2d5',3)+label(x+39,y+39,n,38)
 }
 for(const [x,y] of [[120,81],[81,120],[159,120],[120,159],[120,120]])grid+=menuChip(x,y,18)
 document.getElementById('picSample').innerHTML=grid

}
menuSample()
