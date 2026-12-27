// Product pages and demo activities for the web client.
function rewards(){
  const perks=[['claim',t('¥100 coupon pack','100 元券包'),s.claimed],['checkin',t('Check in +20','签到领 20 分'),s.checkin===Shop.day()],['draw',t('Daily draw','每日抽奖'),s.draw===Shop.day()],['member',t('Join · 2× points','加入会员 · 双倍积分'),s.member]]
  return `<div class="perks">${perks.map(([id,text,done])=>act(id,(done?'✓ ':'')+text,'',done?'disabled':'')).join('')}</div>
    ${s.claimed?`<div class="tickets">${s.coupons.map(c=>`<div class="${c.order?'spent':''}"><b>¥${c.value}</b>${c.order?t('Used','已使用'):t('Min. ','满')+'¥'+c.min+t('','可用')}</div>`).join('')}</div>`:''}
    <p>${t('Use one coupon per order. Daily draws award 10–100 points. Membership gives 100 points and doubles future purchase points.','每单自动匹配一张最优券。每日抽奖得 10–100 分。入会赠 100 分，后续订单享双倍积分。')}</p>`
}
function newsList(){
  return `<div class="reports">${mag.news.map(a=>btn('news:'+a.id,`<img src="art/scene${a.art}.png" alt=""><span><small>${a.date}　/　DEMO</small><b>${a.title}</b></span>`)).join('')}</div>`
}
function faq(index=-1){
  return mag.help.map((a,j)=>`<details ${index===j?'open':''}><summary>${a.title}</summary><p>${a.body}</p></details>`).join('')
}
function account(){
  const spent=Shop.spend(s).find(a=>!a.id)?.sum||0
  return `<section class="box blue"><div class="row"><h3>${s.member?t('Studio member','拾养会员'):t('Guest profile','演示访客')}</h3>${act('support',t('Help','在线客服'),'dark')}</div>
    <h2>¥${spent}</h2>${t('Net spend','累计净消费')}　·　${t('Sample allowance','模拟剩余额度')} ¥${Math.max(0,5000-spent)}</section>
    <div class="scroll">${act('favorites',pages.saved)+act('bag',bagLabel)+act('address',t('Addresses','收货地址'))+act('help',t('Consumer notice','消费者告知书'))+act('merchant',pages.admin)}</div>
    <h3>${pages.orders}</h3><div class="scroll">${[0,7,1,2,3,4,5].map(j=>act('mine:'+j,states[j]+' '+s.orders.filter(o=>!o.sample&&o.status===j).length)).join('')}</div>
    ${s.history.length?`<h3>${t('Recently viewed','浏览足迹')}</h3><div class="scroll">${s.history.map(id=>btn('detail:'+id,thumb(s.products[id]))).join('')}</div>`:''}
    <h3>${t('Member benefits','会员权益')}</h3>${rewards()}
    ${s.bonus.map(b=>row(t({member:'Membership',checkin:'Check-in',draw:'Draw'}[b.action],{member:'入会',checkin:'签到',draw:'抽奖'}[b.action]),'+'+b.n)).join('')}`
}
function promotions(){
  return `<div class="promos">${[
    ['perks',t('¥100 coupons','100 元券包'),t('5 vouchers','含 30 元大额券')],
    ['bundle',t('Pick two · save ¥50','任选两款减 50'),t('From ¥150','满 150 元可用')],
    ['topic:9',t('Crowdfunding','众筹专区'),t('Earn 50 extra points','收货送 50 等待积分')],
    ['points',t('Check in & win','签到抽奖'),t('Daily prizes','每天必中积分')]
  ].map(([action,name,desc])=>btn(action,`<span><b>${name}</b><small>${desc}</small></span>${icon('arrow')}`)).join('')}</div>
  ${btn('reports',`<strong>SHIYANG NEWS</strong><span>${mag.news[0].title}</span>${icon('arrow')}`,'newslink')}`
}
function topics(){
  return `<div class="scroll topic">${mag.topics.map((a,i)=>btn('topic:'+i,a,i===topic?'selected':'')).join('')}</div>
    ${topic===9?`<p>${mag.help[8].body}</p>`:''}`
}
function byTopic(){
  const group=s.products.filter(i=>i.live&&mag.matches(i,topic))
  return `<h2>${pages.all}</h2><div class="scroll">${act('topic:0',t('In stock','发货专区'),topic!==9?'blue':'')+act('topic:9',mag.topics[9],topic===9?'blue':'')+act('search',icon('search')+t('Search','搜索'))}</div>
    <div class="directory"><aside>${mag.topics.map((a,i)=>btn('topic:'+i,a,i===topic?'selected':'')).join('')}</aside><div>
    ${btn('perks',t('Get your ¥100 coupons','领取 100 元券包')+icon('arrow'),'newslink')}
    <h3>${mag.topics[topic]} · ${group.length}</h3>${grid()}</div></div>`
}
function cardInfo(i){
  const d=mag.summary(s,i)
  return `<div class="caption">${nameOf(i)} · ${t(d.buyers+' buyers',d.buyers+' 人已购')}</div>
    <div class="row price"><div><strong>¥${topic===9&&d.fund?d.pledge:d.team}</strong> <small>${topic===9&&d.fund?t('Pilot','众筹'):t('Group','拼团')}</small> <del>¥${i.price}</del></div>
    ${i.stock?ib('add:'+i.id,'plus',t('Add to bag','加入购物袋')+' '+title(i),'add'):''}</div>`
}
function activity(i,d){
  return `<section class="block"><div class="row"><h3>${d.buyers} ${t('buyers','人已购买')}</h3>${btn('buyers:'+i.id,t('See all','查看全部')+' ›')}</div>
    ${d.recent.slice(0,3).map(a=>person(a)).join('')}</section>`
}
function person(a){
  return `<div class="person"><b>${a.name[0]}</b>${a.name}<span>${t(a.time+'m ago · '+a.qty+' units',a.time+' 分钟前买了 '+a.qty+' 件')}</span></div>`
}
function reviewList(i,d){
  const tagged=d.reviews.filter(r=>!reviewTag||r.tag===mag.tags[reviewTag-1])
  return `<section id="comments" class="block"><div class="row"><h3>${t('Reviews','商品评价')} (${d.count})</h3><strong>${d.rating} ${t('positive','好评')}</strong></div>
  <p>${t('Sample highlights and your local reviews','虚构评价节选与本机晒单')}</p>
  <div class="chips">${[t('All','全部'),...mag.tags].map((a,j)=>act('tag:'+j,a,j===reviewTag?'dark':'')).join('')}</div>
  ${tagged.map((r,j)=>`<details class="review" ${j<2?'open':''}><summary>${r.name}　<span>${'★'.repeat(r.stars)}</span>　${r.tag}</summary><p>${esc(r.body)}</p></details>`).join('')||t('No sample yet','暂无评价')}
  <h3>${t('Buyer gallery','买家秀')} · DEMO</h3>
  <div class="gallery">${[0,1,2].map(j=>btn('zoom:'+j,`<img alt="${t('Sample','示例')} ${j+1}" src="art/${j===1?'':'scene'}${i.art}.png">`)).join('')}</div>
  <details><summary>${t('Shop-wide reviews','该商品所属店铺评价')}</summary>${mag.tags.map((a,j)=>row(a,[1502,938,764,513,429,387][j])).join('')}</details></section>`
}
function product(i){
  const d=mag.profile(s,i),id=i.id
  const solo=t('Buy solo','单独购买'),team=t('Start group','立即开团')
  const img=`<img src="art/scene${i.art}.png" alt="${title(i)}">`
  const shots=[pic(i),img,`<div class="poster"><b>${title(i)}</b><p>${info(i)}</p>${pic(i)}</div>`,
    `<div class="poster"><b>${t('Cost sheet','透明定价')}</b>${d.costs.map(c=>row(c.label,'¥'+c.value)).join('')}</div>`]
  const cards=[
    [t('Inside','原料介绍'),d.intro],
    [t('Unit price','每单位价格'),'¥'+d.unitPrice+' · '+nameOf(i)],
    [t('Sample lot','批次追踪'),d.lot+' · '+t('Sample → seal check → archive','留样 → 封装复核 → 归档')],
    [t('Buyer highlights','买家印象'),d.reviews.slice(0,3).map(r=>esc(r.tag)).join(' · ')||'—'],
    [t('Group of two','两人成团'),mag.help[7].body],
    [t('Coupons','券包与会员'),mag.help[9].body],
    [t('Dispatch','发货时效'),mag.help[1].body],
    [t('After-sales','售后处理'),mag.help[2].body],
    [t('Consumer notice','消费者告知书'),mag.help[0].body]
  ]
  cards.forEach(([name,body],j)=>shots.push(`<div class="poster editorial"><small>SHIYANG　/　${j+5}</small><b>${name}</b><p>${body}</p></div>`))
  const cta=(action,label,price,cls)=>act(action+':'+id,`<span>${label}<br>¥${price}</span>`,cls)
  const end=new Date();end.setHours(24,0,0,0)
  return `<div class="cap row">${btn('section:top',t('Product','商品'))}${btn('section:comments',t('Reviews','评价'))}${btn('section:story',t('Details','详情'))}${ib('close','close',t('Close','关闭'))}</div>
  <div id="top" class="album" style="background:${i.color}">${shots[photo]}${star(i)}
  ${ib('photo:'+(photo+shots.length-1)%shots.length,'arrow',t('Previous','上一张'),'back')}${ib('photo:'+(photo+1)%shots.length,'arrow',t('Next','下一张'),'next')}<small>${photo+1} / ${shots.length}</small></div>
  <div class="sale row"><div><b>¥${d.team}</b>　${t('Group of 2','2 人拼团价')}<br><del>¥${i.price}</del>　${t(d.sold+' sold', '热销 '+d.sold+' 件')}</div>
    <div>${t('Daily round','本轮剩余')}<br><strong data-clock="${+end}">${mag.clock(+end)}</strong></div></div>
  <div class="block"><div class="row"><small>${t('Sample store · Simulated sales & reviews','模拟商城 · 销量及评价为演示数据')}</small>${btn('share:'+id,t('Share','分享')+' ↗')}</div>
  <h2>${title(i)}</h2><p>${info(i)} · ${nameOf(i)} · ${t('Stock ','库存 ')}${i.stock}</p>
  <div class="row deal">${t('Invite one · save ¥','邀 1 人拼团 · 省 ¥')}${i.price-d.team} ${i.live&&i.stock?act('join:'+id,t('Join demo group','加入示例团'),'blue'):''}</div>
  ${d.fund?`<div class="campaign"><b>${t('Pilot batch','众筹专区')} · ${d.support}/100</b><progress max="100" value="${d.pct}"></progress>${i.stock&&i.live?act('fund:'+id,t('Pledge','支持众筹')+' ¥'+d.pledge,'blue'):''} <small>+50 ${t('on receipt','等待积分')}</small></div>`:''}
  ${btn('perks',t('Coupon pack · ¥100','优惠　领取 100 元券包')+' ›','entry')}
  ${btn('address',t('Delivery · ','配送　')+addr[address]+' ›','entry')}
  ${btn('help',t('Returns · Tax · Store credentials','服务　售后无忧 · 含税 · 资质公示')+' ›','entry')}
  ${btn('support',t('Help · How do groups work?','问拾养　两人拼团怎么操作？')+' ›','entry')}</div>
  ${activity(i,d)}${reviewList(i,d)}
  <section id="story" class="block"><strong>01　/　FORMULA</strong><h2>${title(i)}</h2><p>${d.intro}</p>${img}
  ${row(t('Label','配料标示'),info(i))}${row(t('Unit cost','每单位价格'),'¥'+d.unitPrice)}${row(t('Mock batch','模拟批次'),d.lot)}
  <p>${t('Intake → packing → seal check → archive','原料登记 → 包装 → 密封复核 → 留样')}</p>
  <strong>02　/　PRICE</strong><h3>${t('Where your money goes','一瓶的价格构成')}</h3>${d.costs.map(c=>row(c.label,'¥'+c.value)).join('')}
  ${row(solo,'¥'+i.price)}<p>${t('Fictional costs before promotions','按单买原价拆分，成本均为虚构示例。')}</p>
  <strong>03　/　NEWS</strong><h3>${t('Studio news','品牌新闻与工坊动态')}</h3>${newsList()}
  <strong>04　/　SERVICE</strong><h3>${t('Before ordering','消费者告知书与服务说明')}</h3>${faq(0)}</section>
  <div class="dock">${ib('support','orders',t('Help','客服'))}${ib('close','shop',t('Store','店铺'))}
  ${i.stock&&i.live?ib('add:'+id,'plus',t('Add to bag','加入购物袋'))+cta('buy',solo,i.price,'')+cta('group',team,d.team,'blue'):t('Sold out','暂不可购')}</div>`
}
function extras(b){
  return (b.deal?row(b.kind==='fund'?t('Pilot discount','众筹优惠'):t('Group discount','拼团优惠'),'−¥'+b.deal):'')+
    (b.bundle?row(t('Bundle offer','两款立减'),'−¥'+b.bundle):'')+
    (b.coupon?row(t('Coupon','优惠券'),'−¥'+b.coupon):'')
}
function afterSale(o){
  const items=o.lines.filter(i=>!s.reviews.some(r=>r.order===o.id&&r.product===i.id))
  return (o.status===3?items.map(i=>act('review:'+o.id+':'+i.id,t('Review ','评价 ')+title(i),'blue')).join(''):'')+
    ([1,2,3,4,5].includes(o.status)?act('receipt:'+o.id,t('Receipt','模拟凭单')):'')
}
function analytics(){
  const list=Shop.spend(s),high=list.filter(x=>x.sum>=300)
  return `<h2>${t('Customer spending','顾客消费分析')}</h2><p>${t('Local paid orders · high spend starts at ¥300. Pending groups and refunds already completed are excluded.','按本机累计净支付额排行，满 300 元计为高消费。待成团和已退款不计入。')}</p>
  ${row(t('High spenders','高消费顾客'),high.length+' / '+list.length)}
  ${row(t('High spender revenue','高消费顾客贡献'),'¥'+high.reduce((n,x)=>n+x.sum,0))}
  ${list.map(a=>`<details><summary>${!a.id?t('You','我'):t('Sample customer ','模拟顾客 ')+a.id}　¥${a.sum}　${a.sum>=300?'◆':''}</summary><p>${a.count} ${t('orders','笔订单')} · ${a.ids.map(id=>'#SY'+id).join(' / ')}</p></details>
  <progress max="${list[0].sum}" value="${a.sum}"></progress>`).join('')}`
}
function morePanels(type,id,make){
  const item=s.products[current]
  const back=returnPanel?act('return',t('Back','返回上一页')):''
  const wrap=(label,html)=>make(label,back+html)
  if(type==='perks')return wrap(t('Rewards','优惠与权益'),rewards())
  if(type==='reports')return wrap(t('Studio news · Demo','品牌新闻 · 模拟内容'),newsList())
  if(type==='news'){
    const a=mag.news[id]
    return wrap(t('Studio news','品牌新闻'),`<div class="story"><img src="art/scene${a.art}.png" alt=""><p>${a.date} · DEMO</p><h2>${a.title}</h2><p>${a.body}</p></div>`+act('reports',t('All news','所有新闻')))
  }
  if(type==='help'||type==='support')return wrap(t('Demo help desk','拾养客服 · 模拟问答'),faq(type==='help'?0:7))
  if(type==='address')return wrap(t('Delivery settings','模拟收货地址'),select('address',addr,address,'Address')+faq(1))
  if(type==='buyers')return wrap(t('Recent sample purchases','近期购买 · 模拟记录'),mag.profile(s,item).recent.map(person).join(''))
  if(type==='zoom')return wrap(t('Buyer gallery · Demo','买家秀 · 模拟'),`<div class="gallery big"><img style="background:${item.color}" src="art/${id===1?'':'scene'}${item.art}.png" alt="${title(item)}"></div>`)
  if(type==='share')return wrap(t('Share product','分享商品'),`<p>${title(item)}</p><input readonly value="${location.origin+location.pathname+'?lang='+t('en','zh')+'#item-'+id}"><br>`+act('copy',t('Copy link','复制链接'),'blue'))
  if(type==='review')return make(t('Your local review','评价商品 · 仅本机可见'),`<form id="post"><p>${title(s.products[panel.split(':')[2]])}</p>
    ${select('stars',['★★★★★','★★★★','★★★','★★','★'],0,'Stars')}
    <textarea maxlength="160" required placeholder="${t('Review the packaging or service','写下包装或服务体验，请勿输入个人信息')}"></textarea>
    <button class="btn blue">${t('Save review','保存评价')}</button></form>`)
  if(type==='receipt'){
    const o=s.orders.find(o=>o.id===id)
    return make(t('Sample receipt','模拟凭单'),'#SY'+o.id+lines(o.lines)+extras(o)+row(states[o.status],'¥'+o.total)+'<p>'+mag.help[4].body+'</p>')
  }
}
function openProduct(id){
  current=id;photo=reviewTag=0
  s.history=[id,...s.history.filter(k=>k!==id)].slice(0,8)
  panel='detail:'+id
  sheet.scrollTop=0
}
function linkedProduct(){
  const match=location.hash.match(/^#item-(\d+)$/)
  if(match&&s.products[+match[1]]?.live)openProduct(+match[1])
}
let swipe
document.addEventListener('touchstart',e=>{
  swipe=e.target.closest('.album')?e.touches[0]:null
},{passive:true})
document.addEventListener('touchend',e=>{
  if(!swipe)return
  const end=e.changedTouches[0],dx=end.clientX-swipe.clientX,dy=end.clientY-swipe.clientY
  swipe=null
  if(Math.abs(dx)>Math.max(35,Math.abs(dy)*1.6))sheet.querySelector(dx>0?'.back':'.next')?.click()
},{passive:true})
function updateClocks(){
  if(Shop.expire(s)){keep();render()}
  document.querySelectorAll('[data-clock]').forEach(el=>el.textContent=mag.clock(+el.dataset.clock))
}
