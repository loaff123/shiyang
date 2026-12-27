const $=s=>document.querySelector(s)
const key='shiyang.v1'
const zh=new URLSearchParams(location.search).get('lang')==='zh'
const t=(a,b)=>zh?b:a
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const title=i=>esc(t(i.en,i.zh)),info=i=>esc(t(i.info,i.detail))
const states=t(Shop.states,Shop.zhStates),groups=t(Shop.groups,Shop.zhGroups)
const mag=createMagazine(Shop,zh)
let topic=0,current=0,photo=0,reviewTag=0,kind='single',useCoupon=true,returnPanel='',returnY=0
const pages={all:t('Catalog','全部商品'),shop:t('Home','首页'),saved:t('Favorites','我的收藏'),orders:t('Orders','我的订单'),points:t('Account','我的'),admin:t('Merchant','商家后台')}
const icons={all:'M3 4h18M3 12h18M3 20h18',
 shop:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
 bag:'M4 7h16l1 14H3ZM8 9V6a4 4 0 018 0v3',
 saved:'M12 21 3 12C-3 4 7 0 12 6c5-6 15-2 9 6Z',
 orders:'M5 3h14v19l-4-2-3 2-3-2-4 2ZM9 9h6m-6 5h4',
 points:'M3 8h18v4H3ZM5 12v9h14v-9M12 8v13M12 8C1 9 6-3 12 8c6-11 11 1 0 0',
 admin:'M3 3h7v7H3Zm11 0h7v7h-7ZM3 14h7v7H3Zm11 0h7v7h-7Z',
 search:'M18 10a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0Zm-2 6 5 5',
 close:'M5 5l14 14M5 19 19 5',arrow:'M3 12h17m-7-7 7 7-7 7',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 truck:'M2 17V5h12v12H8m6-9h4l4 5v4h-2M3 18a2.5 2.5 0 105 0 2.5 2.5 0 10-5 0m12 0a2.5 2.5 0 105 0 2.5 2.5 0 10-5 0'
}
const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[n]}"/></svg>`
const btn=(a,label,cls='',extra='')=>`<button type="button" class="${cls}" data-act="${a}" ${extra}>${label}</button>`
const act=(a,l,c='',more='')=>btn(a,l,'btn '+c,more)
const ib=(a,n,l,c='')=>btn(a,icon(n),'ib '+c,`aria-label="${l}" title="${l}"`)
const nameOf=i=>i.count?i.count+' '+mag.profile(s,i).unit:t('Sample','样品')
const pic=(i,c='')=>`<img class="${c}" src="art/${i.art}.png" alt="${title(i)}">`
const thumb=i=>`<div class="thumb" style="background:${i.color}">${pic(i)}</div>`
const bagLabel=t('Bag','购物袋')
const empty=label=>`<div class="empty">${label}<br>${act('browse',t('Browse products','去逛逛'),'blue')}</div>`
const noteList=t(['No note','SHIYANG · double points','Use less packaging'],['不备注','拾养加倍 · 双倍积分','请简化包装'])
const addr=t(['Home · Demo Street 08','Office · Sample Road 16'],['家 · 示例市演示街 08 号','公司 · 示例市样品路 16 号'])
const reasons=t(['Changed my mind','Ordered by mistake','Damaged package'],['不想要了','商品拍错','包装破损'])
const select=(id,items,value,label)=>`<select id="${id}" aria-label="${label}">${items.map((s,i)=>`<option value="${i}" ${i===value?'selected':''}>${s}</option>`).join('')}</select>`
function loadLedger(){
  try{const saved=JSON.parse(localStorage.getItem(key)); if(saved?.version===1)return Shop.upgrade(saved)}catch{}
  return Shop.fresh()
}
let s=loadLedger(),slide=0,cat=0,q='',sort=0,filter=-1,panel='',use=false,mode=false,note=0,address=0,toastId
const site=$('#site'),sheet=$('#sheet'),notice=$('#notice')
const route=()=>Object.hasOwn(pages,location.hash.slice(1))?location.hash.slice(1):'shop'
const qty=()=>Object.values(s.cart).reduce((a,b)=>a+b,0)
const star=i=>ib('save:'+i.id,'saved',s.saved.includes(i.id)?t('Remove favorite','取消收藏'):t('Favorite','收藏'),s.saved.includes(i.id)?'liked':'')
function tell(msg){
  if(sheet.open)sheet.append(notice)
  notice.textContent=msg
  clearTimeout(toastId)
  toastId=setTimeout(()=>notice.textContent='',2600)
}
function header(){
  const bag=btn('bag',icon('bag')+bagLabel+`<b>${qty()}</b>`,'bag')
  const nav=(keys,mode)=>keys.map(k=>k==='bag'?bag:`<a href="#${k}" class="${route()===k?'active':''}">${mode?icon(k):''}${pages[k]}</a>`).join('')
  return `<div class="bar">${t('Demo store · Simulated purchases only','演示商店 · 仅模拟交易')}<span>${t('¥10 off your first order  +  Free delivery','首单立减 ¥10　·　全场包邮')}</span><a href="#admin">${icon('admin')} ${pages.admin}</a></div>
  <header><a href="#shop" class="logo"><img src="mark.svg" alt="">Shiyang ${zh?'<b>拾养</b>':''}</a>
  <nav>${nav(['shop','all','orders','points'],false)}</nav>
  <div class="tools"><a href="?lang=${zh?'en':'zh'}#${route()}">${t('简中','EN')}</a>${ib('search','search',t('Search','搜索'))}${ib('favorites','saved',pages.saved,route()==='saved'?'liked':'')}${bag}</div></header>
  <div class="mobile">${nav(['shop','all','bag','orders','points'],true)}</div>`
}
function hero(){
  const [kicker,headline,sub,cta,action]=[
    [t('Daily essentials','每日精选'),t('Know what’s<br>inside.','每一粒，<br>看得明白。'),t('Explore the formula, batch and price breakdown.','从原料含量到价格构成，一瓶一份明细。'),t('Explore Omega-3','查看深海鱼油'),'detail:0'],
    [t('Welcome offer','新人专享'),t('Start with<br>¥10 off.','第一单，<br>立减十元。'),t('Applied automatically at checkout.','首单结算自动减免，无需领取。'),t('Shop the range','浏览全部'),'browse'],
    [t('Shiyang rewards','拾养积分'),t('Twice the<br>points.','加个备注，<br>积分翻倍。'),t('Choose the double points note at checkout.','结算时选「拾养加倍」，收货享双倍积分。'),pages.points,'points']
  ][slide]
  return `<section class="hero hero${slide}"><div class="copy"><strong class="eyebrow">${kicker}</strong><h1>${headline}</h1><p>${sub}</p>${act(action,cta+icon('arrow'),'blue')}</div>
  <img class="heroArt" src="art/hero${slide}.png" alt="">
  <div class="switch">${[0,1,2].map(i=>btn('slide:'+i,'',slide===i?'on':'',`aria-label="${t('Slide ','第 ')}${i+1}"`)).join('')}</div>
  <div class="arrows">${ib('slide:'+(slide+2)%3,'arrow',t('Previous','上一张'),'back')}${ib('slide:'+(slide+1)%3,'arrow',t('Next','下一张'))}</div></section>`
}
function grid(saved=false){
  let list=s.products.filter(i=>i.live && (saved?s.saved.includes(i.id):(route()==='all'?mag.matches(i,topic):mag.matches(i,topic)&&(!cat||i.group===cat)) && (route()==='all'||(i.en+i.zh+i.detail+i.info).toLowerCase().includes(q.toLowerCase()))))
  if(!saved && sort) list.sort((a,b)=>(sort===1?1:-1)*(a.price-b.price))
  return list.length?`<div class="grid">${list.map(i=>`<article><div class="photo" style="background:${i.color}">
  ${btn('detail:'+i.id,pic(i),'view')}${star(i)}
  ${!i.stock||i.stock<10||i.id===0?`<small>${!i.stock?t('Sold out','已售罄'):i.stock<10?t('Low stock','库存紧张'):t('Bestseller','人气精选')}</small>`:''}</div>
  ${btn('detail:'+i.id,title(i),'product')}${cardInfo(i)}</article>`).join('')}</div>`:empty(saved?t('No favorites yet','暂时还没有收藏'):t('No matching products','没有找到商品'))
}
function shop(){
  return hero()+promotions()+`<section id="products"><div class="row heading"><h2>${q?esc(q):t('Shop essentials','精选好物')}</h2>${select('sort',t(['Featured','Price ↑','Price ↓'],['推荐排序','价格从低到高','价格从高到低']),sort,'Sort')}</div>
  ${topics()}<div class="scroll categories">${groups.map((g,i)=>i===4&&!s.products.some(p=>p.group===4&&p.live)?'':act('cat:'+i,g,i===cat?'dark':'')).join('')}${q?act('browse',t('Clear search','清空搜索')):''}</div>${grid()}</section><section class="bulletin"><h2>${t("Studio news · Demo","品牌新闻 · 模拟内容")}</h2>${newsList()}${faq()}</section>`
}
const row=(k,v)=>`<div class="row line"><span>${k}</span><b>${v}</b></div>`
function points(){
  return account()+`<h2>${t("Points","积分中心")}</h2><div class="pair"><section class="box blue"><h3>${t('Available points','可用积分')}</h3><h1>${s.points}</h1>
  <p>${t('Earn 1 point per ¥1 on receipt. Choose the SHIYANG note at checkout to earn double. Refunded points are reversed and may leave a negative balance.','每实付 1 元，收货积 1 分。结算备注「拾养加倍」享双倍积分。退款扣回奖励，余额可能为负。')}</p></section>
  <section class="box"><h3>${t('Redeem points','积分兑换')}</h3>${row(t('¥1 off at checkout','结算抵扣 ¥1'),'100 '+t('pts','分'))}
  ${row(t('Travel pill case','随身收纳盒'),'200 '+t('pts','分'))}
  ${act('gift',t('Redeem sample gift','兑换模拟礼品'),'blue',s.points<200?'disabled':'')}<p>${t('Cases redeemed','已兑换收纳盒')} × ${s.gifts}</p></section></div>
  <h3>${t('Points activity','积分明细')}</h3>${row(t('Welcome bonus','新人赠分'),'+300')}${s.gifts?row(t('Gifts','兑换礼品'),-200*s.gifts):''}
  ${s.orders.filter(o=>!o.sample).map(o=>row('#SY'+o.id+' · '+states[o.status],[5,6].includes(o.status)?0:o.earned-o.discount*100)).join('')}`
}

function lines(items,editable=false){
  return items.map(i=>`<div class="item">${thumb(i)}<div class="grow"><b>${title(i)}</b><p>¥${i.price} × ${i.qty} ${editable&&(!i.live||i.stock<i.qty)?t('Unavailable','库存不足或已下架'):''}</p>
  ${editable?`<div class="step">${ib('less:'+i.id,'minus',t('Remove one','减一件'))}${i.qty}${ib('add:'+i.id,'plus',t('Add one','加一件'))}</div>`:''}</div><b>¥${i.price*i.qty}</b></div>`).join('')
}
function orders(admin){
  const all=s.orders.filter(o=>admin||!o.sample)
  const shown=all.filter(o=>filter===-1||o.status===filter)
  return `<h2 id="orders">${admin?t('Manage orders','订单管理'):pages.orders}</h2>
  <div class="scroll">${[t('All','全部'),...states].map((txt,i)=>act('filter:'+(i-1),txt,filter===i-1?'dark':'')).join('')}</div>`+
  (shown.length?shown.map(o=>{
    const b=(a,l,c)=>act(a+':'+o.id,l,c)
    const state=o.status
    return `<section class="box order"><div class="row"><b>${o.sample?t('Sample · ','示例 · '):''}#SY${o.id}</b><strong>${states[state]}</strong></div>
    <p>${new Date(o.at).toLocaleDateString(t('en-AU','zh-CN'))} ${!o.sample?' · '+addr[o.address]+' · '+noteList[o.note]:''}</p>
    ${lines(o.lines)}${extras(o)}${o.first?row(t('First order','首单优惠'),'−¥'+o.first):''}${o.discount?row(t('Points','积分抵扣'),'−¥'+o.discount):''}
    ${row(t('Order total','订单金额'),'¥'+o.total)}
    ${o.status===7?`<p>${t('One more member needed','还差一人成团')} · <b data-clock="${o.until}">${mag.clock(o.until)}</b></p>`:''}
    ${o.kind==='fund'?'<p>'+mag.help[8].body+'</p>':''}
    ${!o.sample&&[2,3].includes(state)?`<p>${icon('truck')} SY-EXP-${o.id} · ${state===2?t('Parcel collected → In transit','仓库已揽件 → 运输中'):t('Delivered','已签收')} · ${t('Simulation','模拟物流')}</p>`:''}
    ${[4,5].includes(state)?`<p>${reasons[o.reason]} · ${t('Full refund','整单退款')} ¥${o.total}</p>`:''}
    <div class="actions">${o.sample?'':admin?
      state===1?b('ship',t('Mark as shipped','模拟发货'),'blue'):state===4?b('deny',t('Decline','拒绝'))+b('approve',t('Approve refund','同意退款'),'blue'):''
      :state===7?b('expire',t('Simulate timeout','模拟超时'))+b('peer',t('Add demo partner','模拟团友加入'),'blue'):
      state===0?b('cancel',t('Cancel order','取消订单'))+b('pay',t('Simulate payment','模拟付款'),'blue'):
      afterSale(o)+([1,2,3].includes(state)?b('reason',t('Request refund','申请退款')):'')+
      (state===2?b('receive',t('Confirm receipt','确认收货'),'blue'):[1,4].includes(state)?act('merchant',t('Process as merchant','去商家后台处理'),'blue'):'')+
      ([3,5,6].includes(state)?b('again',t('Buy again','再次购买')):'')}</div></section>`
  }).join(''):empty(t('No orders here','没有相关订单')))
}
let tab=0
function admin(){
  const data=Shop.stats(s)
  const tabs=t(['Overview','Products','Orders','Customers'],['数据概览','商品与库存','订单处理','消费分析'])
  return `<div class="heading row"><h2>${pages.admin}</h2>${act('reset',t('Reset demo','重置演示'))}</div>
  <p>${t('Local demo · Includes 20 sample orders. Use the same browser to visit the shop.','本机演示 · 含 20 笔示例订单。请在同一浏览器切换顾客和商家。')}</p>
  <div class="scroll">${tabs.map((label,i)=>act('tab:'+i,label,tab===i?'blue':'')).join('')}</div>
  ${tab===3?analytics():tab===2?orders(true):tab===1?`<div class="heading row"><h3>${t('Inventory','库存管理')}</h3>${act('edit:-1',icon('plus')+t('Product','新增商品'),'blue')}</div>
  ${s.products.map(i=>`<div class="item stock">${thumb(i)}<div class="grow"><b>${title(i)}</b><p>¥${i.price} · ${t('Available ','库存 ')}${i.stock} ${i.stock<10?t(' · Low',' · 低库存'):''}</p></div>
  <div class="actions">${act('edit:'+i.id,t('Edit','编辑'))}${act('toggle:'+i.id,i.live?t('Unlist','下架'):t('List','上架'),i.live?'':'blue')}</div></div>`).join('')}`:`<div class="metrics">${[
    [t('Net sales','净销售额'),'¥'+data.sales,2],[t('Paid orders','已支付订单'),data.paid,2],
    [states[1],data.ship,2],[states[4],data.refund,2],[t('Low stock','低库存'),data.low,1]
  ].map(([l,v,i],idx)=>btn('metric:'+idx,l+'<h2>'+v+'</h2>','box')).join('')}</div>
  <section class="box"><h3>${t('Net sales · last 7 days','近 7 天净销售额')} (¥)</h3><div class="chart">${data.trend.map(d=>`<div><b>${d.value}</b><i style="height:${d.pct*0.75}%"></i>${d.label}</div>`).join('')}</div></section>
  ${act('tab:2',t('Process orders','去处理订单')+icon('arrow'),'blue')}`}`
}

function billView(b,checkout){
  if(!b.lines.length)return empty(t('Your bag is empty','购物袋还是空的'))
  return (checkout?`<p>${t('Demo address','模拟收货地址')}</p>${select('address',addr,address,'Address')}<p>${t('Order note','订单备注')}</p>${select('note',noteList,note,'Note')}`:'')+
    lines(b.lines,!checkout)+row(t('Subtotal','商品金额'),'¥'+b.subtotal)+row(t('Delivery','运费'),'¥0')+extras(b)+
    (checkout&&b.offer?`<label class="line"><input id="coupon" type="checkbox" ${useCoupon?'checked':''}>${t('Use best coupon','用最优券')} ¥${b.offer}</label>`:'')+
    (b.first?row(t('First order','首单立减'),'−¥'+b.first):'')+
    (checkout?`<label class="line"><input type="checkbox" id="use" ${use?'checked':''} ${b.credit?'':'disabled'}>${t('Apply points','使用积分抵扣')} ( ${b.credit*100} )　−¥${b.credit}</label>`:'')+
    row(t('Total','合计'),'¥'+b.total)+
    (checkout?`<p>${t('You can simulate payment after placing this order. No funds will move.','提交后可模拟付款，不会扣款。')}</p>`:'')+
    `<div class="sticky">${act(checkout?'submit':'checkout',checkout?t('Place demo order','提交模拟订单'):t('Checkout','去结算'),'blue',b.valid?'':'disabled')}</div>`
}
function modal(){
  const [type,num]=panel.split(':'),i=s.products[num]
  const make=(label,html)=>`<div class="row cap"><h3>${label}</h3>${ib('close','close',t('Close','关闭'))}</div>${html}`
  if(type==='detail')return product(i)
  const other=morePanels(type,Number(num),make)
  if(other)return other
  if(type==='bag')return make(bagLabel+' ('+qty()+')',billView(Shop.quote(s),false))
  if(type==='checkout')return make(t('Checkout','确认订单'),billView(Shop.quote(s,use,mode,kind,useCoupon),true))
  if(type==='reason')return make(t('Refund reason','退款原因'),select('reason',reasons,0,'Reason')+act('refund:'+num,t('Request full refund','申请全额退款'),'blue'))
  if(type==='reset')return make(t('Reset demo?','重置演示？'),`<p>${t('Remove local changes and orders on this device.','将清空本机演示订单和修改。')}</p>`+act('clear',t('Reset','确认重置'),'blue'))
  if(type==='search')return make(t('Search','搜索商品'),`<form id="find"><input id="query" autofocus maxlength="60" value="${esc(q)}" placeholder="${t('Try vitamin C','试试「维生素」')}"><button class="btn blue">${t('Search','搜索')}</button></form>`)
  if(type==='edit')return make(t('Product editor','编辑商品'),`<form id="editor"><label>${t('Product name','商品名称')}<input id="name" required maxlength="40" value="${i?title(i):''}"></label>
  <label>${t('Price (whole ¥)','售价（整数元）')}<input id="price" type="number" min="1" max="99999" required value="${i?.price??''}"></label>
  <label>${t('In stock','可售库存')}<input id="stock" type="number" min="0" max="99999" required value="${i?.stock??0}"></label>
  <button class="btn blue">${t('Save','保存')}</button></form>`)
}

function render(){
  document.documentElement.lang=t('en','zh-CN')
  const page=route()
  site.innerHTML=header()+`<main class="${page}">${page==='shop'?shop():page==='all'?byTopic():page==='admin'?admin():page==='points'?points():page==='saved'?'<h2>'+pages.saved+'</h2>'+grid(true):orders(false)}</main>
  <footer><div><b>Shiyang / 拾养</b><p>${t('Portfolio demo. Fictional products and transactions. Data stays in this browser.','作品演示 · 商品、交易均为虚构。数据仅保存在此浏览器。')}</p>
  <a href="#admin">${pages.admin} ↗</a>　<a href="https://github.com/loaff123/shiyang">GitHub ↗</a>　${btn('reset',t('Reset demo','重置演示'))}</div>
  <a href="qr.png"><img src="qr.png" alt="QR"></a></footer>`
  if(panel){
    const y=sheet.open?sheet.scrollTop:0
    sheet.className=panel.startsWith('detail:')?'productSheet':''
    sheet.innerHTML=modal()
    sheet.append(notice)
    if(!sheet.open)sheet.showModal()
    sheet.scrollTop=y
  }else{document.body.append(notice);sheet.close()}
}
function jump(page,target){
  panel=''
  if(route()!==page)history.pushState({},'', '#'+page)
  render()
  if(target)$(target)?.scrollIntoView()
  else window.scrollTo(0,0)
}
function keep(){
  try{localStorage.setItem(key,JSON.stringify(s))}
  catch{tell(t('Storage unavailable · Temporary session','无法存储，仅本次有效'))}
}
function dispatch(code){
  const [action,num]=code.split(':'),id=Number(num)
  switch(action){
    case 'close':panel='';break
    case 'detail':openProduct(id);break
    case 'section':$('#'+num).scrollIntoView();return
    case 'photo':photo=id;break
    case 'tag':reviewTag=id;render();$('#comments').scrollIntoView();return
    case 'topic':
      topic=id;q='';cat=0;render()
      if(route()==='shop')$('#products').scrollIntoView()
      return
    case 'claim':case 'checkin':case 'draw':case 'member':{
      const n=Shop.benefit(s,action)
      tell(action==='claim'?t('Coupons claimed','券包已领取'):'+'+n+' '+t('points','积分'));break
    }
    case 'mine':filter=id;return jump('orders')
    case 'bundle':topic=cat=0;q='';jump('shop','#products');tell(mag.help[9].body.split(zh?'。':'.')[0]);return
    case 'address':case 'perks':case 'news':case 'reports':case 'buyers':case 'zoom':case 'help':case 'support':case 'receipt':case 'share':case 'review':
      if(!panel||panel.startsWith('detail:')){returnPanel=panel;returnY=sheet.scrollTop}
      sheet.scrollTop=0;panel=code;break
    case 'return':panel=returnPanel;render();sheet.scrollTop=returnY;return
    case 'copy':{
      const field=sheet.querySelector('input');field.select()
      navigator.clipboard.writeText(field.value).then(()=>tell(t('Link copied','链接已复制'))).catch(()=>tell(t('Copy the selected link','请复制选中的链接')))
      return
    }
    case 'bag':case 'search':case 'reason':case 'edit':case 'reset':
      if(panel)sheet.scrollTop=0
      panel=code;break
    case 'slide':slide=id;break
    case 'cat':cat=id;break
    case 'browse':topic=cat=0;q='';return jump('shop','#products')
    case 'points':return jump('points')
    case 'favorites':return jump('saved')
    case 'save':s.saved=s.saved.includes(id)?s.saved.filter(x=>x!==id):s.saved.concat(id);break
    case 'add':case 'less':
      Shop.change(s,id,action==='add'?1:-1)
      if(panel!=='bag')tell(t('Added to bag','已加入购物袋'))
      break
    case 'checkout':case 'buy':case 'fund':case 'group':case 'join':
      mode=action==='checkout'?false:id;kind=['fund','group','join'].includes(action)?action:'single';useCoupon=true
      note=0;use=false;panel='checkout';sheet.scrollTop=0;break
    case 'submit':
      Shop.checkout(s,use,mode,note,address,kind,useCoupon)
      keep();filter=-1;return jump('orders')
    case 'again':{
      const copy=JSON.parse(JSON.stringify(s))
      s.orders.find(o=>o.id===id).lines.forEach(i=>Shop.change(copy,i.id,i.qty))
      s=copy;panel='bag';break
    }
    case 'gift':Shop.gift(s);tell(t('Gift redeemed','礼品兑换成功'));break
    case 'peer':case 'expire':case 'pay':case 'cancel':case 'receive':case 'ship':case 'refund':case 'approve':case 'deny':
      Shop.move(s,id,action,Number($('#reason')?.value||0));panel='';filter=-1
      tell(t('Order updated','订单状态已更新'));break
    case 'merchant':tab=2;filter=-1;return jump('admin')
    case 'tab':tab=id;filter=-1;break
    case 'metric':tab=id===4?1:2;filter=id===2?1:id===3?4:-1;break
    case 'toggle':s.products[id].live=!s.products[id].live;break
    case 'filter':filter=id;break
    case 'clear':s=Shop.fresh();panel='';filter=-1;tab=cat=sort=topic=address=0;q='';break
    default:return
  }
  keep();render()
}
const fail=()=>tell(t('Check stock, points or input values','请检查可售库存、积分或输入内容'))
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]')
  if(el)try{dispatch(el.dataset.act)}catch{fail()}
  if(e.target===sheet && (e.clientX<sheet.getBoundingClientRect().left||e.clientY<sheet.getBoundingClientRect().top))dispatch('close')
})
document.addEventListener('submit',e=>{
  e.preventDefault()
  if(e.target.id==='post'){
    const [,order,id]=panel.split(':')
    try{Shop.rate(s,+order,+id,5-Number($('#stars').value),sheet.querySelector('textarea').value);keep();openProduct(+id);render();$('#comments').scrollIntoView()}catch{fail()}
  }
  if(e.target.id==='find'){q=$('#query').value.trim();topic=cat=0;jump('shop','#products')}
  if(e.target.id==='editor'){
    try{
      Shop.save(s,Number(panel.split(':')[1]),$('#name').value,Number($('#price').value),Number($('#stock').value))
      panel='';keep();render()
    }catch{fail()}
  }
})
document.addEventListener('change',e=>{
  const el=e.target
  if(el.id==='address')address=Number(el.value)
  if(el.id==='note')note=Number(el.value)
  if(el.id==='coupon'){useCoupon=el.checked;render()}
  if(el.id==='use'){use=el.checked;render()}
  if(el.id==='sort'){sort=Number(el.value);render()}
})
sheet.addEventListener('cancel',()=>{panel=''})
window.addEventListener('hashchange',()=>{panel='';filter=-1;linkedProduct();render();window.scrollTo(0,0)})
window.addEventListener('storage',e=>{if(e.key===key){s=loadLedger();panel='';render()}})
linkedProduct()
render()
setInterval(updateClocks,1000)
