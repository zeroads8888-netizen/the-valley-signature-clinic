const $=s=>document.querySelector(s)
function draft(){
 msg.value='Hello The Valley Signature Clinic, I’d like to arrange a consultation. My interest is '+topic.value+'. Could you share your available times?'
 $('#copy').textContent='Copy enquiry'
}
const topic=$("#topic"),msg=$("textarea")
if(topic){topic.value=new URLSearchParams(location.search).get("topic")||"General consultation";if(!topic.value)topic.selectedIndex=0;draft()
topic.onchange=draft
msg.oninput=()=>$('#copy').textContent='Copy enquiry'
$('#copy').onclick=async e=>{
 try{await navigator.clipboard.writeText(msg.value);e.target.textContent='Copied ✓'}
 catch{msg.select();e.target.textContent='Select Copy on your device'}
}
}
$('#toggle').onclick=()=>$('#toggle').setAttribute('aria-expanded',$('nav').classList.toggle('show'))
$('nav').onclick=()=>{$('nav').classList.remove('show');$('#toggle').setAttribute('aria-expanded','false')}
document.querySelectorAll('.drop button').forEach(button=>{
 button.onclick=e=>{
  e.stopPropagation()
  const open=button.getAttribute('aria-expanded')==='true'
  document.querySelectorAll('.drop button').forEach(b=>b.setAttribute('aria-expanded','false'))
  button.setAttribute('aria-expanded',!open)
 }
})
function dismiss(){document.querySelectorAll('.drop button').forEach(b=>b.setAttribute('aria-expanded','false'))}
document.addEventListener('click',dismiss)
document.addEventListener('keydown',e=>{if(e.key==='Escape')dismiss()})
