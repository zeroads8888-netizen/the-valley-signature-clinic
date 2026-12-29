// Each recommendation pairs its own photograph with a destination in the service list.
const pairs={
 'expression-lines':[[32,4],[33,5]],
 'skin-boosters':[[45,4],[42,6]],
 'dermal-fillers':[[34,0],[35,6]],
 biostimulation:[[46,5],[56,4]],
 endolift:[[17,3],[22,8]],
 'lifting-tightening':[[16,2],[19,1]],
 'weight-management':[[31,8],[41,16]],
 'iv-drip-therapy':[[61,16],[60,14]],
 'toxin-guide':[[57,5],[52,15]],
 'filler-range':[[44,0],[62,13]],
 'skin-injections':[[37,17],[55,18]],
 'collagen-guide':[[43,15],[24,3]],
 'pigment-threads':[[26,2],[20,7]],
 'metabolic-guide':[[53,8],[59,11]],
 'infusion-guide':[[38,9],[39,16]],
 'laser-guide':[[21,12],[50,3]],
 'skin-procedures':[[49,1],[27,10]],
 'hair-scalp':[[48,12],[54,17]],
 'exion-guide':[[29,2],[18,10]],
 'contour-guide':[[23,13],[30,14]],
 'hair-removal':[[51,2],[63,10]],
 'facial-care':[[47,7],[28,16]],
 'screening-care':[[40,11],[58,0]],
 'skincare-guide':[[36,18],[25,5]],
 'mizulab-guide':[['e26',5],['e33',10]]
}
const paths=[
'M5 19L18 6M14 4l6 6M10 8l6 6M3 21l2-2M17 3l4 4',
'M5 4h14v8H5zM7 12v4m3-4v4m4-4v4m3-4v4M3 21q9-4 18 0',
'M3 8h8l4 4-4 4H3zM18 12h4M16 8l3-3m-3 11 3 3',
'M12 14V3m-5 5 5-5 5 5M4 11q1 9 8 10 7-1 8-10',
'M12 2Q5 11 5 14a7 7 0 0 0 14 0Q19 11 12 2Z',
'M3 12h5l3-8 3 16 3-8h4']
const icon=[0,1,2,3,4,4,0,4,3,1,4,4,2,2,5,0,5,4,4]
module.exports=(services,tr)=>{
 const card=(i,rec)=>{
 const [,g,en,cn,eg,zh,slug,desc,cnDesc]=services[i]
 const [id,,href,title,ct]=rec||[i]
 const src=slug==='endolift'?'products/lasemar':typeof id==='string'?'explore/'+id.slice(1):'studio/'+id
 const name=tr(title||en,ct||cn)
 const cover=!rec&&({
  'lifting-tightening':['products/ultherapy.png','Ultherapy'],
  'dermal-fillers':['products/filler-trio.webp','Restylane · Belotero · Juvéderm']
 })[slug]
 const backdrop=!rec&&slug==='lifting-tightening'?' style="background:radial-gradient(ellipse 25% 5% at 48% 91%,#482d2055,transparent),url(assets/studio/lift-room.webp) center/cover no-repeat"':''
 const [file,alt]=cover||[src+'.webp',slug==='endolift'?'Endolift · LASEmaR 1500':name]
 return `<a class="studioCard" ${rec?'':'data-service="'+g+'"'} href="${href||slug+'.html'}"><img${backdrop} width="308" height="308" loading="lazy" src="assets/${file}" alt="${alt}"><div>${rec?'':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[icon[i]]+'"/></svg>'}<h3>${name}</h3><p>${tr(desc,cnDesc)}</p>${rec?'':'<div class="examples"><small>'+tr('Example treatments','项目举例')+'</small>'+tr(eg,zh)+'</div>'}<span>${tr('View treatment','查看疗程')}</span></div></a>`
 }
 return {cards:services.slice(0,16).map((_,i)=>card(i)).join(''),related:file=>{
 const set=pairs[file]
 if(!set)return ''
 return `<section class="studioMore"><h2>${tr('Explore Other Treatments','探索其他疗程')}</h2><div>${set.map(r=>card(r[1],r)).join('')}</div><a class="cta" href="treatments.html#services">${tr('All treatments','全部疗程')}</a></section>`
 }}
}
