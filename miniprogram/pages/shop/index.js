const shop=require('../../store')
const mag=require('../../magazine')(shop,true)
const key='shiyang-v1'
Page({
  data:{
    tabs:['商城','购物袋','我的订单','我的','商家'],page:0,category:0,keyword:'',
    topic:0,topics:mag.topics,news:mag.news,help:mag.help,now:false,kind:'single',coupon:true,star:0,ratings:['★★★★★','★★★★','★★★','★★','★'],
    groups:shop.zhGroups,states:shop.zhStates,use:false,note:0,address:0,
    notes:['不备注','拾养加倍 · 双倍积分','请简化包装'],
    addresses:['家 · 示例市演示街 08 号','公司 · 示例市样品路 16 号'],
    reasons:['不想要了','商品拍错','包装破损'],filter:0,filters:['所有订单',...shop.zhStates],panel:0
  },
  onLoad(){
    this.s=shop.upgrade(wx.getStorageSync(key)||shop.fresh())
    this.refresh()
  },
  onShow(){
    if(this.timer)clearInterval(this.timer)
    this.tick()
    this.timer=setInterval(()=>this.tick(),1000)
  },
  tick(){
    if(shop.expire(this.s))this.commit()
    if(this.data.page===5){
      const end=new Date()
      end.setHours(24,0,0,0)
      this.setData({clock:mag.clock(+end)})
    }
    if(this.data.page===2||this.data.page===4){
      this.data.orders.forEach((o,i)=>{if(o.status===7)this.setData({['orders['+i+'].clock']:mag.clock(o.until)})})
    }
  },
  onHide(){clearInterval(this.timer)},
  onUnload(){clearInterval(this.timer)},
  refresh(){
    const s=this.s
    const d=this.data
    const visible=s.products.filter(i=>i.live && mag.matches(i,d.topic) && (!d.category||i.group===d.category) &&
      (i.zh+i.detail).toLowerCase().includes(d.keyword.toLowerCase())).map(i=>({...i,...mag.summary(s,i)}))
    const orders=s.orders.filter(o=>(d.page===4||!o.sample) && (!d.filter||o.status+1===d.filter))
    const selected=d.page===5?s.products[d.detail.id]:null
    const info=selected?mag.profile(s,selected):null
    const spend=shop.spend(s)
    this.setData({s,visible,orders,bill:shop.quote(s,d.use,d.now,d.kind,d.coupon),stats:shop.stats(s),spend,
      visited:s.history.map(id=>s.products[id]),favorites:s.saved.map(id=>s.products[id]),
      today:shop.day(),info,liked:selected?s.saved.includes(selected.id):false,
      used:(spend.find(x=>!x.id)||{}).sum||0,
      bag:Object.values(s.cart).reduce((x,y)=>x+y,0)})
  },
  pick(e){
    const field=e.currentTarget.dataset.field
    this.setData({[field]:field==='keyword'?e.detail.value:+e.detail.value})
    this.refresh()
  },
  go(page){
    this.setData({page,filter:0,now:false,kind:'single'})
    wx.pageScrollTo({scrollTop:0,duration:0})
  },
  commit(){
    wx.setStorageSync(key,this.s)
    this.refresh()
  },
  tap(e){
    const {act,id}=e.currentTarget.dataset
    const n=Number(id),s=this.s
    const toast=title=>wx.showToast({title,icon:'none'})
    try{
      switch(act){
        case 'page':this.go(n);break
        case 'category':this.setData({category:n});break
        case 'topic':this.setData({topic:n,category:0,keyword:''});break
        case 'detail':
          s.history=[n,...s.history.filter(k=>k!==n)].slice(0,8)
          this.setData({detail:s.products[n]});this.go(5);break
        case 'like':s.saved=s.saved.includes(n)?s.saved.filter(x=>x!==n):s.saved.concat(n);break
        case 'news':wx.showModal({title:mag.news[n].title,content:mag.news[n].body,showCancel:false});return
        case 'scroll':wx.pageScrollTo({selector:'#'+id,offsetTop:-55,duration:250});return
        case 'show':wx.previewImage({urls:['/art/scene'+n+'.png','/art/'+n+'.png']});return
        case 'claim':case 'checkin':case 'draw':case 'member':{
          const num=shop.benefit(s,act)
          toast(act==='claim'?'已领 100 元券包':'积分 +'+num);break
        }
        case 'single':case 'group':case 'join':case 'fund':
          this.go(1);this.setData({kind:act,now:n,coupon:true});break
        case 'coupon':this.setData({coupon:!this.data.coupon});break
        case 'review':
          this.setData({target:n,star:0,reviewId:e.currentTarget.dataset.product});this.go(7);break
        case 'help':this.go(8);break
        case 'receipt':{
          const o=s.orders.find(o=>o.id===n)
          wx.showModal({title:'模拟凭单 SY'+o.id,content:o.lines.map(i=>i.zh+' × '+i.qty).join('，')+' · ¥'+o.total+' · '+shop.zhStates[o.status],showCancel:false});return
        }
        case 'add':case 'less':
          shop.change(s,n,act==='add'?1:-1)
          if(this.data.page!==1)toast('已加入购物袋')
          break
        case 'use':this.setData({use:!this.data.use});break
        case 'place':
          shop.checkout(s,this.data.use,this.data.now,this.data.note,this.data.address,this.data.kind,this.data.coupon)
          this.setData({use:false,note:0,address:0})
          this.go(2);break
        case 'gift':shop.gift(s);toast('已兑换模拟收纳盒');break
        case 'panel':this.setData({panel:n,filter:0});break
        case 'refund':
          wx.showActionSheet({itemList:this.data.reasons,success:r=>{
            shop.move(s,n,'refund',r.tapIndex)
            this.commit()
          }})
          return
        case 'toggle':s.products[n].live=!s.products[n].live;break
        case 'edit':this.setData({editor:s.products[n]||{id:-1,zh:'',price:'',stock:0}});this.go(6);break
        case 'reset':
          wx.showModal({title:'重置本机演示？',content:'将清空模拟订单与更改。',success:r=>{
            if(r.confirm){this.s=shop.fresh();this.go(0);this.setData({keyword:'',category:0,use:false,topic:0,coupon:true});this.commit()}
          }})
          return
        default:shop.move(s,n,act);this.setData({filter:0});toast('订单已更新')
      }
      this.commit()
    }catch{toast('请检查库存或可用积分')}
  },
  post(e){
    try{
      const id=Number(this.data.reviewId)
      shop.rate(this.s,this.data.target,id,5-this.data.star,e.detail.value.body)
      this.setData({detail:this.s.products[id]});this.go(5);this.commit()
      wx.showToast({title:'评价已保存'})
    }catch{wx.showToast({title:'请填写评价，每单每款限一次',icon:'none'})}
  },
  save(e){
    const {name,price,stock}=e.detail.value
    try{
      if(stock==='')throw Error()
      shop.save(this.s,this.data.editor.id,name,+price,+stock)
      this.go(4);this.commit()
    }catch{wx.showToast({title:'请检查名称、价格和库存',icon:'none'})}
  }
})
