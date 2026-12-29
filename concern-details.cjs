const sources=require('./concern-sources.json')
const records=require('fs').readFileSync('concern-copy.txt','utf8').trim().split(/\n\n+/).map(block=>{
 const [[slug,refs,options,reading],...copy]=block.split('\n').map(line=>line.split('|'))
 if(copy.length!==4||copy.some(x=>!x[1]))throw Error(slug)
 return {slug,refs:refs.split(','),options:options.split(','),reading:[...reading],copy}
})
const ids={expression:1,skin:10,lift:54,volume:5,collagen:11,chin:79,jaw:2,pigment:36,pico:49,acne:62,peel:59,scar:60,rf:76,facial:94,moisture:111,hydra:88,cleanse:109,calm:89,neck:3,weight:35,body:84,endobody:80,hair:85,facehair:124,fue:67,brow:68,prp:70}
const images={0:'story s0',1:'story s3',2:'story s2',8:'story s1',15:'walking'}
function render({page,opening,photo,plan,dict,entries,sections}){
 const t=(a,b)=>{dict[a]=b;return a}
 const items=new Map(sections.flatMap(s=>s.items.map(x=>[+x.id,{...x,path:s.slug+'.html#item-'+x.id}])))
 let n=0
 if(entries.length!==records.length)throw Error('Unmapped concern')
 records.forEach(({slug,copy,options,refs},i)=>{
 const [,name,cn,,,dest]=entries[i]
 if(dest!==slug)throw Error(dest)
 const [intro,observe,q,a]=copy.map(x=>t(...x))
 const cover=images[i]?photo(images[i]):`<img width="748" height="492" fetchpriority="high" src="assets/concerns/lead-${n++}.webp" alt="${name}">`
 const rows=options.map(key=>{
 const x=items.get(ids[key])
 return `<tr><th scope="row"><a href="${x.path}">${t(x.name,x.zh)}</a></th><td>${t(x.en,x.cn)}</td></tr>`
 }).join('')
 const faq=(q,a)=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>'
 const prep=i>=20?['Should I bring older photos?','需要带旧照片吗？','Bring dated photos showing the same area and a list of recent illnesses, medicines and hair products.','可带上标有日期、同一部位的照片，并列出近期疾病、药物和毛发护理产品。']:i>=15?['What should I tell the doctor before a body treatment?','身体疗程前要告诉医生什么？','Describe changes in weight, previous surgery, skin sensitivity and any implanted devices.','说明体重变化、手术史、皮肤敏感情况及体内植入的医疗器材。']:['What helps the doctor compare changes?','怎样方便医生比较变化？','Bring unfiltered photos taken in similar light, your skincare list and dates of past procedures.','带上光线相近的原图、护肤品清单及以往疗程日期。']
 const labels={age:'Skin ageing|皮肤老化',wrinkles:'Wrinkles|皱纹',chin:'Double chin|双下巴',jaw:'Bruxism|磨牙症',pigment:'Pigmentation|色素问题',acne:'Acne|痤疮',scars:'Scar treatment|疤痕治疗',pores:'Enlarged pores|毛孔粗大',dry:'Dry skin|皮肤干燥',red:'Rosacea|玫瑰痤疮',eye:'Dark circles|黑眼圈',weight:'Unintentional weight loss|非自愿体重下降',body:'Body contouring|身体塑形',laser:'Laser hair removal|激光脱毛',hair:'Hair loss|脱发',shed:'Telogen effluvium|休止期脱发',brows:'Brow and lash loss|眉睫脱落',fill:'Dermal fillers|皮肤填充剂',transplant:'Hair transplant|植发',legs:'Deep vein thrombosis|深静脉血栓',scar:'Acne scars|痘疤',toxin:'Botulinum toxin|肉毒素',neck:'Lumps|肿块',safety:'Consultation questions|面诊问题'}
 const refsHTML=[...refs,'safety'].map(key=>{
 const u=new URL(sources[key])
 return '<a class="line" href="'+u+'">'+t(...labels[key].split('|').map(x=>u.hostname.replace('www.','')+' · '+x))+'</a>'
 }).join('')
 page(slug,t(name+' in KL – Causes and Treatment Options',cn+'｜原因与吉隆坡疗程选择'),opening(cover,'<a class="label" href="concerns.html">All concerns</a><h1>'+name+'</h1><p>'+intro+'</p>'+plan(name))+
 `<section class="decision"><div><img src="assets/concerns/detail-${i}.webp" width="346" height="346" loading="lazy" alt="${t(name+' consultation guide',cn+'面诊指南')}"></div><article>
 <h2>${t('What to look for','先观察哪些变化？')}</h2><p>${observe}</p>
 <h2>${t('Related treatments','相关疗程')}</h2><p>${options.length===1?t('Select the treatment to see the details and discuss suitability with your doctor.','点击疗程名称查看详情，并咨询医生是否适合你。'):t('Select a treatment to see the details. Your doctor can explain whether either option fits your situation.','点选疗程名称查看详情。面诊时可请医生说明这些选项是否适合你。')}</p>
 <table><thead><tr><th>${t('Treatment','疗程')}</th><th>${t('What to discuss','面诊重点')}</th></tr></thead><tbody>${rows}</tbody></table>
 <h2>${t('Common questions','常见问题')}</h2>${faq(q,a)}${faq(t(...prep.slice(0,2)),t(...prep.slice(2)))}
 ${faq(t('How much recovery time should I allow?','需要预留多久恢复？'),t('Timing depends on the procedure and your health. Before booking in KL, ask about swelling, work, outdoor activities and follow-up, especially if you plan to travel.','恢复时间视疗程和健康情况而定。在吉隆坡预约前，先问清肿胀期、何时能上班和户外活动，以及复诊安排，尤其是准备出远门时。'))}
 <h2>${t('References','参考资料')}</h2>${refsHTML}</article></section><section class="band">${plan(name)}</section>`,'concerns')
 })
}
module.exports={records,render}
