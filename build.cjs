const groups=[
['Expression lines','Botox · Korean options','Forehead lines, frown lines and crow’s feet. Ask how treatment might affect your natural expressions.'],
['Skin boosters','Profhilo · EXO HL · NCTF 135 HA · Hilowave · Rejuran Healer · Juvelook + Inno HA','Discuss your skin texture, hydration and what you hope to change.'],
['Dermal fillers','Restylane','Compare Restylane, Belotero and Juvéderm. Your doctor can explain how the gels differ and help you decide whether a filler suits your goals.'],
['Biostimulation','Sculptra · Radiesse · PB Serum','Ask how these options differ in purpose, timing and aftercare.'],
['Endolift','Face · Neck · Under the chin','Discuss the areas you want assessed and how much recovery time to plan for.'],
['Lifting & tightening','HIFU for face or face and neck · Ultherapy · Density · Ultherapy + Density','Compare individual and combined device treatments with your doctor.'],
['Weight management','Mounjaro','A consultation to discuss your health history, goals and whether prescription treatment is appropriate.'],
['Nutrient IV Drip Therapies','nutrient IV drips','Ask about available nutrient IV drips, their ingredients and whether an infusion is appropriate for you.']]
const fs=require('fs')
const slugs=['expression-lines','skin-boosters','dermal-fillers','biostimulation','endolift','lifting-tightening','weight-management','iv-drip-therapy']
const images=['profile','serum','portrait','serum','profile','device','portrait']
const concerns=[
['Fine lines','fine-lines','Do lines appear only when you smile or frown, or do you also see them when your face is relaxed?','Forehead creases|Lines between the brows|Crow’s feet',[0,1]],
['Skin texture','skin-texture','Think about how your skin feels after cleansing and how it looks in daylight. Which changes matter most to you?','Rough patches|A feeling of dryness|Uneven texture',[1,3]],
['Facial volume','facial-volume','You may notice a change in the way light falls across your cheeks or in the shape of your profile.','Less fullness in the cheeks|Changes around the mouth|A different facial outline',[2,3]],
['Skin firmness','skin-firmness','A softer jawline and changes in the neck can raise different questions. Choose the areas you want to discuss.','Lower face|Jawline and chin|Neck',[4,5,3]],
['Body weight','body-weight','What would you like to understand about changes in your weight? A useful starting point is a timeline of your experience.','Recent weight changes|Previous approaches|Long-term goals',[6]]]
const questions=[
['How might my smile or brow movement change?','Which product would you use and why?'],
['What differences should I know about between these formulations?','How will we assess changes in texture over time?'],
['How would you assess facial balance from different angles?','What complications should I know about and how are they managed?'],
['What is the purpose of each product in my plan?','How soon would we review the outcome before considering another session?'],
['How does Endolift differ from an external device treatment?','What recovery should I plan for around the chin and neck?'],
['How do HIFU, Ultherapy and Density differ?','What would a combination add compared with one device alone?'],
['What alternatives to medication should I consider?','What monitoring and long-term support would I need?'],
['What are the risks and alternatives for my situation?','How will I be monitored during the infusion?']]
const bilingual=require('./bilingual.cjs')
const guide=require('./guide.cjs')(bilingual.dict)
const nav={index:'Home',concerns:'Concerns',treatments:'Treatments',faq:'FAQ',blogs:'Magazine'}
const link=(file,label)=>'<a class="cta" href="'+file+'">'+label+'</a>'
const plan=(t='')=>link('consultation.html'+(t?'?topic='+encodeURIComponent(t):''),'Plan a consultation')
const label=t=>'<div class="label">'+t+'</div>'
function page(file,title,body,active=file){
 if(active==='treatments'&&file!=='treatments')body+=explore.related(file)
 let links=Object.entries(nav).map(([k,v])=>'<a '+(k===active?'aria-current="page" ':'')+'href="'+k+'.html">'+v+'</a>').join('')
 for(const [key,list] of [['treatments',[[guide.title,'directory'],...groups.map((g,i)=>[g[0],slugs[i]])]],['concerns',concerns]]){
 const start=links.lastIndexOf('<a ',links.indexOf(key+'.html'))
 const end=links.indexOf('</a>',start)+4
 links=links.slice(0,start)+'<div class="drop">'+links.slice(start,end)+'<button aria-expanded="false" aria-label="Show '+key+'">⌄</button><div class="sub">'+list.map(([name,url])=>'<a href="'+url+'.html">'+name+'</a>').join('')+'</div></div>'+links.slice(end)
 }
 bilingual.write(file,`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="theme-color" content="#e3e1dd"><meta name="color-scheme" content="light"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="preload" href="assets/Montserrat.ttf" as="font" type="font/ttf" crossorigin><link rel="preload" href="assets/font0" as="font" crossorigin><title>${title} | The Valley Signature Clinic</title><link rel="stylesheet" href="style.css?v=${file==="index"?"trio1":file==="lifting-tightening"?"hifu2":"nav2"}"></head>
<body><header><a class="logo" href="index.html">THE VALLEY<small>SIGNATURE CLINIC</small></a>
<nav id="menu">${links}</nav>${plan()}<button id="toggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="menu">☰</button></header>
<main>${body}</main>
<script src="app.js?v=nav2"></script></body></html>`)
}
function opening(image,copy){
 const visual=typeof image==='number'||image==='concerns'
  ?`<img width="748" height="492" fetchpriority="high" src="assets/headers/${image}.webp" alt="">`
  :image
 return '<section class="opening"><div class="frontImage">'+visual+'</div><div class="frontCopy">'+copy+'</div></section>'
}
Object.assign(bilingual.dict,{
 'Skin, Face & Body Concerns':'肌肤、面部与身体困扰',
 'Choose what you’ve noticed, from fine lines to changes in body weight. Explore possible treatments and questions to ask your doctor.':'从细纹、肤质到体重变化，选择你在意的困扰，了解相关疗程和面诊时可以问的问题。',
 'Browse concerns':'浏览常见困扰'
})
const row=(slug,title,body,i)=>`<a class="row" href="${slug}.html"><b>0${i+1}</b><div>${title}<p>${body}</p></div></a>`
const photos=['profile','serum','story s7','vials','jaw','device','waist','iv']
const notes=['Forehead, frown lines and crow’s feet','Hydration, texture and skin quality','Restylane, Belotero and Juvéderm','Sculptra, Radiesse and PB Serum','Lower face, neck and under the chin','HIFU, Ultherapy and Density','A consultation about weight and health','Nutrient IV drip options and consultation']
const photo=name=>'<div aria-hidden="true" class="photo '+name+'"></div>'
const scenes={
 1:['Skin Boosters','Explore injectable options for skin hydration and texture.','M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0c0-5-5-9-7-13ZM8 15q0 3 3 4'],
 5:['Lifting & Tightening','Compare HIFU, Ultherapy and Density for the face and neck.','M12 13V3m-4 4 4-4 4 4M3 7v3m18-3v3M5 14q7 5 14 0M3 18q9 6 18 0'],
 2:['Dermal Fillers','Discuss changes in facial volume and definition with your doctor.','M9 2q8 0 8 6l3 5-3 1-1 5q-1 2-6 1l-1 2M4 7q0 8 9 9M6 4q1 7 7 8'],
 4:['Endolift','Explore treatment areas along the lower face, jawline and neck.','M2 5h9l5 4-5 4H2ZM16 9h6M17 5l3-3m-3 11 3 3M2 20q6-4 11 0t9 0']
}
function featured(ids){
 return '<div class="feature">'+ids.map((i,n)=>{
 const [title,copy,path]=scenes[i]
 return `<a class="tile" href="${slugs[i]}.html">
 <div class="photo scene scene${n}"></div>
 <div class="caption"><h3>${title}</h3><p>${copy}</p></div>
 <div class="cue"><svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>View this treatment</div>
 </a>`
 }).join('')+'</div>'
}
const treatments=ids=>ids.map((id,n)=>row(slugs[id],groups[id][0],notes[id],n)).join('')
const banner=(tag,heading,copy,picture,buttons)=>`<section class="intro">${photo(picture)}<div class="lead">${label(tag)}<h1>${heading}</h1><p>${copy}</p><div class="actions">${buttons}</div></div></section>`
const faq='<section class="two quick"><div>'+label('Before your visit')+'<h2>Frequently asked <i>questions</i></h2><a href="faq.html">View all questions</a></div><div>'+fs.readFileSync('faq.inc','utf8')+'</div></section>'
const processBlock=`<section class="careSteps" id="consultation-steps">
<h2>How Your Doctor Chooses a Treatment</h2>
<ol>
<li><h3>Understand Your Concerns</h3><p>Tell your doctor what you’ve noticed and what you’d like to change.</p></li>
<li><h3>Review Your Options</h3><p>Discuss how your health, goals and recovery time shape your options.</p></li>
<li><h3>Plan Your Follow-Up</h3><p>Agree on the next steps and when to review your progress.</p></li>
</ol></section>`
const band=(title,cta)=>'<section class="band"><h2>'+title+'</h2>'+cta+'</section>'
const cards=concerns.map(([title,slug])=>'<a href="'+slug+'.html">'+title+'</a>').join('')
Object.assign(bilingual.dict,{"The art of":"细微改变，","subtle refinement.":"自然如你"})
page('index','Home',fs.readFileSync('hero.inc','utf8').replace('</a></div>','</a>'+plan()+'</div>')+
 '<section class="showcase"><div class="heading"><div>'+label('The Valley Signature Clinic')+'<h2>Featured <i>treatments</i></h2></div>'+link('treatments.html','View all treatments')+'</div>'+featured([1,5,2,4])+'</section>'+
 '<section id="concerns">'+label('Your concerns')+'<h2>What would you like to <i>explore?</i></h2><div class="grid">'+cards+'</div></section>'+
 processBlock+faq+band('Start with a <i>conversation</i>',plan()))
const explore=require('./explore.cjs')(bilingual.dict)
Object.assign(bilingual.dict,{
 'Explore skin, face, body and hair treatments by category, or look up a product by name.':'按分类探索肌肤、面部、身体和毛发疗程，也可以按名称查找产品。',
 'Start with your face or skin, or explore changes in firmness, body contours and hair.':'从面部或肌肤开始，也可以了解抗衰老、身体轮廓和毛发问题。'
})
page('treatments','Treatments',opening(photo('story s8'),label('Treatment guide')+'<h1>Treatments for<br>skin, face <i>& body</i></h1><p>Explore skin, face, body and hair treatments by category, or look up a product by name.</p>'+link('treatments.html#services','Explore Treatments')+guide.directory)+
 explore.services+faq+band('Unsure where to start?',link('concerns.html','Browse by concern')+plan()))
Object.assign(bilingual.dict,{'Find a treatment or brand':'查找疗程或品牌'})
page('concerns','Skin, Face & Body Concerns',opening('concerns',label('Your concerns')+'<h1>Skin, Face & Body Concerns</h1><p>Start with your face or skin, or explore changes in firmness, body contours and hair.</p>'+link('concerns.html#topics','Browse concerns'))+
 explore.topics+'<section class="guide findCare"><h2>Find a treatment or brand</h2>'+guide.search+link('treatments.html','All treatments')+'</section>')
const points=items=>items.map((x,i)=>'<div class="point"><b>0'+(i+1)+'</b>'+x+'</div>').join('')
require('./concern-details.cjs').render({page,opening,photo,plan,dict:bilingual.dict,entries:explore.entries,sections:guide.sections})
const fillerBrands=[
 ['Restylane','Galderma','restylane','Restylane Injectable Gel','Restylane is a family of hyaluronic acid gels. The original gel is used for facial folds, including the lines that run from the nose to the corners of the mouth.','https://www.restylaneusa.com/docs/Restylane-IFU'],
 ['Belotero','Merz Aesthetics','belotero','Belotero Balance','Belotero includes hyaluronic acid fillers such as Balance. Your doctor can assess the depth of a wrinkle or fold and explain which formulation may suit it.','https://www.belotero.com/'],
 ['Juvéderm','Allergan Aesthetics','juvederm','Juvéderm Ultra 3','The Juvéderm range includes different hyaluronic acid gels for facial volume, lip definition and wrinkles. The choice depends on the area and your goals.','https://www.juvederm.co.uk/en/qa']
]
const brandCards=fillerBrands.map(([name,maker,id,pack,copy,url])=>`
<article class="brand" id="${id}">
 <div class="pack"><img src="assets/${id}.jpg" alt="${pack} packaging" width="700" height="700"></div>
 <b>${maker}</b><h3>${name}®</h3><p>${copy}</p>
 <a class="brandInfo" href="${url}" target="_blank" rel="noopener">Product information</a>
 <a href="consultation.html?topic=${encodeURIComponent(name)}">Enquire about ${name}</a>
</article>`).join('')
const optionsByType=[['Botox'],groups[1][1].split(' · '),fillerBrands.map(b=>b[0]),['Sculptra','Radiesse','PB Serum'],['Face','Neck','Under the chin'],['HIFU','Ultherapy','Density','Ultherapy + Density'],['Mounjaro'],['Nutrient IV drip options','Nutrient IV drip suitability','Infusion visit']]
const prompts=[
 ['Which Korean product is available, and how might my expressions change?'],
 ['What changes in hydration would be realistic for my skin?','What ingredients does this formulation contain?','How would we track changes in texture?','How would you decide on the interval between visits?','Which Rejuran formulation are we discussing?','Why consider this pairing over a single product?'],
 ['Which formulation would suit the area I want to discuss?','Which other filler brands and product lines are currently available?','How do the options differ in texture, expected duration and follow-up?'],
 ['How would we decide whether to plan another session?','What alternatives should I compare for my goals?','What is the exact formulation and its intended use?'],
 ['Which part of my lower face would you assess?','How would we evaluate changes along the neck?','What factors might affect my chin profile?'],
 ['Would you assess my face alone or my neck as well?','How do you choose the area to focus on?','How does this compare with ultrasound options?','What would each device contribute to the plan?'],
 ['What are the eligibility criteria, risks and alternatives to prescription medication?'],
 ['What is in each drip and why might it be considered?','What health conditions, allergies or medicines should I discuss first?','How long should I allow for the consultation and infusion?']]
const featuredProducts = [
 ['toxin.jpg','Botulinum toxin vial'],
 null,null,null,
 ['lasemar.webp','Endolift · LASEmaR 1500 laser system'],
 null,
 ['mounjaro.jpg','Mounjaro'],
 ['infusion.jpg','IV infusion equipment']
]
const collections = {
 1:['profhilo.jpg','exohl.png','nctf.jpg','hilowave.jpg','rejuran.jpg','juvelook.webp inno.jpg'],
 3:['sculptra.jpg','radiesse.png','pbserum.jpg'],
 5:['hifu-scene','ultherapy.png','density.png']
}
const visitText=['Forehead assessment for expression lines','Skin booster appointment','Facial proportions assessment','Cheek assessment for biostimulation','Lower face laser treatment','Ultrasound treatment along the jaw','Weight management consultation','IV infusion visit']
function productImages(files,title){
 if(files==='hifu-scene')return '<div class="productShots treatmentScene"><img width="900" height="600" loading="lazy" src="assets/hifu-visit.webp" alt="HIFU"></div>' 
 return '<div class="productShots">'+files.split(' ').map((src,j)=>'<img src="assets/products/'+src+'" alt="'+(title.split(' + ')[j]||title)+'">').join('')+'</div>'
}
function treatmentHead(i,title,desc){
 const item=featuredProducts[i]
 const visual=item?'<figure>'+productImages(...item)+'<figcaption>'+item[1]+'</figcaption></figure>':''
 return opening('<div class="visitPhoto visit'+i+'" role="img" aria-label="'+visitText[i]+'"></div>',label('<a href="treatments.html">All treatments</a>')+'<h1>'+title+'</h1><p>'+desc+'</p>'+plan(title))+(visual?'<section class="productFocus">'+visual+'</section>':'')
}
function treatmentOptions(i){
 if(i===2)return brandCards
 return optionsByType[i].map((name,j)=>{
 const file=collections[i]?.[j]
 return `<article class="${file?'productOption':''}">${file?productImages(file,name):''}<b>0${j+1}</b><h3>${name}</h3><p>${prompts[i][j]}</p><a href="consultation.html?topic=${encodeURIComponent(name)}">Enquire about ${name}</a></article>`
 }).join('')
}
const endoCare=require("./endolift.cjs")(bilingual.dict)
groups.forEach(([title,options,desc],i)=>{
 const opts=treatmentOptions(i)
 page(slugs[i],title,treatmentHead(i,title,desc)+(i===4?endoCare.html+guide.related(i):guide.related(i)+
 '<section class="showcase serviceOptions">'+label(i===4?'Treatment areas':'Consultation guide')+'<h2>Explore <i>'+(i===7?'nutrient IV drip therapies':title.toLowerCase())+'</i></h2><div class="options">'+opts+'</div>'+((i===2||collections[i])?'<p class="packNote">Product images and device models are for reference. Specific formulations and local packaging may vary. Please confirm availability with the clinic.</p>':'')+'</section>')+
 '<section class="process questionsOnly"><div>'+label('Before deciding')+'<h2>Questions for <i>your doctor</i></h2>'+points(questions[i])+'<p>Discuss potential risks, recovery and alternatives before choosing a treatment.</p>'+link('faq.html','Visit the FAQ')+'</div></section>'+
 (i===7?band('Plan your <i>visit</i>',plan(title)):band('Related <i>concerns</i>',concerns.filter(c=>c[4].includes(i)).map(c=>link(c[1]+'.html',c[0])).join(''))),'treatments')
})
page('faq','FAQ',opening(18,label('Before your visit')+'<h1>Frequently asked <i>questions</i></h1>'+plan())+'<section id="faq">'+fs.readFileSync('faq.inc','utf8')+
'<details><summary>What should I bring?</summary><p>Bring a list of current medicines, allergies and previous procedures, along with any questions you want to cover.</p></details><details><summary>How do I prepare an enquiry?</summary><p>Choose a topic in the consultation planner, edit the message and copy it into your preferred messaging app. The clinic will need to confirm a time separately.</p></details>'+plan()+'</section>')
page('consultation','Consultation',opening(photo('story s6'),label('Your first visit')+'<h1>Plan a <i>consultation</i></h1><p>Choose a topic and personalise your message. Copy it to send to the clinic separately.</p>')+'<section class="planner"><label for="topic">I’d like to discuss</label><select id="topic"><option>General consultation</option>'+[...new Set([...groups,...concerns].map(c=>c[0]).concat(optionsByType.flat(),endoCare.topics,explore.entries.map(e=>e[1])))].map(c=>'<option>'+c+'</option>').join('')+'</select><textarea rows="5" aria-label="Your enquiry"></textarea><button class="cta" id="copy">Copy enquiry</button><p>No message is sent or appointment booked on this page.</p></section>')

guide.render(page,opening)
require('./magazine.cjs')(page,bilingual.dict,opening)
bilingual.finish()
// Each scene in a shared photo sheet has its own selector.
const usedPhotos = new Map()
for (const file of fs.readdirSync('.').filter(name=>name.endsWith('.html')&&!name.startsWith('zh-'))) {
 const html=fs.readFileSync(file,'utf8')
 const keys=[...html.matchAll(/<img [^>]*src="([^"]+)"|class="photo ([^"]+)"|class="visitPhoto ([^"]+)"/g)].map(m=>m[1]||m[2]||m[3])
 for(const key of keys){
  // Endolift cards intentionally show the device from the product page.
  if(key==='assets/products/lasemar.webp' && ['treatments.html','filler-range.html','contour-guide.html'].includes(file))continue
  if(key==='assets/products/ultherapy.png' && file==='treatments.html')continue
  if(usedPhotos.has(key))throw new Error('Duplicate photo '+key+' in '+usedPhotos.get(key)+' and '+file)
  usedPhotos.set(key,file)
 }
}
console.log(usedPhotos.size+' distinct photos')
