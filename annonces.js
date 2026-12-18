;(()=>{
 document.getElementById('callUnit').value='5'
 const icon=document.getElementById('callIcon')
 function badge(x,y,amount,color){
  return '<g transform="translate('+x+' '+y+')"><rect x="-48" y="-21" width="96" height="42" rx="21" fill="'+color+'" stroke="#fff8df" stroke-width="2"/>'+label(0,0,amount+' €',26,'#102226')+'</g>'
 }
 race(10,icon,null,point=>{
  const [x,y]=point(wheel.indexOf(23))
  return '<path d="M'+x+' -14 V'+(y-12)+'" stroke="#ff91ad" stroke-width="4"/>'+badge(x,-34,50,'#ff91ad')+badge(837,90,60,'#ffda88')
 })
 for(const text of icon.querySelectorAll('text')){
  if(text.textContent===zone(11)){
   text.setAttribute('x',837)
   text.setAttribute('y',62)
   text.setAttribute('style','font-size:19px')
  }else if(text.textContent===zone(8))text.remove()
 }
})()
