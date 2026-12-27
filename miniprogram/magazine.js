// Fictional catalog copy and sample activity. No external services.
function createMagazine(Shop,zh){
  const t=(a,b)=>zh?b:a
  const topics=t(['Bestsellers','Daily','Sleep','Fitness','Hair & skin','Ageing','Eyes','Gut','New','Crowdfunding'],
    ['畅销单品','日常基础','情绪睡眠','运动健身','护肤护发','关于衰老','脑与眼','肠胃','现货新品','众筹专区'])
  const sets=[[],[0,1,3,4,5,6,7],[2,6],[11,2,4,3],[15,5,13,1],[9,0,13,16],[10,0],[12,2],[9,10,11,13,14],[12,15,16]]
  const matches=(i,k)=>!k||sets[k].includes(i.art)
  const news=[
    [9,t('Inside the Q10 packaging studio','从草图到红瓶，辅酶 Q10 包装开放日'),t('The studio compared three labels under the same lighting. The larger Q10 survived the shelf test, so we moved the lot number to the back.','设计室把三种红色放在同一盏灯下做货架测试。新版保留大字 Q10，把批号移到背面。访客还可以拆开纸盒，看看内托是怎样固定瓶身的。')],
    [0,t('Where the price of a bottle goes','一瓶鱼油的价格是怎么拆开的？'),t('Open the cost sheet on each product. It separates production, packing, freight and the store margin. Change the listing price in Merchant to watch the figures move.','本期把工厂、检测、履约、技术、推广和运营结余分成六栏。到商家后台修改售价，详情页的模拟成本表也会跟着更新。团购优惠另在结算单中列出。')],
    [12,t('Our next small batch','众筹周报 · 复合益生菌进入包装打样'),t('The trial run compares two inserts for the 30-capsule bottle. Each simulated pledge updates the supporter count. Delivered pledges earn 50 extra points.','本轮试制对比了两种瓶内衬，接下来是装箱与运输演练。每笔模拟支持都会更新进度，确认收货再加 50 等待积分。')],
    [15,t('A lighter parcel','拾养工坊 · 一张纸折出的运输内托'),t('The new insert folds from a single sheet. Select less packaging at checkout to see the request on the merchant order.','工作坊把一张纸板折成三段，固定粉剂和瓶装商品。结算时选「请简化包装」，后台就能看到这条备注。')],
    [10,t('Meet the sample archive','批次档案上线 · 从标签找到留样记录'),t('Each catalog entry links a mock lot to the packaging and inspection steps. The archive is illustrative and contains no laboratory certificates.','每个样品都有独立批号，记录从原料入库、封装到外观复核的步骤。页面展示追溯流程，不代表实际检验结果。')],
    [11,t('Studio notes · sports range','运动系列上新 · 粉剂和片剂怎么比价？'),t('The catalog distinguishes portions, tablets and capsules. Use the unit price instead of comparing bottle sizes.','运动系列增加了按份计价。比较不同包装时，可以在商品详细资料中查看总份数、每份标示量和每份价格。')]
  ].map(([art,title,body],id)=>({art,title,body,id,date:'2026.'+['12.20','12.12','11.29','11.08','10.24','10.12'][id]}))
  const help=[
    ['Consumer notice','消费者告知书','This is a simulation. A real imported item may use the origin market’s label and specifications. The sample checkout assumes personal use. Never enter ID, payment or address details here.','这是演示商城。跨境商品可能采用原产地标签与规格，示例订单按个人自用展示。请勿在演示中填写身份证、支付信息或真实住址。'],
    ['Shipping & customs','配送时效与清关','Demo schedule: dispatch 1–2 days, collection 1–3, customs 1–5, local delivery 1–3. The two preset destinations are fictional.','模拟时效为出库 1–2 天、揽收 1–3 天、入境 1–5 天、境内配送 1–3 天。结算可选两个虚构地址。'],
    ['After-sales & refunds','售后无忧与破损处理','Cancel an unpaid order or request a full refund after payment. Select damaged parcel for a packaging issue. Switch to Merchant → Orders to review.','待付款时可以取消。付款后在订单中申请整单退款，破损可选择包装破损。商家在订单处理中审核，批准后释放库存并退还抵扣。'],
    ['Identity & quota','实名认证与个人额度','Mock customs clearance uses a preset visitor. No documents or customs checks. The quota shown is only for this demo.','使用预设访客模拟通关，不收集证件，不连接海关。页面中的个人额度只用于演示。'],
    ['Tax, invoices & funds','商品含税、发票与资金安全','Sample prices include simulated tax and delivery. Order summaries are sample receipts only. No money moves.','示例价格已包含模拟税费与运费。订单中可查看模拟凭单，不开具真实发票。所有支付、退款均无资金流动。'],
    ['Product descriptions','关于新广告法的声明','Products, reviews, editorial events, formulas and prices are fictional. Topic tags organize the catalog and make no claims about health outcomes.','商品、评价、活动、成分、价格均为虚构。分类词用于展示检索功能，不表示治疗效果、用量建议或真实功效承诺。'],
    ['Store & credentials','店铺信息与证照公示','Shiyang Studio · sample store. No real merchant, certifications, partnerships or licenses. The service desk uses preset answers.','拾养工坊 · 演示店铺。证照栏为展示占位，无真实经营主体、授权、外部背书或检测证书。客服使用预设问答。'],
    ['How do groups work?','怎么拼团？','Start a two-person group and simulate payment. Add a sample partner in Orders within 24 hours, or use the expiry simulation for a full reversal. Join an existing group to complete it immediately on payment.','开团并模拟付款，在订单中模拟团友加入。24 小时内未成团自动原路退回，亦可提前演练超时。参加已有示例团，付款即成团。'],
    ['Crowdfunding rules','众筹规则与等待积分','This local pilot shows support progress for a planned batch. Pay the pilot price and simulate dispatch from Merchant. Receipt earns 50 bonus points.','众筹专区按试制价预订，支持数仅作进度展示。商家可直接模拟生产完毕发货，确认收货奖励 50 分。'],
    ['Promotions','优惠叠加与会员规则','Two different products totaling ¥150 save ¥50. One best eligible coupon applies after bundle or group discounts. Member and note multipliers do not stack.','两款不同商品满 150 减 50。活动后金额满足门槛可用一张最优券，再享首单和积分抵扣。会员和备注双倍不叠加。'],
    ['Contact & careers','咨询、合作与招聘','Choose a help topic for a local answer. Our fictional studio includes catalog editors, warehouse planners and designers. No messages or applications are collected.','选择问题即可查看本地答复。虚构工坊设有选品编辑、仓储计划和设计岗位。本页不收集咨询、简历或联系方式。']
  ].map(([a,b,c,d])=>({title:t(a,b),body:t(c,d)}))
  const tags=t(['Presentation','Good value','Delivery','Clear label','Repeat order','Packaging'],['外观设计','价格划算','物流很快','标签清楚','多次回购','包装完好'])
  const comments=t(['The colored labels make the bottles easy to tell apart.','The pair discount was clear at checkout.','The parcel arrived in the selected window.','The units and lot number are easy to read.','Ordered again, this time with a group.','The box and seal arrived intact.'],['瓶身颜色很醒目，放在架子上很好区分。','凑两款后立减金额写得很清楚。','物流节点更新及时，外箱没磕碰。','成分单位和批次标记一眼就能找到。','上次单独买的，这次试了两人团。','内托卡得很稳，瓶盖和封口都完好。'])
  const intros=t([
    'The deep blue bottle lists the omega-3 fraction separately from the total fish oil.','An orange chewable format in a warm yellow bottle. The label uses milligrams per tablet.','A lavender label separates elemental magnesium from the weight of the glycinate compound.','The green softgel label lists cholecalciferol in micrograms.','A coral bottle showing elemental calcium and its citrate source.','The pale blue series distinguishes the zinc content from the gluconate source.','Two rows on the label distinguish vitamin B1 from B2.','The iron series lists the elemental amount beside its chelated source.','A custom entry created in the demo inventory.','This ruby bottle pairs a reduced Q10 sample with an oil-based softgel. The carton and inner seal share a lot code.','An amber softgel with a marigold illustration on the sample label.','A single ingredient powder with quantity stated per portion.','Two cultures are listed together. The sample label uses colony-forming units.','A gold label and oil-filled capsule distinguish this vitamin E sample.','The green K2 label identifies the sample form as MK-7.','Individually packed powder portions in a rose sleeve.','The orange capsule series lists the turmeric extract separately from capsule material.'
  ],[
    '深蓝瓶装鱼油，以软胶囊封装。示例标签把 Omega-3 含量单列，便于区分鱼油总量与所含成分。','橙味咀嚼片采用明黄瓶身。包装按片标注抗坏血酸含量，外盒另有整瓶规格。','淡紫瓶身标注甘氨酸镁来源，含量按元素镁展示，方便比较不同包装。','绿色小瓶采用油基软胶囊，标签用微克标注胆钙化醇含量。','珊瑚色瓶身的钙片系列，配料表与元素钙含量分栏展示。','浅蓝瓶采用葡萄糖酸锌配方，标签把原料名和元素锌含量分开列示。','B 族复合片使用双行标签，分别列出 B1 与 B2 的成分数据。','深红瓶采用甘氨酸亚铁，标示量按元素铁展示。','由商家在本机添加的自定义样品。','红色瓶身搭配油基软胶囊，展示还原型辅酶 Q10 的原料形态。内封与外盒共用一组批号，可在下方档案对照。','琥珀色软胶囊，外盒用万寿菊图案标记原料来源。','单一配料的粉剂设计，用每份克数展示净含量。','两种菌株共用一份配方表，标示量以菌落形成单位计。','金色包装搭配油基软胶囊，外盒与内瓶采用同色标记。','墨绿色小瓶采用 MK-7 标示形式，营养标签用微克计。','粉剂分成独立小包，玫瑰色包装侧面有份数与批号。','橘色胶囊系列，示例配料表把姜黄提取物与胶囊壳分列。'
  ])
  const people=t(['Rae','Andy','Min','June','Jo','Robin','Kai','Leo'],['小柚','阿澄','一一','小满','南风','远山','小雨','飞鸟'])
  function summary(s,i){
    const purchases=s.orders.filter(o=>!o.sample && [1,2,3,4].includes(o.status)&&o.lines.some(l=>l.id===i.id))
    const seed=i.art===8?0:(17731+i.art*6793)%24107+134
    const units=purchases.reduce((n,o)=>n+o.lines.find(l=>l.id===i.id).qty,0)
    const buyers=seed+Number(!!purchases.length)
    const sold=Math.floor(seed*2.17)+units
    const own=s.reviews.filter(r=>r.product===i.id)
    const count=Math.floor(seed*.13)+own.length
    const positive=Math.round(Math.floor(seed*.13)*.985)+own.filter(r=>r.stars>=4).length
    const rating=count?(100*positive/count).toFixed(1)+'%':'—'
    const team=Shop.teamPrice(i),fund=Shop.campaign(i),support=50+i.art%4*11+purchases.filter(o=>o.kind==='fund').length
    return {sold,buyers,count,rating,team,fund,support,pct:Math.min(100,support),pledge:i.price-Math.round(i.price*.2)}
  }
  function profile(s,i){
    const base=summary(s,i),art=i.art
    const mine=s.reviews.filter(r=>r.product===i.id).map(r=>({...r,name:t('You','我'),tag:t('My order','我的订单')}))
    const reviews=mine.concat(!base.sold||art===8?[]:comments.map((body,k)=>({
      body,name:people[(art+k)%8],tag:tags[k],stars:k===3?4:5,pic:k%2===0?['scene'+art,art,'scene'+art][k/2]:null
    })))
    const recent=art===8?[]:people.map((name,j)=>({name:people[(j+art)%8],time:3+j*8,qty:(j+art)%3+1}))
    const costs=[.48,.05,.13,.06,.1].map(x=>Math.floor(i.price*x))
    costs.push(i.price-costs.reduce((a,b)=>a+b,0))
    const labels=t(['Factory','Testing','Tax & delivery','Platform','Promotion','Margin'],['工厂成本','检测费','税费与履约','平台技术','推广费','运营结余'])
    return {...base,art,unit:[11,15].includes(art)?t('portions','份'):[0,3,9,10,12,13,14,16].includes(art)?t('capsules','粒'):t('tablets','片'),
      intro:intros[art],reviews,recent,costs:costs.map((value,j)=>({label:labels[j],value})),
      unitPrice:(i.price/(i.count||1)).toFixed(2),lot:'SY-LAB-'+(100+i.id),images:[art,'scene'+art]}
  }
  function clock(end){
    const left=Math.max(0,Math.ceil((end-Date.now())/1000))
    return [Math.floor(left/3600),Math.floor(left/60)%60,left%60].map(x=>String(x).padStart(2,'0')).join(':')
  }
  return {topics,matches,news,help,tags,summary,profile,clock}
}
if(typeof module!=='undefined')module.exports=createMagazine
