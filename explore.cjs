// English and Chinese share asset IDs and destinations.
module.exports = dict => {
 const tr=(a,b)=>{dict[a]??=b;return a}
 const img=(id,size=398)=>`<img src="assets/explore/${id}.webp" alt="" width="${size}" height="${size}" loading="lazy">`
 const topics=[
  ['face','Face','面部',[
   [11,'Fine Lines & Wrinkles','细纹与皱纹','Lines around the eyes when you smile or squint.','微笑或眯眼时，眼角出现细纹。','fine-lines'],
   [13,'Loss of Firmness','面部松弛','The cheeks or jawline look less defined than before.','脸颊松弛，下颌线不如以前清晰。','skin-firmness'],
   [9,'Volume & Contour','面部凹陷与轮廓','Your cheeks look flatter or more hollow in profile.','从侧面看，脸颊不够饱满或出现凹陷。','facial-volume'],
   [6,'Double Chin','双下巴','Fullness under the chin changes the outline of your jaw.','下巴下方较饱满，影响侧脸轮廓。','contour-guide#item-79'],
   [10,'Jawline & Masseter','下颌线与咬肌','You notice a wider lower face or tend to clench your jaw.','下半脸较宽，或平时习惯咬紧牙关。','toxin-guide#item-2']
  ]],
  ['skin','Skin','肌肤',[
   [3,'Pigmentation & Dark Spots','色斑与肤色不均','Darker patches or small spots stand out in daylight.','日光下，脸上的斑点或深色块更明显。','pigment-threads#item-36'],
   [0,'Acne & Breakouts','痘痘与反复冒痘','Red bumps keep appearing in the same areas.','同一个部位反复出现红肿痘痘。','skin-procedures#item-62'],
   [1,'Acne Scars','痘疤与凹洞','Small indentations remain after a breakout settles.','痘痘消退后，皮肤表面仍有小凹洞。','skin-procedures#item-60'],
   [2,'Pores & Uneven Texture','毛孔粗大与肤质粗糙','Pores are more visible around the nose or cheeks.','鼻翼或脸颊的毛孔比较明显。','skin-texture'],
   [4,'Dryness & Tightness','干燥与紧绷','Skin feels tight after cleansing or in air conditioning.','洗脸后或待在冷气房时，皮肤感觉紧绷。','skin-texture'],
   [5,'Redness & Sensitivity','泛红与敏感','Your cheeks flush easily or skincare products sting.','双颊容易泛红，使用护肤品时有刺痛感。','facial-care#item-89']
  ]],
  ['age','Anti-Ageing','抗衰老',[
   [12,'Forehead Lines','抬头纹','Horizontal lines appear when you raise your brows.','抬眉时额头出现横纹。','expression-lines'],
   [8,'Smile Lines','法令纹','The folds beside your mouth look deeper.','鼻翼到嘴角两侧的折痕变深。','facial-volume'],
   [14,'Neck Lines','颈纹','Fine creases form across the neck.','颈部出现横向细纹。','toxin-guide#item-3'],
   [7,'Under-Eye Shadows','眼下阴影','You notice a shadow or hollow below your eyes.','眼下看起来有阴影或凹陷。','facial-volume']
  ]],
  ['body','Body','身体',[
   [16,'Weight Changes','体重变化','Discuss your weight history and long-term goals.','了解过去的体重变化与长期目标。','body-weight'],
   [15,'Abdomen & Waist','腰腹轮廓','You notice a change in the fit of your waistbands.','裤头松紧有变化，想进一步了解腰腹轮廓。','contour-guide'],
   [17,'Upper Arms','上臂线条','You want to discuss fullness or loose skin on the arms.','想了解上臂的局部脂肪或松弛问题。','exion-guide#item-84'],
   [18,'Thighs & Calves','大小腿线条','Compare areas of concern on the upper and lower legs.','了解大腿和小腿不同部位的轮廓问题。','exion-guide#item-84'],
   [19,'Unwanted Hair','多余体毛','Explore hair removal by body area.','根据不同身体部位了解脱毛项目。','hair-removal']
  ]],
  ['hair','Hair','毛发',[
   [20,'Receding Hairline','发际线后移','Your hairline has changed around the temples.','额角两侧的发际线逐渐后移。','hair-scalp'],
   [21,'Thinning Hair','头发稀疏','The parting appears wider or more scalp is visible.','发缝变宽，头皮比以前明显。','hair-scalp'],
   [23,'Hair Shedding','掉发','You notice more loose strands on your brush.','梳头时发现掉落的头发比以前多。','hair-scalp'],
   [22,'Sparse Brows','眉毛稀疏','You want to discuss gaps in the brow line.','想了解眉形中稀疏或缺毛的部位。','hair-scalp#item-68']
  ]]
 ]
 const url=s=>s.replace(/^([^#]+)/,'$1.html')
 const list=items=>items.map(([id,a,b,c,d,s])=>`<a class="topicRow" href="${url(s)}"><div><h3>${tr(a,b)}</h3><p>${tr(c,d)}</p></div>${img(id)}</a>`).join('')
 const major=topics.slice(0,2).map(([key,a,b,items],i)=>`<section class="topicSection" id="${i?'skin':'topics'}"><div class="topicIntro"><div class="label">${tr(a+' concerns',b+'困扰')}</div><h2>${tr(a,b)}</h2><div class="portraitCut">${img(key,828)}</div></div><div class="topicList">${list(items)}</div></section>`).join('')
 const extra=topics.slice(2)
 const secondary=`<section class="otherTopics"><h2>${tr('More Concerns','更多困扰')}</h2><div class="topicBar">${extra.map(([id,a,b])=>`<button type="button" aria-expanded="false" aria-controls="${id}"><strong>${tr(a,b)}</strong><span>${tr('Show more','查看更多')}</span><span>${tr('Show less','收起')}</span></button>`).join('')}</div>${extra.map(([id,,,items])=>`<div class="topicPanel" id="${id}">${list(items)}</div>`).join('')}</section>`
 const categories=[['All','全部'],['Injectables','注射'],['Devices','仪器'],['Skin','肌肤'],['Body','身体'],['Hair','毛发'],['Wellness','健康']]
 const services=[
 [24,1,'Anti-Wrinkle Injections','除皱注射','Botox · Allergan','Botox · Allergan','expression-lines'],
 [25,1,'Dermal Fillers','面部填充','Restylane · Belotero · Juvéderm','Restylane · Belotero · Juvéderm','dermal-fillers'],
 [26,1,'Skin Boosters','水光疗程','Profhilo · Rejuran · NCTF','Profhilo · Rejuran · NCTF','skin-boosters'],
 [27,1,'Collagen Stimulators','胶原刺激疗程','Sculptra · Radiesse · Linerase','Sculptra · Radiesse · Linerase','biostimulation'],
 [28,2,'Lifting & Tightening','提拉紧致','HIFU · Ultherapy · Density','HIFU · Ultherapy · Density','lifting-tightening'],
 [29,2,'Laser & Light','激光与光疗','Pico · Carbon · CO₂','皮秒 · 碳粉 · 二氧化碳','laser-guide'],
 [30,3,'Acne & Scar Care','痘痘与疤痕护理','Peels · Scar subcision','换肤 · 皮下剥离','skin-procedures'],
 [31,4,'Body Contouring','身体塑形','Clatuu · Endolift Body','Clatuu · Endolift 身体','contour-guide'],
 [32,5,'Hair Restoration','植发与头皮护理','FUE · PRP · PRF','FUE · PRP · PRF','hair-scalp'],
 [33,3,'Medical Facials','医学面部护理','Hydrafacial · BMEDI','Hydrafacial · BMEDI','facial-care'],
 [34,6,'IV Drip & Wellness','营养点滴与健康','Nutrient infusion guide','营养点滴指南','iv-drip-therapy'],
 [35,5,'Hair Removal','脱毛','Face · Underarms · Legs','脸部 · 腋下 · 腿部','hair-removal']
 ]
 const filters=categories.map(([a,b],i)=>`<button type="button" data-group="${i}" aria-pressed="${!i}">${tr(a,b)}</button>`).join('')
 const cards=services.map(([id,g,a,b,c,d,s])=>`<a class="serviceCard" data-service="${g}" href="${url(s)}">${img(id)}<h3>${tr(a,b)}</h3><p>${tr(c,d)}</p></a>`).join('')
 const links=[['endolift','Endolift','Endolift',2],['weight-management','Weight Management','体重管理',4],['exion-guide','BTL EXION','BTL EXION',2],['pigment-threads','Pigmentation & Threads','色素与埋线',3],['screening-care','Health Screening','健康筛查',6]]
 const servicesHTML=`<section id="services"><h2>${tr('Explore Treatments','探索疗程')}</h2><div class="serviceTabs" role="group" aria-label="${tr('Filter treatments','筛选疗程')}">${filters}</div><div class="serviceCards">${cards}</div><div class="serviceLinks">${links.map(([s,a,b,g])=>`<a class="line" data-service="${g}" href="${url(s)}">${tr(a,b)}</a>`).join('')}</div><div class="retail" data-service="3"><img width="1536" height="1024" loading="lazy" src="assets/serum.webp" alt=""><div><h2>${tr('Skincare & Products','居家护肤与产品')}</h2><a class="line" href="skincare-guide.html">${tr('Cleansers, masks and moisturisers','洁面、面膜与保湿产品')}</a><a class="line" href="mizulab-guide.html">${tr('Mizulab Serums','Mizulab 精华')}</a></div></div></section>`
 return {topics:major+secondary,services:servicesHTML}
}
