const shop=require('../../store')
const key='shiyang-v1'
Page({
  data:{
    tabs:['商城','购物袋','我的订单','积分','商家'],page:0,category:0,keyword:'',
    groups:shop.zhGroups,states:shop.zhStates,use:false,note:0,address:0,
    notes:['不备注','拾养加倍 · 双倍积分','请简化包装'],
    addresses:['家 · 示例市演示街 08 号','公司 · 示例市样品路 16 号'],
    reasons:['不想要了','商品拍错','包装破损'],filter:0,filters:['所有订单',...shop.zhStates],panel:0
  },
  onLoad(){
    this.s=wx.getStorageSync(key)||shop.fresh()
    this.refresh()
  },
  refresh(){
    const s=this.s
    const d=this.data
    const visible=s.products.filter(i=>i.live && (!d.category||i.group===d.category) &&
      (i.zh+i.detail).toLowerCase().includes(d.keyword.toLowerCase()))
    const orders=s.orders.filter(o=>(d.page===4||!o.sample) && (!d.filter||o.status+1===d.filter))
    this.setData({s,visible,orders,bill:shop.quote(s,d.use),stats:shop.stats(s),
      bag:Object.values(s.cart).reduce((x,y)=>x+y,0)})
  },
  pick(e){
    const field=e.currentTarget.dataset.field
    this.setData({[field]:field==='keyword'?e.detail.value:+e.detail.value})
    this.refresh()
  },
  go(page){
    this.setData({page,filter:0})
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
        case 'detail':this.setData({detail:s.products[n]});this.go(5);break
        case 'add':case 'less':
          shop.change(s,n,act==='add'?1:-1)
          if(this.data.page!==1)toast('已加入购物袋')
          break
        case 'use':this.setData({use:!this.data.use});break
        case 'place':
          shop.checkout(s,this.data.use,false,this.data.note,this.data.address)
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
            if(r.confirm){this.s=shop.fresh();this.go(0);this.setData({keyword:'',category:0,use:false});this.commit()}
          }})
          return
        default:shop.move(s,n,act);this.setData({filter:0});toast('订单已更新')
      }
      this.commit()
    }catch{toast('请检查库存或可用积分')}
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
