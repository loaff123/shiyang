// One offline ledger shared by the web and WeChat clients. Prices are whole CNY.
const Shop = (() => {
  const catalog = [
    ['Omega-3 Fish Oil','高纯度深海鱼油',1,129,58,60,'Omega-3 · 950 mg','鱼油 · Omega-3 950 mg','#dfeaff'],
    ['Vitamin C','维生素 C 咀嚼片',2,49,36,90,'Vitamin C · 250 mg','抗坏血酸 · 250 mg','#fff0cb'],
    ['Magnesium Glycinate','甘氨酸镁片',3,89,7,60,'Magnesium · 100 mg','甘氨酸镁 · 镁 100 mg','#ebe5ff'],
    ['Vitamin D3','维生素 D3 软胶囊',2,59,72,90,'Vitamin D3 · 10 μg','胆钙化醇 · 10 μg','#d6f4e7'],
    ['Calcium Citrate','柠檬酸钙片',3,79,44,60,'Calcium · 200 mg','柠檬酸钙 · 钙 200 mg','#ffe3d4'],
    ['Zinc Gluconate','葡萄糖酸锌片',3,39,24,60,'Zinc · 10 mg','葡萄糖酸锌 · 锌 10 mg','#d9eff8'],
    ['Vitamin B Complex','复合维生素 B 片',2,69,55,90,'B1 · 1 mg / B2 · 1 mg','维生素 B1 · 1 mg / B2 · 1 mg','#ffe2ed'],
    ['Iron Bisglycinate','甘氨酸亚铁片',3,59,9,60,'Iron · 10 mg','甘氨酸亚铁 · 铁 10 mg','#ffe1db']
  ]
  const states = ['Pending payment','Ready to ship','In transit','Delivered','Refund requested','Refunded','Cancelled','Forming group']
  const zhStates = ['待付款','待发货','运输中','已收货','退款待处理','已退款','已取消','待成团']
  const groups = ['All products','Omega-3','Vitamins','Minerals','Other','Specialty','Sports']
  const zhGroups = ['全部商品','鱼油','维生素','矿物质','其他','特色配方','运动营养']
  function fresh(now=Date.now()){
    const products=catalog.map(([en,zh,group,price,stock,count,info,detail,color],id)=>({
      id,en,zh,group,price,stock,count,info,detail,color,art:id,live:true
    }))
    const orders=[]
    for(let d=0;d<7;d++){
      for(let j=0;j<[2,4,1,5,3,2,3][d];j++){
        const item=products[(j*3+d)%8],qty=1+(d+j)%2
        const time=new Date(now)
        time.setDate(time.getDate()-d)
        orders.push({id:1001+orders.length,at:+time,status:3,total:item.price*qty,
          lines:[{...item,qty}],sample:true})
      }
    }
    return upgrade({version:1,products,cart:{},saved:[],orders,points:300,gifts:0})
  }
  function check(ok){if(!ok)throw Error('Unavailable')}
  function change(s,id,by){
    const item=s.products[id],q=(s.cart[id]||0)+by
    check(item && Number.isInteger(q) && q>=0 && (by<0 || (item.live && q<=item.stock)))
    if(q) s.cart[id]=q
    else delete s.cart[id]
  }
  const additions=[
    ['Coenzyme Q10','还原型辅酶 Q10',5,99,86,60,'Ubiquinol · 100 mg','还原型辅酶 Q10 · 100 mg','#ffe3d9'],
    ['Lutein','叶黄素酯软胶囊',5,79,45,60,'Lutein · 10 mg','叶黄素 · 10 mg','#ffe5b4'],
    ['Creatine','一水肌酸粉',6,119,35,30,'Creatine · 3 g','一水肌酸 · 3 g','#dcedff'],
    ['Probiotic Blend','复合益生菌',5,109,27,30,'2 strains · 10 billion CFU','双菌株 · 100 亿 CFU','#ceeff1'],
    ['Vitamin E','天然维生素 E',2,69,67,60,'Vitamin E · 15 mg','维生素 E · 15 mg','#f9edc7'],
    ['Vitamin K2','维生素 K2',2,89,61,90,'MK-7 · 90 μg','维生素 K2 · 90 μg','#deefde'],
    ['Collagen Peptides','胶原蛋白肽粉',6,139,30,20,'Peptides · 5 g','胶原蛋白肽 · 5 g','#ffe4ee'],
    ['Curcumin','姜黄素胶囊',5,99,43,60,'Curcumin · 250 mg','姜黄素 · 250 mg','#ffe7c9']
  ]
  function upgrade(s){
    if(!s.expanded){
      additions.forEach(([en,zh,group,price,stock,count,info,detail,color],idx)=>{
        s.products.push({en,zh,group,price,stock,count,info,detail,color,id:s.products.length,art:idx+9,live:true})
      })
      Object.assign(s,{expanded:true,reviews:[],coupons:[],claimed:false,history:[],bonus:[],member:false})
    }
    expire(s)
    return s
  }
  const day=()=>new Date().toDateString()
  function benefit(s,action){
    if(action==='claim'){
      check(!s.claimed);s.claimed=true
      s.coupons=[10,15,20,25,30].map(value=>({value,min:value*6}))
      return 100
    }
    check(['draw','checkin','member'].includes(action))
    check(action==='member'?!s.member:s[action]!==day())
    const n=action==='member'?100:action==='checkin'?20:[10,30,50,100][Math.floor(Math.random()*4)]
    s[action]=action==='member'?true:day()
    s.bonus.unshift({action,n,at:Date.now()})
    s.points+=n
    return n
  }
  function spend(s){
    const by={}
    s.orders.filter(o=>[1,2,3,4].includes(o.status)).forEach(o=>{
      const id=o.sample?1+o.id%7:0
      const a=by[id]||(by[id]={id,sum:0,count:0,ids:[]})
      a.sum+=o.total;a.count++;a.ids.push(o.id)
    })
    return Object.values(by).sort((a,b)=>b.sum-a.sum)
  }
  function rate(s,id,product,stars,body){
    const o=s.orders.find(x=>x.id===id)
    check(o && !o.sample && o.status===3 && o.lines.some(i=>i.id===product) &&
      !s.reviews.some(r=>r.order===id && r.product===product) && body.trim() && body.length<=160 &&
      Number.isInteger(stars) && stars>=1 && stars<=5)
    s.reviews.unshift({order:id,product,stars,body:body.trim(),at:Date.now()})
  }
  function expire(s,now=Date.now()){
    let count=0
    s.orders.filter(o=>o.status===7 && o.until<=now).forEach(o=>{move(s,o.id,'expire');count++})
    return count
  }
  const teamPrice=i=>Math.max(1,i.price-Math.round(i.price*.1))
  const campaign=i=>[12,15,16].includes(i.art)
  function quote(s,use=false,now=false,kind='single',useCoupon=true){
    const rows=now===false?s.cart:{[now]:1}
    const lines=Object.keys(rows).map(id=>({...s.products[id],qty:rows[id]}))
    const subtotal=lines.reduce((x,i)=>x+i.price*i.qty,0)
    const valid=!!lines.length && lines.every(i=>i.live && i.stock>=i.qty && i.qty>0 && Number.isInteger(i.qty)) &&
      (kind==='single'||(now!==false&&['group','join','fund'].includes(kind)&&
      (kind!=='fund'||campaign(lines[0]))))
    const deal=valid&&kind!=='single'?(kind==='fund'?Math.round(subtotal*.2):subtotal-teamPrice(lines[0])):0
    const bundle=lines.length>=2&&subtotal>=150?50:0
    const after=subtotal-deal-bundle
    const first=s.orders.some(o=>!o.sample && ![5,6].includes(o.status))?0:Math.min(10,Math.max(0,after-1))
    const offer=(s.coupons||[]).filter(c=>c.min<=after && !c.order).reduce((max,c)=>Math.max(max,c.value),0)
    const coupon=useCoupon?offer:0
    const due=after-first-coupon
    const credit=Math.min(Math.max(0,due-1),Math.max(0,Math.floor(s.points/100)))
    const discount=use?credit:0
    return {lines,valid,subtotal,first,credit,discount,total:due-discount,kind,deal,bundle,offer,coupon}
  }
  function checkout(s,use=false,now=false,note=0,address=0,kind='single',useCoupon=true){
    const bill=quote(s,use,now,kind,useCoupon)
    check(bill.valid)
    const order={...bill,id:1001+s.orders.length,status:0,note,address,at:Date.now(),earned:0,member:s.member}
    if(bill.coupon)s.coupons.find(c=>c.value===bill.coupon).order=order.id
    bill.lines.forEach(i=>s.products[i.id].stock-=i.qty)
    s.points-=bill.discount*100
    s.orders.unshift(order)
    if(now===false)s.cart={}
    return order.id
  }
  function move(s,id,act,reason=0){
    const o=s.orders.find(x=>x.id===id)
    const path={pay:[0,1],peer:[7,1],expire:[7,5],cancel:[0,6],ship:[1,2],receive:[2,3],refund:[1,2,3,4],approve:[4,5],deny:[4,-1]}[act]
    check(o && !o.sample && path && path.slice(0,-1).includes(o.status))
    if(act==='refund'){o.from=o.status;o.reason=reason}
    if(act==='pay'){
      o.paidAt=Date.now()
      if(o.kind==='group'){o.status=7;o.until=o.paidAt+86400000;return}
    }
    if(act==='peer'&&Date.now()>=o.until)return move(s,id,'expire')
    if(act==='receive'){o.earned=o.total*(o.note===1||o.member?2:1)+(o.kind==='fund'?50:0);s.points+=o.earned}
    if(act==='cancel'||act==='approve'||act==='expire'){
      if(o.coupon)delete s.coupons.find(c=>c.order===id).order
      s.points+=o.discount*100-o.earned
      o.lines.forEach(i=>s.products[i.id].stock+=i.qty)
    }
    o.status=act==='deny'?o.from:path[path.length-1]
  }
  function save(s,id,name,price,stock){
    name=name.trim()
    check(name && name.length<=40 && Number.isInteger(price) && price>0 && price<=99999 &&
      Number.isInteger(stock) && stock>=0 && stock<=99999)
    if(id===-1)s.products.push({id:s.products.length,art:8,live:true,group:4,en:name,zh:name,
      color:'#e5eaf9',price,stock,count:0,info:'Sample item',detail:'自定义样品'})
    else{
      const item=s.products[id]
      check(item)
      if(name!==item.zh && name!==item.en)item.en=item.zh=name
      Object.assign(item,{price,stock})
    }
  }
  function gift(s){check(s.points>=200);s.points-=200;s.gifts++}
  function stats(s,now=Date.now()){
    const paid=s.orders.filter(o=>[1,2,3,4].includes(o.status))
    const sales=paid.reduce((n,o)=>n+o.total,0)
    const trend=Array.from({length:7},(_,i)=>{
      const day=new Date(now)
      day.setDate(day.getDate()-6+i)
      const value=paid.filter(o=>new Date(o.paidAt||o.at).toDateString()===day.toDateString()).reduce((n,o)=>n+o.total,0)
      return {label:(day.getMonth()+1)+'/'+day.getDate(),value}
    })
    const top=Math.max(1,...trend.map(t=>t.value))
    trend.forEach(t=>t.pct=Math.round(100*t.value/top))
    return {sales,trend,paid:paid.length,low:s.products.filter(i=>i.stock<10 && i.live).length,
      ship:s.orders.filter(o=>o.status===1).length,refund:s.orders.filter(o=>o.status===4).length}
  }
  return {upgrade,expire,benefit,day,spend,teamPrice,rate,campaign,states,zhStates,groups,zhGroups,fresh,change,quote,checkout,move,save,gift,stats}
})()
if(typeof module!=='undefined')module.exports=Shop
