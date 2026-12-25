const sources=require('./concern-sources.json')
module.exports=require('fs').readFileSync('issues.txt','utf8').trim().split(/\n\n+/).map((block,i)=>{
 const [[slug,key,concern,service],cat,title,summary,h1,p1,h2,p2,local,...tail]=block.split('\n').map(x=>x.split('|'))
 if(tail.length!==6||tail.slice(3).some(x=>x.length!==4))throw Error(slug)
 const refs=[key,...({chin:['neck'],scar:['acne'],hair:['shed']}[key]||[]),'safety'].map(k=>[new URL(sources[k]).hostname.replace('www.',''),sources[k]])
 return {slug,date:'2026-12-25',post:[slug,...cat,...title,...summary,[[...h1,...p1],[...h2,...p2]]],local,refs,tips:tail.slice(0,3),faq:tail.slice(3),services:[concern,service]}
})
