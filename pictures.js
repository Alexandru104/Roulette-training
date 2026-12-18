let pictureTimer
;(()=>{
 const el=id=>document.getElementById(id)
 const table=el('picTable'),field=el('picAnswer'),output=el('picResult'),pad=el('picPad')
 const groups=[35,17,8].map(pay=>bets.filter(b=>b.pay===pay&&b.nums.includes(5)))
 let grid=''
 for(let n=1;n<=12;n++){
  const x=14+78*Math.floor((n-1)/3),y=14+76*(2-(n-1)%3)
  grid+=rect(x,y,78,76,color(n))+label(x+39,y+38,n)
 }
 grid+=rect(95,93,72,70,'none','#ffda72',5)
 const spots=bets.filter(b=>b.nums.includes(5))
 const collection=[[{"type":"Plein","numeros":[5]},{"type":"Cheval","numeros":[5,8]}],[{"type":"Cheval","numeros":[2,5]},{"type":"Plein","numeros":[5]},{"type":"Cheval","numeros":[5,8]}],[{"type":"Plein","numeros":[5]},{"type":"Cheval","numeros":[4,5]},{"type":"Cheval","numeros":[2,5]},{"type":"Cheval","numeros":[5,8]},{"type":"Cheval","numeros":[5,6]}],[{"type":"Plein","numeros":[5]},{"type":"Carré","numeros":[2,3,5,6]}],[{"type":"Carré","numeros":[2,3,5,6]},{"type":"Plein","numeros":[5]},{"type":"Carré","numeros":[5,6,8,9]}],[{"type":"Carré","numeros":[2,3,5,6]},{"type":"Plein","numeros":[5]},{"type":"Carré","numeros":[5,6,8,9]},{"type":"Carré","numeros":[4,5,7,8]},{"type":"Carré","numeros":[1,2,4,5]}],[{"type":"Carré","numeros":[2,3,5,6]},{"type":"Cheval","numeros":[5,6]}],[{"type":"Carré","numeros":[2,3,5,6]},{"type":"Cheval","numeros":[5,6]},{"type":"Carré","numeros":[5,6,8,9]}],[{"type":"Carré","numeros":[2,3,5,6]},{"type":"Cheval","numeros":[5,6]},{"type":"Carré","numeros":[5,6,8,9]},{"type":"Cheval","numeros":[2,5]},{"type":"Plein","numeros":[5]},{"type":"Cheval","numeros":[5,8]}],[{"type":"Carré","numeros":[2,3,5,6]},{"type":"Cheval","numeros":[5,6]},{"type":"Carré","numeros":[5,6,8,9]},{"type":"Cheval","numeros":[5,8]},{"type":"Plein","numeros":[5]},{"type":"Cheval","numeros":[2,5]},{"type":"Carré","numeros":[1,2,4,5]},{"type":"Cheval","numeros":[4,5]},{"type":"Carré","numeros":[4,5,7,8]}],[{"type":"Carré","numeros":[2,3,5,6]},{"type":"Cheval","numeros":[5,6]},{"type":"Carré","numeros":[5,6,8,9]},{"type":"Cheval","numeros":[5,8]},{"type":"Plein","numeros":[5]},{"type":"Cheval","numeros":[2,5]},{"type":"Carré","numeros":[1,2,4,5]},{"type":"Cheval","numeros":[4,5]},{"type":"Carré","numeros":[4,5,7,8]},{"type":"Sixain","numeros":[4,5,6,7,8,9]},{"type":"Transversale pleine","numeros":[4,5,6]},{"type":"Sixain","numeros":[1,2,3,4,5,6]}],[{"type":"Carré","numeros":[1,2,4,5]},{"type":"Plein","numeros":[5]},{"type":"Carré","numeros":[4,5,7,8]}],[{"type":"Plein","numeros":[5]},{"type":"Carré","numeros":[2,3,5,6]},{"type":"Carré","numeros":[1,2,4,5]}],[{"type":"Plein","numeros":[5]},{"type":"Carré","numeros":[5,6,8,9]},{"type":"Carré","numeros":[4,5,7,8]}],[{"type":"Carré","numeros":[1,2,4,5]},{"type":"Cheval","numeros":[4,5]},{"type":"Carré","numeros":[4,5,7,8]},{"type":"Cheval","numeros":[5,8]},{"type":"Plein","numeros":[5]},{"type":"Cheval","numeros":[2,5]}],[{"type":"Plein","numeros":[5]},{"type":"Cheval","numeros":[5,6]}],[{"type":"Plein","numeros":[5]},{"type":"Cheval","numeros":[4,5]},{"type":"Cheval","numeros":[5,6]}],[{"type":"Carré","numeros":[1,2,4,5]},{"type":"Cheval","numeros":[4,5]},{"type":"Carré","numeros":[4,5,7,8]}],[{"type":"Carré","numeros":[2,3,5,6]},{"type":"Cheval","numeros":[2,5]},{"type":"Carré","numeros":[1,2,4,5]},{"type":"Cheval","numeros":[4,5]},{"type":"Plein","numeros":[5]},{"type":"Cheval","numeros":[5,6]}],[{"type":"Carré","numeros":[4,5,7,8]},{"type":"Cheval","numeros":[4,5]},{"type":"Plein","numeros":[5]},{"type":"Cheval","numeros":[5,6]},{"type":"Carré","numeros":[5,6,8,9]},{"type":"Cheval","numeros":[5,8]}],[{"type":"Carré","numeros":[4,5,7,8]},{"type":"Plein","numeros":[5]},{"type":"Carré","numeros":[1,2,4,5]}]]
 const models=collection.map(row=>row.map(x=>spots.findIndex(b=>b.name===x.type&&b.nums.join()===x.numeros.join())))
 for(const corner of groups[2]){
  for(const split of groups[1]){
   if(!split.nums.every(n=>corner.nums.includes(n)))continue
   const pair=[spots.indexOf(corner),spots.indexOf(split)]
   if(!models.some(row=>row.length===2&&pair.every(id=>row.includes(id))))models.push(pair)
  }
 }
 const signatures=models.map(row=>row.slice().sort((a,b)=>a-b).join(','))
 const rounds=[],pairs=[],others=[]
 models.forEach((row,id)=>{
  const sum=row.reduce((total,j)=>total+spots[j].pay,0)
  if(sum===25)pairs.push(id)
  else others.push(id)
 })
 function shuffle(ids){
  for(let i=ids.length-1;i>0;i--){
   const j=randomInt(0,i)
   ;[ids[i],ids[j]]=[ids[j],ids[i]]
  }
  return ids
 }
 let remaining=[]
 function addSeries(){
  // Rotate all eight 25-point figures over two sets of 28 rounds.
  if(!remaining.length)remaining=shuffle([...pairs])
  const selected=remaining.splice(0,pairs.length/2)
  const extra=shuffle([...others]).slice(0,pairs.length-selected.length)
  const order=[...others,...selected,...extra]
  do{
   shuffle(order)
  }while(order.some((id,i)=>{
   const prev=i?order[i-1]:rounds[rounds.length-1]
   return signatures[id]===signatures[prev]||(pairs.includes(id)&&pairs.includes(prev))
  }))
  rounds.push(...order)
 }
 let index=-1,current
 function render(picks){
  const svg=grid+picks.map(b=>chip(b.x-78,b.y-30,1,'#ff91ad')).join('')
  const sum=picks.reduce((n,b)=>n+b.pay,0)
  const detail=[35,17,11,8,5].map(pay=>{const k=picks.filter(b=>b.pay===pay).length;return k?k+' × '+pay:''}).filter(Boolean).join(' + ')
  return {svg,sum,detail}
 }
 function show(i){
  clearTimeout(pictureTimer)
  if(i===rounds.length)addSeries()
  index=i
  current=render(models[rounds[i]].map(j=>spots[j]))
  el("picProgress").textContent=(i%models.length+1)+" / "+models.length
  table.innerHTML=current.svg
  field.value=output.textContent=field.className=''
  el('picPrev').disabled=i===0
 }
 function key(k){
  const r=current
  if(field.className==='right')return
  if(k==='OK'){
   if(!field.value)return
   const correct=Number(field.value)===r.sum
  answerFeedback(correct)
   field.className=correct?'right':'error'
   output.textContent=correct?'Exact !':'Réessayez'
   if(correct)pictureTimer=setTimeout(()=>show(index+1),1100)
   return
  }
  if(k==='⌫')field.value=field.value.slice(0,-1)
  else if(field.className==='error')field.value=k
  else if(field.value.length<3)field.value+=k
  field.className=output.textContent=''
 }
 field.oninput=()=>{field.value=field.value.replace(/[^0-9]/g,'');field.className=output.textContent=''}
 pad.innerHTML=el('pad').innerHTML
 for(const button of pad.children)button.onclick=()=>key(button.textContent)
 el('picNext').onclick=()=>show(index+1)
 el('picPrev').onclick=()=>show(index-1)
 el('picHint').onclick=()=>{
  const r=current
  output.textContent=r.detail+' = '+r.sum
 }
 document.addEventListener('keydown',e=>{
  if(el('pictures').hidden||e.ctrlKey||e.metaKey||e.altKey)return
  if(e.key==='Enter'&&e.target.tagName==='BUTTON'&&!pad.contains(e.target))return
  if(/^[0-9]$/.test(e.key)||['Backspace','Enter'].includes(e.key)){
   e.preventDefault()
   key(e.key==='Enter'?'OK':e.key==='Backspace'?'⌫':e.key)
  }
 })
 window.addEventListener('hashchange',()=>{if(location.hash==='#pictures'&&field.className==='right')show(index+1)})
 show(0)
})()
