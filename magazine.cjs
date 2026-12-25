module.exports=(page,dict,opening)=>{
const posts=[
['texture-notes','Skin','肌肤','How to describe changes in skin texture','肤质变了，怎样向医生描述？','A short diary can make a vague concern easier to explain.','用几条日常记录，把说不清的肤质变化讲明白。',[
['Start with one detail','从一个细节开始','“My skin feels different” is a fine starting point. Add a place and a time. For example, “My cheeks feel tight after I wash my face, but my forehead feels comfortable.”','从「最近肤质不一样」说起，再补上部位和时间。例如「洗脸后两颊发紧，额头却没有这种感觉」。'],
['Look in familiar light','在熟悉的光线下观察','If you choose to take photos, use the same window, angle and distance. Keep the originals without filters. A note about what you feel can add context that a photo misses.','如果想拍照记录，可以在同一扇窗边，用相近的角度和距离拍摄。保存未经滤镜处理的原图，再写下照片里看不出的触感。'],
['Bring a timeline','整理变化的时间线','Write down when you first noticed the change and any recent changes to your routine. Take the notes to your visit and ask which details matter for your assessment.','记下最初发现变化的时间和最近的护肤习惯变化。面诊时带上记录，询问医生哪些细节值得留意。']]],
['first-consultation','Consultation','面诊','What to bring to your first consultation','第一次医美面诊，准备什么？','Three notes to help you get more from the conversation.','准备三条笔记，让面诊更有方向。',[
['Name a priority','选一个最在意的问题','Choose the one thing you most want to discuss. It helps to mention what you like about your appearance, too. You might want to talk about forehead lines while keeping your usual expressions.','选出最想讨论的一件事，同时说明你想保留的特点。例如，你在意额头纹路，也希望保留自然表情。'],
['Keep your history handy','带上过往记录','Gather the names and dates of any previous treatments, a list of medicines and any known allergies. If a product name escapes you, an old appointment record may help.','整理做过的疗程、日期、目前用药及已知的过敏史。不记得产品名称时，可以找找之前的到访记录。'],
['Leave with answers','离开前确认疑问','Ask what alternatives there are, what risks to consider and what happens if you wait. Write down any remaining questions before making a decision.','询问还有哪些选择、需要考虑哪些风险，以及暂缓决定会有什么影响。把未解的问题记下来，再作决定。']]],
['event-planning','Planning','规划','A consultation before a special event','重要场合前，如何安排咨询？','Work backwards from the date with your doctor.','从活动日期倒推，和医生一起安排时间。',[
['Mark the whole week','标记活动前后的一周','The date on the invitation is only part of the picture. Add travel, rehearsals, photo sessions and any days when a return visit would be difficult.','除了邀请函上的日期，也记下出差、彩排、拍照和不方便复诊的日子。'],
['Ask about timing','问清时间安排','Ask your doctor to separate the length of an appointment from the time you might need to recover. Discuss what changes could still be visible on the day.','和医生分别确认到访需要多久，以及可能要预留多少恢复时间。了解活动当天还可能看得到哪些变化。'],
['Keep a second option','预留另一种安排','If the timing feels tight, ask about waiting until after the event. You can still use the consultation to learn about the options and plan a follow-up.','如果时间紧迫，可以询问是否适合等活动结束后再考虑。你依然可以先了解方案，并安排后续咨询。']]]
]
posts.unshift(['skin-booster-vs-filler','Injectables','注射疗程','Skin booster vs dermal filler in KL: what’s the difference?','吉隆坡医美咨询：水光针和玻尿酸填充有什么不同？','Skin boosters usually target skin quality, such as hydration. Fillers generally address volume or specific folds. Both may contain hyaluronic acid, so check the exact product and its purpose.','水光针一般着重肌肤水分和肤质，填充剂则多用于改善局部凹陷或皱褶。两者都可能含有玻尿酸，面诊时要问清产品名称和用途。',[
['What does “skin booster” mean?','水光针指的是哪一种产品？','It is a broad term covering different formulations. If your main concern is roughness after cleansing, describe that first. Ask whether an injectable is appropriate at all and what evidence supports the specific formulation.','水光针是多种配方的统称。如果你在意的是洗脸后皮肤粗糙，先描述这种感觉，再问医生是否有必要注射，以及所建议的配方有什么研究依据。'],
['When does volume matter?','什么时候要考虑面部饱满度？','A change in cheek contour raises a different question from surface dryness. Ask your doctor to distinguish a change in volume from a change in texture and explain what a filler could and could not change.','脸颊轮廓改变与皮肤表面干燥是两回事。先请医生评估是面部饱满度还是肤质发生变化，再问清填充能改善什么、有哪些限制。'],
['What about risks and downtime?','有哪些风险？恢复期要多久？','Injection sites can swell or bruise. With fillers, these effects may take days to weeks to settle. Rare vascular complications can cause tissue damage or vision loss. Ask for an emergency contact and seek immediate medical care for vision changes, unusual pain or whitening skin after filler injection.','注射部位可能肿胀或瘀青，填充后可能需要数天至数周才消退。罕见的血管并发症可能导致组织损伤或视力丧失。请事先索取紧急联络方式。填充后若出现视力变化、异常疼痛或皮肤发白，应立即就医。']]])
const faq=[
 [['Can both contain HA?','两者都含玻尿酸吗？','They can, but not every skin booster contains HA. Ask to see the product name and ingredients.','都有可能，但并非每款水光针都含玻尿酸。请确认产品名称和成分。'],['Do I need both?','两种都要做吗？','There is no automatic need to combine them. Ask what each would add and whether waiting is reasonable.','无需预设两种都要做。可以询问各自的作用，以及是否可以先观察。'],['Can I book before a wedding?','婚礼前能安排吗？','Discuss your date before deciding. Swelling and bruising vary and a specific recovery date cannot be guaranteed.','决定前告诉医生婚期。肿胀和瘀青因人而异，无法保证一定能在某天前恢复。']],
 [['Should I take photos?','需要拍照吗？','Optional photos in similar lighting can help illustrate what you noticed.','可以在相近光线下拍照，方便说明变化。'],['Which products should I list?','要记录哪些护肤品？','Include regular products and anything recently added or stopped.','记下日常用品，以及近期新增或停用的产品。'],['Do I need a product in mind?','要先选产品吗？','No. Start with what you feel or see.','不用。先说说你的感受和看到的变化。']],
 [['Can I discuss several areas?','可以一次咨询多个部位吗？','Yes. List them in order of importance.','可以。按重要程度列出即可。'],['What if I forget a brand?','忘了产品名称怎么办？','Bring the packaging or past appointment notes if available.','如有包装或过往记录，可以带上。'],['Do I have to decide that day?','当天必须决定吗？','You can ask for time to consider your options.','可以先了解选择，再考虑是否进行。']],
 [['When should I mention travel?','几时要告诉医生出行日期？','Mention it at your first discussion, including your return date.','第一次咨询时就说明出发和回程日期。'],['Can a recovery date be guaranteed?','能保证按时恢复吗？','No. Ask about the range of likely recovery times.','不能。请询问可能需要的恢复时间范围。'],['What if I cannot return for review?','无法复诊怎么办？','Discuss follow-up arrangements before committing to treatment.','决定前先和诊所讨论复诊安排。']]
]
const services=[['skin-boosters','dermal-fillers'],['skin-boosters','skin-texture'],['expression-lines','lifting-tightening'],['dermal-fillers','biostimulation']]
const names={'skin-boosters':'Skin boosters','dermal-fillers':'Dermal fillers','skin-texture':'Skin texture','expression-lines':'Expression lines','lifting-tightening':'Lifting & tightening',biostimulation:'Biostimulation'}
const refs=[
 ['American Academy of Dermatology','https://www.aad.org/public/cosmetic/safety/ask-questions'],
 ['Ministry of Health Malaysia','https://hq.moh.gov.my/medicalprac/estetik/'],
 ['Skin boosters: Definitions and varied classifications','https://pmc.ncbi.nlm.nih.gov/articles/PMC10938033/'],
 ['FDA · Dermal fillers','https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/dermal-fillers-soft-tissue-fillers']]
const local=[
 ['If you are comparing clinics in Mont Kiara and Sri Hartamas, ask each for the exact product and who will perform the procedure. Check the Malaysian Ministry of Health’s aesthetic practice register before booking.','在满家乐（Mont Kiara）和 Sri Hartamas 比较诊所时，请确认产品全名及操作医生，并在预约前查阅马来西亚卫生部的医美执业名册。'],
 ['If your day takes you from outdoor travel in KL to an air-conditioned office, note when the sensation changes. This gives your doctor context without assuming the cause.','在吉隆坡，从户外进入冷气办公室后，皮肤的感觉有没有变化？记下出现变化的时间，面诊时提供线索，不必自己先下结论。'],
 ['Before travelling from Bangsar or elsewhere in the Klang Valley, confirm the branch, consultation language and doctor’s name. Check the Ministry of Health register linked below.','从孟沙（Bangsar）或巴生谷其他地区出发前，先确认分店、面诊语言和医生姓名。可通过下方卫生部链接查询执业资料。'],
 ['If you are visiting Kuala Lumpur from overseas, share your flight dates and ask who to contact after returning home. Leave room for a review before departure.','如果你从海外来吉隆坡，记得说明航班日期，确认回国后可以联络谁，并在离境前预留复诊时间。']]
function tr(en,cn){dict[en]=cn;return en}
const issues=require('./issues.cjs')
const tips=[
 [['Ask for the exact product name.','先问清产品全名。'],['Describe the change in texture or shape.','说明你在意的是肤质还是轮廓。'],['Discuss risks and recovery before booking.','预约前了解风险和恢复期。']],
 [['Note where you notice the change.','记录出现变化的位置。'],['Compare photos in similar light.','在相近光线下对比照片。'],['List recent changes to your routine.','列出最近调整过的护肤步骤。']],
 [['Pick one priority for the visit.','选一个最想解决的问题。'],['Bring treatment dates and medication names.','带上疗程日期和药物名称。'],['Ask about alternatives and follow-up.','询问其他选择和复诊安排。']],
 [['Include travel and rehearsal dates.','把行程和彩排日期也记下来。'],['Allow time for a review.','预留复诊时间。'],['Consider waiting until after the event.','时间紧的话，可考虑活动后再做。']]
 ]
for(const item of issues){
 posts.push(item.post);faq.push(item.faq);local.push(item.local);services.push(item.services);tips.push(item.tips)
}
for(const slug of new Set(services.flat())){
 if(names[slug])continue
 const heading=pre=>require('fs').readFileSync(pre+slug+'.html','utf8').match(/<h1>(.*?)<\/h1>/s)[1].replace(/<[^>]+>/g,'')
 names[slug]=tr(heading(''),heading('zh-'))
}
const mag=tr('Magazine','悦谷杂志')
const crumbs=detail=>`<div class="crumb"><a href="index.html">${tr('Home','首页')}</a> / ${detail?'<a href="blogs.html">'+mag+'</a>':mag}</div>`
const date=i=>i<4?'2026-12-20':issues[i-4].date
const order=posts.map((_,i)=>i).sort((a,b)=>date(b).localeCompare(date(a)))
const cards=posts.map(([slug,cat,cn,title,ct,desc,cd,parts],i)=>{
 tr(cat,cn);tr(title,ct);tr(desc,cd)
 const minutes=Math.max(1,Math.ceil(JSON.stringify([desc,parts,faq[i],tips[i],local[i]]).match(/[a-z]+/ig).length/220))
 const meta=`<div class="byline"><time datetime="${date(i)}">${date(i)}</time> · <span>${tr(minutes+' min read','阅读约 '+minutes+' 分钟')}</span></div>`
 const image=cover=>{
 const src=i<4?(cover?'cover-':'article-')+i:'issues/'+(i-4+(cover?0:6))
 const size=i<4?(cover?[748,492]:[760,504]):[408,304]
 return `<img width="${size[0]}" height="${size[1]}" src="assets/${src}.webp" loading="${cover?'lazy':'eager'}" alt="${title}">`
 }
 const h=(a,b)=>'<h2>'+tr(a,b)+'</h2>'
  const table=i?'':'<table><thead><tr><th>'+tr('Main concern','主要困扰')+'</th><th>'+tr('Question to ask','面诊时可以问')+'</th></tr></thead><tbody><tr><td>'+tr('Texture or dryness','肤质或干燥')+'</td><td>'+tr('What is causing it, and could skincare alone help?','原因是什么？只调整护肤方式是否足够？')+'</td></tr><tr><td>'+tr('Loss of volume','面部凹陷')+'</td><td>'+tr('Would a filler address the contour I want to change?','填充适合改善我在意的轮廓吗？')+'</td></tr></tbody></table>'
 const links=services[i].map(s=>'<a href="'+s+'.html">'+names[s]+'</a>').join('')
 const reading=order.filter(j=>j!==i)
 const picks=([[1,6,2],[7,4,6],[0,3,8],[9,2,7],[6,7,1],[2,0,3],[4,1,7],[1,4,2],[2,1,3],[3,4,2]][i]||reading.slice(0,3))
 page(slug,title,`<section class="issue"><div class="issueHead">${crumbs(true)}<h1>${title}</h1>${meta}</div><figure>${image(false)}</figure><div class="tags"><b>${tr('Topics','关键词')}</b>${links}</div><p class="introText">${desc}</p></section><section class="reading numbered">${h('Key takeaways','重点速读')}<ul>${tips[i].map(([a,b])=>'<li>'+tr(a,b)+'</li>').join('')}</ul>
 ${parts.map(([a,b,c,d])=>h(a,b)+'<p>'+tr(c,d)+'</p>').join('')}${table}
 ${h('Planning a visit in Kuala Lumpur','在吉隆坡安排面诊')}<p>${tr(...local[i])}</p>
 ${h('Frequently asked questions','常见问题')}${faq[i].map(([a,b,c,d])=>'<details><summary>'+tr(a,b)+'</summary><p>'+tr(c,d)+'</p></details>').join('')}
 ${h('References','参考资料')}${(issues[i-4]?.refs||refs.slice(0,i?2:4)).map(([n,url])=>'<a class="line" href="'+url+'">'+n+'</a>').join('')}
 ${h('Related guides and treatments','相关指南与疗程')}${services[i].map(s=>'<a class="line" href="'+s+'.html">'+names[s]+'</a>').join('')}
 ${h('More from the magazine','延伸阅读')}${picks.map(j=>posts[j]).map(v=>'<a class="line" href="'+v[0]+'.html">'+tr(v[3],v[4])+'</a>').join('')}
 <a class="cta" href="consultation.html">Plan a consultation</a></section>`,'blogs')
 return `<a href="${slug}.html" class="storyLink" data-cat="${[1,1,0,0,1,2,1,1,2,2][i]??0}"><span>${image(true)}</span>${meta}<h3>${title}</h3><p>${desc}</p></a>`
})
const questions=[[2,0],[0,0],[3,0]].map(([i,j])=>{
 const [,,c,d]=faq[i][j]
 const [a,b]=({2:['Can I discuss more than one concern at my first visit?','初次面诊能谈几个不同的问题吗？'],0:['Can skin boosters and fillers both contain hyaluronic acid?','水光针和填充剂都可能含玻尿酸吗？'],3:['When should I mention an upcoming trip?','什么时候要告诉医生接下来的旅行计划？']})[i]
 return `<details><summary>${tr(a,b)}</summary><p>${tr(c,d)}</p></details>`
}).join('')
const picks=[0,6,9].map(i=>'<a href="'+posts[i][0]+'.html">'+posts[i][3]+'</a>').join('')
const filters=[tr('All articles','全部文章'),tr('Planning a visit','面诊准备'),tr('Skin & injectables','肌肤与注射'),tr('Body & hair','身体与毛发')].map((v,i)=>'<button data-filter="'+(i-1)+'" aria-pressed="'+(!i)+'">'+v+'</button>').join('')
page('blogs','Magazine',`<section class="journalLead">${crumbs(false)}<h1>Magazine</h1><p>${tr('What’s the difference between a dark mark and a scar? Can you plan laser hair removal around a beach holiday? Explore skin, face and body care through questions worth asking before a consultation in Kuala Lumpur.','痘印和痘疤有什么不同？去海岛旅行前适合做激光脱毛吗？从日常疑问开始，了解肌肤、面部和身体护理，为吉隆坡的面诊做好准备。')}</p></section>
<section class="journalList"><div class="journalStart"><div><h2>${tr('Three questions before your KL consultation','吉隆坡面诊前的三个问题')}</h2>${questions}</div><div><h2>${tr('Editor’s picks','编辑精选')}</h2>${picks}</div></div>
<h2>${tr('Latest articles','最新文章')}</h2><div class="filters">${filters}</div><div class="articleGrid">${order.map(i=>cards[i]).join('')}</div></section>`)
}
