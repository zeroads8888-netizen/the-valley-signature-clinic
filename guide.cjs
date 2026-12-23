const sections=[]
for(const line of require('fs').readFileSync('catalogue.txt','utf8').trim().split('\n')){
 const [id,name,zh,en,cn]=line.split('|')
 if(!cn) throw Error(line)
 if(id.startsWith('#')) sections.push({slug:id.slice(1),name,zh,en,cn,items:[]})
 else sections.at(-1).items.push({id,name,zh:zh||name,en,cn})
}
const title='Treatment and brand directory'
const paths=[[0],[2,4],[1],[3],[11],[7,10],[5],[6]]
const refs={
 2:['Cleveland Clinic · PRP','https://my.clevelandclinic.org/cosmetic-plastic-surgery/procedures/prp-therapy'],
 3:['Sculptra · FAQ','https://www.sculptrausa.com/faqs'],
 1:['FDA · Dermal fillers','https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/dermal-fillers-soft-tissue-fillers'],
 6:['FDA · Regenerative medicine','https://www.fda.gov/vaccines-blood-biologics/consumers-biologics/important-patient-and-consumer-information-about-regenerative-medicine-therapies'],
 7:['Thermage','https://ca.thermage.com/hcp'],
 8:['American Academy of Dermatology · Scars','https://www.aad.org/public/diseases/a-z/scars-treatment'],
 9:['NHS · Hair transplant','https://www.nhs.uk/tests-and-treatments/cosmetic-procedures/cosmetic-surgery/hair-transplant/'],
 10:['FDA · RF microneedling','https://www.fda.gov/medical-devices/safety-communications/potential-risks-certain-uses-radiofrequency-rf-microneedling-fda-safety-communication'],
 11:['FDA · Body contouring','https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/non-invasive-body-contouring-technologies'],
 13:['Hydrafacial · Boosters','https://www.hydrafacial.com/collections/boosters']
}
module.exports=dict=>{
 const t=(a,b)=>(dict[a]=b,a)
 t(title,'疗程与品牌目录')
 const note=t('AI illustrations show the topic, not actual packaging or clinic photographs. Confirm product identity, local registration and availability with the clinic.','AI 示意图仅用于说明主题，并非实际包装或诊所实拍。请向诊所核实产品全名、本地注册及供应情况。')
 for(const s of sections) for(const x of [s,...s.items]){
  t(x.name,x.zh); t(x.en,x.cn)
  if(x.id)t(x.name+' illustration',x.zh+'示意图')
 }
 const directory='<a class="cta" href="directory.html">'+title+'</a>'
 const entry=s=>'<a class="line" href="'+s.slug+'.html">'+s.name+'</a>'
 const related=i=>'<section class="more"><h2>'+title+'</h2><div>'+paths[i].map(n=>entry(sections[n])).join('')+entry({name:t('All categories','全部分类'),slug:'directory'})+'</div></section>'
 function render(page){
 const lead=t('Find a treatment, device or skincare brand by name. Select a category to compare options and prepare questions for your doctor.','输入疗程、仪器或护肤品牌名称，或按分类浏览，比较不同项目并准备面诊问题。')
 const label=t('Search by name','按名称搜索')
 const existing='<a class="line" hidden data-key="Belotero" href="dermal-fillers.html#belotero">Belotero</a><a class="line" hidden data-key="Juvéderm" href="dermal-fillers.html#juvederm">Juvéderm</a>'
 const search='<label for="lookup">'+label+'</label><input type="search" id="lookup" autocomplete="off" aria-controls="matches"><div id="matches" aria-live="polite">'+existing+sections.map(s=>s.items.map(x=>'<a class="line" hidden data-key="'+x.name+' '+x.zh+' '+s.name+' '+s.zh+' '+x.en+' '+x.cn+'" href="'+s.slug+'.html#item-'+x.id+'">'+x.name+'</a>').join('')).join('')+'<p hidden>'+t('No match. Try a shorter name.','没有符合的结果，请试用较短的名称。')+'</p></div>'
 page('directory',title,'<section class="guide"><h1>'+title+'</h1><p>'+lead+'</p>'+search+'<div class="guideNav">'+sections.map(entry).join('')+'</div><p>'+note+'</p></section>','treatments')
 sections.forEach((s,i)=>{
 const cards=s.items.map(x=>`<article id="item-${x.id}"><figure><img src="assets/guide/${x.id}.webp" width="276" height="276" loading="lazy" alt="${x.name} illustration"><figcaption>${t('AI illustration','AI 示意图')}</figcaption></figure><div><h2>${x.name}</h2><p>${x.en}</p></div></article>`).join('')
 const ref=refs[i]?'<a class="line" href="'+refs[i][1]+'">'+refs[i][0]+'</a>':''
 const next=sections[(i+1)%sections.length]
 const back='<a class="label" href="directory.html">'+title+'</a>'
 page(s.slug,s.name,'<section class="guide">'+back+'<h1>'+s.name+'</h1><p>'+s.en+'</p><aside>'+note+'</aside><div class="guideGrid">'+cards+'</div>'+ref+entry(next)+'<div class="actions">'+directory+(i===6?'':'<a class="cta" href="consultation.html">'+t('Prepare a consultation','准备面诊')+'</a>')+'</div></section>','treatments')
 })
 }
 return {title,related,directory,render}
}
