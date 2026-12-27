// Original packaging illustrations. Run from repository root with sharp available.
const sharp = require('sharp')
const items = [
 ['Ω3','FISH OIL','#1645d9','#c4daff','60 SOFTGELS'],
 ['C','VITAMIN C','#ffad19','#ffedbb','90 TABLETS'],
 ['Mg','MAGNESIUM','#6882f2','#e2dafa','60 TABLETS'],
 ['D3','VITAMIN D3','#17a483','#c3f0db','90 SOFTGELS'],
 ['Ca','CALCIUM','#f57053','#ffd2be','60 TABLETS'],
 ['Zn','ZINC','#376381','#c3e9f5','60 TABLETS'],
 ['B','B COMPLEX','#e45388','#ffd9e4','90 TABLETS'],
 ['Fe','IRON','#a33537','#ffdbcf','60 TABLETS'],
 ['+','ESSENTIALS','#1c2671','#d3dbef','SAMPLE'],
 ['Q10','COENZYME','#bc2a32','#ffe3d9','60 SOFTGELS'],
 ['Lu','LUTEIN','#f4851c','#ffe5b4','60 SOFTGELS'],
 ['Cr','CREATINE','#253b63','#dcedff','30 PORTIONS'],
 ['Bio','PROBIOTIC','#038b9a','#ceeff1','30 CAPSULES'],
 ['E','VITAMIN E','#80651a','#f9edc7','60 SOFTGELS'],
 ['K2','VITAMIN K2','#4d8165','#deefde','90 SOFTGELS'],
 ['Co','COLLAGEN','#c45981','#ffe4ee','20 PORTIONS'],
 ['Q','CURCUMIN','#bb5e17','#ffe7c9','60 CAPSULES']
]
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const grad=(name,stops,attrs='')=>`<linearGradient id="${name}" ${attrs}>${stops.map(([p,c,o=1])=>`<stop offset="${p}%" stop-color="#${c}" stop-opacity="${o}"/>`).join('')}</linearGradient>`
const defs = `<defs>
${grad('white',[[0,'b4bac9'],[7,'e6eaf4'],[26,'ffffff'],[49,'fcfcff'],[77,'e3e6ef'],[94,'bdc3d2'],[100,'e2e5ed']])}
${grad('gloss',[[0,'041240',.24],[12,'ffffff',.04],[26,'ffffff',.23],[40,'ffffff',.02],[70,'08113c',.04],[95,'030c2c',.37],[100,'ffffff',.15]])}
${grad('ring',[[0,'ffffff'],[45,'ced0db'],[74,'888e9d'],[100,'525461']],'x2="0" y2="1"')}
${grad('gold',[[0,'bc5300'],[10,'fc9901'],[29,'ffde28'],[56,'ffaf00'],[81,'ef7000'],[96,'ffbe07'],[100,'ffdc68']],'x2=".12" y2="1"')}
<filter id="soft" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="13"/></filter>
<filter id="blur"><feGaussianBlur stdDeviation="2"/></filter>
<g id="pill"><rect x="-54" y="-23" width="108" height="46" rx="23" fill="url(#gold)" stroke="#f49a00" stroke-width="1"/>
<path d="M-47 5Q-54 -13 -29 -18L35 -18Q15 -12 -24 -13Q-40 -12 -47 5" fill="white" opacity=".87"/>
<path d="M-31 17Q36 27 48 4Q45 25 -31 17" fill="#fffada" filter="url(#blur)"/><ellipse cx="34" cy="-12" rx="9" ry="3" fill="#ffffda"/></g>
</defs>`
const flower=repeat(12,i=>`<rect x="-3" y="-19" width="6" height="15" rx="2" transform="rotate(${i*30})"/>`)
function bottle(i){
 const [symbol,name,c,light,size]=items[i],ink=i===1?'#301f0a':'#ffffff'
 return `<g transform="translate(-160 -252)" font-family="Arial, sans-serif" text-anchor="middle" font-weight="bold">
 <path d="M43 63H277V96Q320 108 320 141V464Q320 503 285 506Q160 516 35 506Q0 503 0 464V141Q0 108 43 96Z" fill="url(#white)"/>
 <path d="M45 75H275V98Q160 115 45 98Z" fill="url(#ring)" opacity=".54"/>
 <path d="M43 96Q160 114 277 96" fill="none" stroke="#808492" stroke-width="4" filter="url(#blur)"/>
 <path d="M8 125Q26 94 118 112Q35 109 8 125" fill="#fff"/>
 <rect x="23" y="8" rx="12" width="274" height="79" fill="url(#white)"/>
 <ellipse cx="160" cy="10" rx="134" ry="9" fill="#fff"/>
 ${repeat(85,j=>{const x=160+135*Math.sin((j-42)*.036);return `<path d="M${x} 17v58" stroke="#767c89" stroke-opacity=".22" stroke-width="1.3"/><path d="M${x+1.2} 17v58" stroke="white" stroke-opacity=".65"/>`})}
 <path d="M25 81Q160 92 295 81V88Q160 98 25 88Z" fill="url(#ring)"/>
 <path d="M0 142Q160 155 320 142V463Q160 485 0 463Z" fill="${c}"/>
 <g fill="${ink}">
 <g transform="translate(96 192) scale(.82)">${flower}</g>
 <text x="181" y="202" font-size="32" letter-spacing="-1.6">Shiyang</text>
 <text x="160" y="350" font-size="${symbol.length===1?172:symbol.length===3?110:136}" letter-spacing="-8">${symbol}</text>
 <text x="160" y="390" font-size="20" letter-spacing="2">${name}</text>
 <path d="M20 416Q160 429 300 416" stroke="${ink}" opacity=".75" fill="none"/>
 <text x="160" y="453" font-size="12" letter-spacing="2">${size}   /   Nº 0${i+1}</text>
 </g>
 <path d="M0 142Q160 155 320 142V463Q160 485 0 463Z" fill="url(#gloss)"/>
 <path d="M0 468Q155 494 320 468" stroke="#acb0bf" opacity=".5" fill="none"/>
 <path d="M6 488Q160 513 314 488Q311 518 160 516Q12 515 6 488" fill="#777d98" opacity=".28" filter="url(#blur)"/>
 </g>`
}
function draw(file,w,h,content){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${w} ${h}" width="${w*1.6}" height="${h*1.6}">${defs}${content}</svg>`
 return sharp(Buffer.from(svg)).png({palette:true,quality:97}).toFile('docs/art/'+file+'.png')
}
const shadow=(x,y,s=1)=>`<ellipse transform="translate(${x} ${y}) scale(${s})" rx="173" ry="19" fill="#10153c" opacity=".25" filter="url(#soft)"/>`
const pack=(i,x,y,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${bottle(i)}</g>`
const pill=(x,y,r,s)=>`<use xlink:href="#pill" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`
;(async()=>{
 for(let i=0;i<items.length;i++)await draw(i,540,540,shadow(285,491,.96)+pack(i,268,265,0,.86))
 for(let i=0;i<items.length;i++){
   const background='<rect width="650" height="500" fill="'+items[i][3]+'"/><path fill="white" opacity=".47" d="M0 310L650 100V500H0Z"/>'
   await draw('scene'+i,650,500,background+shadow(320,441,1.2)+pack(i,305,239,-15,.76)+pill(507,361,23,.86)+pill(474,410,-29,.75))
 }
 for(const [n,i,j] of [[0,0,1],[1,2,3],[2,6,4]]){
 await draw('hero'+n,1000,660,shadow(530,597,1.7)+shadow(731,572,.95)+pack(j,681,323,16,.88)+pack(i,399,321,-13,1.02)+pill(135,433,-40,1.04)+pill(210,124,35,.65)+pill(877,195,-29,.92)+pill(666,569,-22,1.1)+pill(772,581,11,.89)+pill(116,310,65,.45))
 }
})()
