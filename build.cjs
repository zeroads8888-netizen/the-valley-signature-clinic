const groups=[
['Expression lines','Botox · Korean options','Forehead lines, frown lines and crow’s feet. Ask how treatment might affect your natural expressions.'],
['Skin boosters','Profhilo · EXO HL · NCTF 135 HA · Hilowave · Rejuran Healer · Juvelook + Inno HA','Discuss your skin texture, hydration and what you hope to change.'],
['Dermal fillers','Restylane','Bring up areas where you notice a change in volume or definition.'],
['Biostimulation','Sculptra · Radiesse · PB Serum','Ask how these options differ in purpose, timing and aftercare.'],
['Endolift','Face · Neck · Under the chin','Discuss the areas you want assessed and how much recovery time to plan for.'],
['Lifting & tightening','HIFU for face or face and neck · Ultherapy · Density · Ultherapy + Density','Compare individual and combined device treatments with your doctor.'],
['Weight management','Mounjaro','A consultation to discuss your health history, goals and whether prescription treatment is appropriate.']]
const fs=require('fs')
const slugs=['expression-lines','skin-boosters','dermal-fillers','biostimulation','endolift','lifting-tightening','weight-management']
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
['What alternatives to medication should I consider?','What monitoring and long-term support would I need?']]
const nav={index:'Home',concerns:'Concerns',treatments:'Treatments',faq:'FAQ'}
const link=(file,label)=>'<a class="cta" href="'+file+'">'+label+' <span>↗</span></a>'
const plan=(t='')=>link('consultation.html'+(t?'?topic='+encodeURIComponent(t):''),'Plan a consultation')
const label=t=>'<div class="label">'+t+'</div>'
function page(file,title,body,active=file){
 const links=Object.entries(nav).map(([k,v])=>'<a '+(k===active?'aria-current="page" ':'')+'href="'+k+'.html">'+v+'</a>').join('')
 fs.writeFileSync(file+'.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | The Valley Signature Clinic</title><link rel="stylesheet" href="style.css"></head>
<body><header><a class="logo" href="index.html">THE VALLEY<small>SIGNATURE CLINIC</small></a>
<nav id="menu">${links}</nav>${plan()}<button id="toggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="menu">☰</button></header>
<main>${body}</main><footer>© The Valley Signature Clinic <a href="consultation.html">Consultation ↗</a></footer>
<script src="app.js"></script></body></html>`)
}
const split=(text,img)=>'<section class="split"><div>'+text+'</div><img alt="" src="assets/'+img+'.png"></section>'
const row=(slug,title,body,i)=>`<a class="row" href="${slug}.html"><b>0${i+1}</b><div>${title}<p>${body}</p></div><span>↗</span></a>`
const treatments=ids=>ids.map(i=>row(slugs[i],groups[i][0],groups[i][1],i)).join('')
const band=(title,cta)=>'<section class="band"><h2>'+title+'</h2>'+cta+'</section>'
const cards=concerns.map(([title,slug])=>'<a href="'+slug+'.html">'+title+' <span>↗</span></a>').join('')
page('index','Home',fs.readFileSync('hero.inc','utf8')+
'<section id="concerns">'+label('Your concerns')+'<h2>What would you like to <i>explore?</i></h2><div class="grid">'+cards+'</div></section>'+
split(label('Treatment guide')+'<h2>Explore our <i>treatments</i></h2><p>From skin boosters to device treatments, browse seven categories and bring your questions to a consultation.</p>'+link('treatments.html','All treatments'),'device')+
band('Your first <i>visit</i>',link('faq.html','Read the FAQ')))
page('concerns','Concerns',split(label('Your concerns')+'<h1>Where to <i>begin</i></h1>'+concerns.map(([t,s,,areas],i)=>row(s,t,areas.replaceAll('|',' · '),i)).join(''),'profile')+band('Know the treatment name?',link('treatments.html','All treatments')))
page('treatments','Treatments','<section class="catalog"><aside>'+label('Treatment guide')+'<h1>Our <i>treatments</i></h1><img alt="" src="assets/serum.png"></aside><div>'+treatments(slugs.map((_,i)=>i))+'</div></section>'+band('Unsure where to start?',link('concerns.html','Browse concerns')))
const points=items=>items.map((x,i)=>'<div class="point"><b>0'+(i+1)+'</b>'+x+'</div>').join('')
concerns.forEach(([title,slug,desc,areas,ids],i)=>{
 page(slug,title,split('<a class="label" href="concerns.html">← All concerns</a><h1>'+title+'</h1><p>'+desc+'</p>'+points(areas.split('|')),['profile','serum','portrait','profile','serum'][i])+
 '<section class="paper">'+label('Consultation guide')+'<h2>Options to <i>discuss</i></h2>'+treatments(ids)+'</section>'+band('Bring your questions',plan(title)),'concerns')
})
groups.forEach(([title,options,desc],i)=>{
 page(slugs[i],title,split('<a class="label" href="treatments.html">← All treatments</a><h1>'+title+'</h1><p>'+desc+'</p>'+plan(title),images[i])+
 '<section class="paper two"><div>'+label(i===4?'Treatment areas':'Options to discuss')+'<h2>'+options.split(' · ').join('<br>')+'</h2></div><div>'+label('Questions for your doctor')+points(questions[i])+'<p>Discuss risks, recovery time and alternatives before choosing a treatment.</p><a href="faq.html">Read the FAQ ↗</a></div></section>'+
 band('Related <i>concerns</i>',concerns.filter(c=>c[4].includes(i)).map(c=>link(c[1]+'.html',c[0])).join('')),'treatments')
})
page('faq','FAQ','<section id="faq">'+label('Before your visit')+'<h1>Frequently asked <i>questions</i></h1>'+fs.readFileSync('faq.inc','utf8')+
'<details><summary>What should I bring?</summary><p>Bring a list of current medicines, allergies and previous procedures, along with any questions you want to cover.</p></details><details><summary>How do I prepare an enquiry?</summary><p>Choose a topic in the consultation planner, edit the message and copy it into your preferred messaging app. The clinic will need to confirm a time separately.</p></details>'+plan()+'</section>')
page('consultation','Consultation',split(label('Your first visit')+'<h1>Plan a <i>consultation</i></h1><p>Choose a topic and personalise your message. Copy it to send to the clinic separately.</p><label for="topic">I’d like to discuss</label><select id="topic"><option>General consultation</option>'+[...groups,...concerns].map(c=>'<option>'+c[0]+'</option>').join('')+'</select><textarea rows="5" aria-label="Your enquiry"></textarea><button class="cta" id="copy">Copy enquiry</button><p>No message is sent or appointment booked on this page.</p>','portrait'))
