const $=s=>document.querySelector(s)
const isZh=document.documentElement.lang==="zh-Hans"
function draft(){
 msg.value=isZh?'您好，The Valley Signature Clinic，我想咨询「'+topic.selectedOptions[0].textContent+'」，请问有哪些时间可以预约？':'Hello The Valley Signature Clinic, I’d like to arrange a consultation. My interest is '+topic.value+'. Could you share your available times?'
 $('#copy').textContent=isZh?'复制咨询信息':'Copy enquiry'
}
const topic=$("#topic"),msg=$("textarea")
if(topic){topic.value=new URLSearchParams(location.search).get("topic")||"General consultation";if(!topic.value)topic.selectedIndex=0;draft()
topic.onchange=draft
msg.oninput=()=>$('#copy').textContent=isZh?'复制咨询信息':'Copy enquiry'
$('#copy').onclick=async e=>{
 try{await navigator.clipboard.writeText(msg.value);e.target.textContent=isZh?'已复制 ✓':'Copied ✓'}
 catch{msg.select();e.target.textContent=isZh?'请在设备上选择复制':'Select Copy on your device'}
}
}
const header=$('header'),menu=$('#menu'),toggle=$('#toggle')
const drops=[...menu.querySelectorAll('.drop')]
function expand(active){
 for(const item of drops)item.querySelector('button').setAttribute('aria-expanded',item===active)
}
function mobile(open){
 menu.classList.toggle('show',open)
 toggle.setAttribute('aria-expanded',open)
 expand(null)
}
toggle.onclick=()=>mobile(!menu.classList.contains('show'))
for(const item of drops){
 const button=item.querySelector('button')
 let hovered=false
 item.onpointerenter=e=>{
  if(e.pointerType==='mouse' && innerWidth>920){hovered=true;expand(item)}
 }
 item.onpointerleave=()=>{
  hovered=false
  if(innerWidth>920&&!item.contains(document.activeElement)&&button.getAttribute('aria-expanded')==='true')expand(null)
 }
 button.onclick=()=>{
  expand(hovered||button.getAttribute('aria-expanded')!=='true'?item:null)
  hovered=false
  if(innerWidth>920)button.blur()
 }
 item.onfocusout=e=>{if(e.relatedTarget&&!item.contains(e.relatedTarget))expand(null)}
}
document.addEventListener('click',e=>{if(!header.contains(e.target)||e.target.closest('a'))mobile(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  const active=menu.querySelector('[aria-expanded=true]')
  if(active){expand(null);active.focus()}
  else if(menu.classList.contains('show')){mobile(false);toggle.focus()}
 }
})
matchMedia('(max-width:920px)').onchange=()=>mobile(false)
let anchor=scrollY
function scrollHeader(){
 const y=Math.max(0,scrollY)
 header.classList.toggle('raised',y>10)
 if(y<95||y<anchor-6||menu.classList.contains('show'))header.classList.remove('away')
 else if(y>anchor+6){header.classList.add('away');expand(null)}
 if(Math.abs(y-anchor)>6||y===0)anchor=y
}
addEventListener('scroll',scrollHeader,{passive:true})
scrollHeader()
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches){
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   entry.target.classList.add('arrive')
   observer.unobserve(entry.target)
  }
 })
 const rows=new Map()
 document.querySelectorAll('.heading,.deck .tile,.feature,.options article,.process>div,.quick>div,.band h2,.careSteps li,.guideGrid article,.guideNav a,.more>div,.reading h2,#concerns .grid a,.serviceOptions h2').forEach(el=>{
  const rect=el.getBoundingClientRect()
  if(rect.top<innerHeight||!rect.width)return
  const row=Math.round(rect.top)
  const order=rows.get(row)||0
  rows.set(row,order+1)
  el.style.setProperty('--delay',Math.min(order,3)*70+'ms')
  observer.observe(el)
 })
}

const languages=document.querySelector('.languages')
function updateLanguageLinks(){
 for(const link of languages.querySelectorAll('a')){
  const url=new URL(link.href)
  url.search=location.search
  if(topic)url.searchParams.set('topic',topic.value)
  url.hash=location.hash
  link.href=url
 }
}
languages.addEventListener('toggle',updateLanguageLinks)
document.addEventListener('click',e=>{if(!languages.contains(e.target))languages.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&languages.open){languages.open=false;languages.querySelector('summary').focus()}})
for(const button of document.querySelectorAll('[data-filter]'))button.onclick=()=>{
 for(const entry of document.querySelectorAll('[data-cat]'))entry.hidden=button.dataset.filter!=='-1'&&entry.dataset.cat!==button.dataset.filter
 for(const other of document.querySelectorAll('[data-filter]'))other.setAttribute('aria-pressed',other===button)
}

const lookup=document.getElementById('lookup')
if(lookup){
 const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s.·-]/g,'')
 const filterGuide=()=>{
  const query=normal(lookup.value)
  let any=false
  for(const a of document.querySelectorAll('#matches a')){
   a.hidden=!query||!normal(a.dataset.key).includes(query)
   if(!a.hidden)any=true
  }
  document.querySelector('#matches p').hidden=!query||any
 }
 lookup.addEventListener('input',filterGuide)
 window.addEventListener('pageshow',filterGuide)
}

const compactHeader=matchMedia('(max-width:920px)')
const booking=header.querySelector('.cta')
const languageBar=$('.languageBar')
function placeControls(){
 languages.open=false
 if(compactHeader.matches){
  menu.append(languages,booking)
 }else{
  languageBar.append(languages)
  header.insertBefore(booking,toggle)
 }
}
compactHeader.addEventListener('change',placeControls)
placeControls()

const topicSwitches=[...document.querySelectorAll('.topicBar button')]
function showTopic(id){
 for(const btn of topicSwitches){
  const key=btn.getAttribute('aria-controls')
  btn.setAttribute('aria-expanded',key===id)
  document.getElementById(key).hidden=key!==id
 }
}
showTopic(location.hash.slice(1))
for(const btn of topicSwitches)btn.onclick=()=>{
 const open=btn.getAttribute('aria-expanded')==='false'
 showTopic(open?btn.getAttribute('aria-controls'):'')
 if(open&&btn.getBoundingClientRect().top>innerHeight*.52)btn.parentElement.scrollIntoView({block:'start'})
}
const groups=[...document.querySelectorAll('.serviceTabs button')]
for(const btn of groups)btn.onclick=()=>{
 for(const tab of groups)tab.setAttribute('aria-pressed',tab===btn)
 for(const a of document.querySelectorAll('[data-service]'))a.hidden=btn.dataset.group!=='0'&&btn.dataset.group!==a.dataset.service
 btn.scrollIntoView({inline:'nearest',block:'nearest'})
}
