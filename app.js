const $=s=>document.querySelector(s)
function draft(){
 msg.value='Hello The Valley Signature Clinic, I’d like to arrange a consultation. My interest is '+topic.value.toLowerCase()+'. Could you share your available times?'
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
