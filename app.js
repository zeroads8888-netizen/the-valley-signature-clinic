const $=s=>document.querySelector(s)
const groups=[
['Expression lines','Botox · Korean options','Forehead lines, frown lines and crow’s feet. Ask how treatment might affect your natural expressions.'],
['Skin boosters','Profhilo · EXO HL · NCTF 135 HA · Hilowave · Rejuran Healer · Juvelook + Inno HA','Discuss your skin texture, hydration and what you hope to change.'],
['Dermal fillers','Restylane','Bring up areas where you notice a change in volume or definition.'],
['Biostimulation','Sculptra · Radiesse · PB Serum','Ask how these options differ in purpose, timing and aftercare.'],
['Endolift','Face · Neck · Under the chin','Discuss the areas you want assessed and how much recovery time to plan for.'],
['Lifting & tightening','HIFU for face or face and neck · Ultherapy · Density · Ultherapy + Density','Compare individual and combined device treatments with your doctor.'],
['Weight management','Mounjaro','A consultation to discuss your health history, goals and whether prescription treatment is appropriate.']]
const dialog=$('dialog'),topic=$('#topic'),msg=$('textarea')
function draft(){
 msg.value='Hello The Valley Signature Clinic, I’d like to arrange a consultation. My interest is '+topic.value.toLowerCase()+'. Could you share your available times?'
 $('#copy').textContent='Copy enquiry'
}
function plan(i){topic.selectedIndex=i;draft();dialog.showModal()}
groups.forEach(([title,options,description],i)=>{
 topic.add(new Option(title))
 const row=document.createElement('details')
 row.innerHTML='<summary><b>0'+(i+1)+'</b>'+title+'</summary><strong>'+options+'</strong><p>'+description+'</p><button>Plan a consultation ↗</button>'
 row.querySelector('button').onclick=()=>plan(i+1)
 $('#list').append(row)
 row.open=!i
})
;['Fine lines','Skin texture','Facial volume','Skin firmness','Body weight'].forEach((title,i)=>{
 const btn=document.createElement('button')
 btn.innerHTML=title+' <span>↗</span>'
 btn.onclick=()=>{
  const idx=[0,1,2,5,6][i]
  Array.from($('#list').children).forEach((row,j)=>row.open=j===idx)
  $('#list').children[idx].scrollIntoView({block:'center'})
 }
 $('#choices').append(btn)
})
document.querySelectorAll('.consult').forEach(b=>b.onclick=()=>plan(0))
topic.onchange=draft
msg.oninput=()=>$('#copy').textContent='Copy enquiry'
$('#copy').onclick=async e=>{
 try{await navigator.clipboard.writeText(msg.value);e.target.textContent='Copied ✓'}
 catch{msg.select();e.target.textContent='Select Copy on your device'}
}
$('#toggle').onclick=()=>$('#toggle').setAttribute('aria-expanded',$('nav').classList.toggle('show'))
$('nav').onclick=()=>{$('nav').classList.remove('show');$('#toggle').setAttribute('aria-expanded','false')}
