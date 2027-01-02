const fs=require('fs')
const dict=require('./zh.json')
Object.assign(dict,{Blogs:'悦谷杂志',Blog:'悦谷杂志',Magazine:'悦谷杂志',Consultation:'咨询预约','Show concerns':'展开常见困扰','Show treatments':'展开疗程','Your enquiry':'咨询信息','Toggle menu':'展开菜单'})
const zh=t=>dict[t]||t.replace(/^Enquire about /,'咨询 ').replace(/ packaging$/,' 包装')
const icons={
 WhatsApp:'<path d="M4 16a9 9 0 1 1 4 4l-5 1z"/><path fill="currentColor" stroke="none" d="M8 7q1-1 2 1l1 2-1 1q1 2 3 3l1-1 3 1q1 1-1 3-4 1-9-7z"/>',
 Instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6"/>',
 Facebook:'<path fill="currentColor" stroke="none" d="M14 22v-9h3l.5-3H14V8q0-2 2-2h2V2h-3q-5 0-5 6v2H7v3h3v9z"/>'}
function footer(c){
 const t=(a,b)=>c?b:a
 const col=(label,items)=>'<div class="footList"><b>'+label+'</b>'+items.map(([f,n])=>'<a href="'+(c?'zh-':'')+f+'">'+n+'</a>').join('')+'</div>'
 return `<footer class="foot"><div class="brandInfoBox"><a class="logo" href="${c?'zh-':''}index.html">THE VALLEY<small>SIGNATURE CLINIC</small></a><p>${t('Aesthetic consultations for skin, facial features and body contours.','专注肌肤、面部与身体轮廓的医学美容咨询。')}</p>
 <div><strong>${t("Contact us","联系我们")}</strong>
 <dl><dt>${t("Phone","电话")}</dt><dd><a href="tel:+60122159628">+60 12 215 9628</a></dd><dt>${t("Address","地址")}</dt><dd><a href="https://www.google.com/maps/search/?api=1&amp;query=C-G-31%2010%20Boulevard%2C%20Lebuhraya%20SPRINT%2C%20Kampung%20Sungai%20Kayu%20Ara%2C%2047400%20Petaling%20Jaya%2C%20Selangor%2C%20Malaysia">C-G-31 10 Boulevard, Lebuhraya SPRINT, Kampung Sungai Kayu Ara, 47400 Petaling Jaya, Selangor, Malaysia</a></dd></dl>
 </div><div class="networks">${Object.entries(icons).map(([name,icon])=>`<button type="button" aria-label="${name}" aria-disabled="true" data-tip="${name} · ${t('Sample','示例')}"><svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6">${icon}</svg></button>`).join('')}</div></div>
 ${col(t('Explore','探索'),[['index.html',t('Home','首页')],['index.html#consultation-steps',t('Your consultation','咨询流程')],['blogs.html',t('Magazine','悦谷杂志')]])}
 ${col(t('Discover','了解更多'),[['treatments.html',t('All treatments','全部疗程')],['concerns.html',t('All concerns','常见困扰')],['faq.html',t('Frequently asked questions','常见问题')],['consultation.html',t('Plan a consultation','咨询预约')]])}
 <div class="legal">© 2026 The Valley Signature Clinic. ${t('All rights reserved.','版权所有。')}</div></footer>`
}
function write(file,html){
 pages.push([file,html])
 for(const c of [false,true]){
 let h=html
 if(c)h=h.replace('lang="en"','lang="zh-Hans"').replace(/<\/?i>/g,'').replace(/<option>([^<]+)</g,'<option value="$1">$1<').replace(/href="([a-z-]+\.html)/g,'href="zh-$1').replace(/(aria-label|alt|placeholder)="([^"]+)"/g,(_,key,a)=>key+'="'+zh(a)+'"').replace(/>([^<>]+)</g,(_,a)=>'>'+a.replace(a.trim(),zh(a.trim()))+'<').replace(/<title>(.*?) \|/,(_,a)=>'<title>'+zh(a)+' |')
 const lang=`<div class="languageBar"><details class="languages"><summary aria-label="${c?'切换语言':'Change language'}"><svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor"><circle cx="10" cy="10" r="9"/><ellipse cx="10" cy="10" rx="4" ry="9"/><path d="M1 10h18"/></svg>${c?'中文':'English'}</summary><div><a href="${file}.html" lang="en" ${!c?'aria-current="true"':''}>English</a><a href="zh-${file}.html" lang="zh-Hans" ${c?'aria-current="true"':''}>中文</a></div></details></div>`
 h=h.replace('<body>','<body>'+lang).replace('</main>','</main>'+footer(c))
 fs.writeFileSync((c?'zh-':'')+file+'.html',h)
 }
}
module.exports={write,dict}
const root='https://zeroads8888-netizen.github.io/the-valley-signature-clinic/'
const pages=[]
const posts=['skin-booster-vs-filler','texture-notes','first-consultation','event-planning']
const clean=s=>s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()
const editions=require('./issues.cjs')
function finish(){
 const urls=[]
 for(const [file,html] of pages)for(const c of [false,true]){
 const pre=c?'zh-':'',path=pre+file+'.html',url=root+path,lang=c?'zh-Hans':'en'
 const title=clean(html.match(/<title>(.*?) \|/)[1])
 const name=c?zh(title):title
 let page=fs.readFileSync(path,'utf8')
 const concern=require('./concern-details.cjs').records.find(x=>x.slug===file)
 const isArticle=posts.includes(file)||editions.some(e=>e.slug===file)
 const text=page.split('<main>')[1].split('</main>')[0]
 const heading=clean(text.match(/<h1>(.*?)<\/h1>/s)[1])
 let description=clean((text.match(/<p[^>]*>(.*?)<\/p>/s)||[])[1]||heading)
 if(file==='faq')description=c?'医美面诊前要准备什么？了解疗程选择、时间安排与咨询流程。':'Find out what to bring, how to prepare for an aesthetic consultation and how to plan around an event.'
 if(file==='index')description=c?'探索吉隆坡医学美容咨询、肌肤护理、面部提拉、填充及体重管理。':'Explore aesthetic consultations in Kuala Lumpur, from skin boosters and dermal fillers to lifting treatments and weight management.'
 const seo=file==='index'?(c?'吉隆坡医学美容咨询':'Aesthetic Consultations in Kuala Lumpur'):file==='blogs'?(c?'悦谷杂志｜吉隆坡医美与肌肤指南':'Magazine | Aesthetic Guides in Kuala Lumpur'):name
 const schemas=[{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:c?'首页':'Home',item:root+pre+'index.html'},...(isArticle?[{'@type':'ListItem',position:2,name:c?'悦谷杂志':'Magazine',item:root+pre+'blogs.html'}]:concern?[{'@type':'ListItem',position:2,name:c?'常见困扰':'Concerns',item:root+pre+'concerns.html'}]:[]),...(file==='index'?[]:[{'@type':'ListItem',position:concern||isArticle?3:2,name:heading,item:url}])]}]
 if(isArticle)schemas.push({'@type':'Article',headline:heading,description,inLanguage:lang,mainEntityOfPage:url,author:{'@type':'Organization',name:'The Valley Signature Clinic'},datePublished:text.match(/datetime="([^"]+)"/)[1],image:root+text.match(/<figure><img [^>]*src="([^"]+)"/)[1]})
 const faqs=[...text.matchAll(/<details><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/g)].map(m=>({'@type':'Question',name:clean(m[1]),acceptedAnswer:{'@type':'Answer',text:clean(m[2])}}))
 if(faqs.length)schemas.push({'@type':'FAQPage',mainEntity:faqs})
 const meta=`<title>${seo} | The Valley Signature Clinic</title><meta name="description" content="${description.replaceAll('"','&quot;')}"><link rel="canonical" href="${url}"><link rel="alternate" hreflang="en" href="${root+file}.html"><link rel="alternate" hreflang="zh-Hans" href="${root}zh-${file}.html"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':schemas})}</script>`
 page=page.replace(/<title>.*?<\/title>/,meta)
 if(!isArticle&&file!=='blogs'&&file!=='concerns'){
 const linked=editions.filter(e=>e.services.includes(file)).map(e=>e.slug)
 const list=linked.length?[...new Set([...linked,...(concern?concern.reading.map(i=>posts[i]):posts.slice(2))])].slice(0,3):concern?concern.reading.map(i=>posts[i]):file==='index'?editions.slice(0,3).map(e=>e.slug):file==='faq'?['skin-boosters','dermal-fillers','lifting-tightening']:file==='event-planning'?[]:['skin-boosters','dermal-fillers','skin-texture'].includes(file)?posts.slice(0,2):posts.slice(2)
 const more=list.map(s=>'<a class="line" href="'+pre+s+'.html">'+clean(fs.readFileSync(pre+s+'.html','utf8').match(/<h1>(.*?)<\/h1>/s)[1])+'</a>').join('')
 page=page.replace('</main>','<section class="more"><h2>'+(file==='faq'?(c?'相关疗程':'Related treatments'):(c?'悦谷杂志':'Magazine'))+'</h2><div>'+more+'</div></section></main>')
 }
 fs.writeFileSync(path,page)
 urls.push('<url><loc>'+url+'</loc></url>')
 }
 fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join('')+'</urlset>')
}
module.exports.finish=finish
