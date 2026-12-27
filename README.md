# Shiyang / 拾养商店

A shopper can place a simulated order, switch to the merchant dashboard to dispatch it, then confirm receipt and see the points balance change. A refund reverses sales, stock and points.

[Open the demo](https://loaff123.github.io/shiyang/) · [Merchant dashboard](https://loaff123.github.io/shiyang/#admin) · [中文版](https://loaff123.github.io/shiyang/?lang=zh)

## Try a round trip

1. Open Omega-3, add a bottle to the bag and check out. The first order saves ¥10. Choose the SHIYANG note for double points.
2. Place the demo order and simulate payment. In Merchant → Orders, mark it as shipped.
3. In Orders, confirm receipt. Check Account. Request a refund and approve it in Merchant → Orders.
4. Change prices, inventory and listings in Merchant → Products. Reset the demo from the footer.

The dashboard starts with 20 sample orders. Sales exclude unpaid, cancelled and refunded orders. Inventory is reserved at checkout. Points are earned at receipt and reversed after a refund, which can leave a negative balance if points have already been spent.

This portfolio uses fictional products, compositions, costs and addresses. There is no health advice, real checkout, login, tracking or payment processor. Both roles use the same local browser storage. Separate devices and the native app have independent data.

## Group shopping and promotions

[Try the Q10 detail page](https://loaff123.github.io/shiyang/#item-8). Start a two-person group, simulate payment and add a demo partner in Orders. The 24-hour deadline releases inventory, points and coupons on expiry. Joining an existing simulated group skips the wait. Crowdfunding is a pilot-order simulation with a 50-point receipt bonus.

The 16-product catalog includes mock activity, news, a price breakdown, sample reviews, a buyer gallery and a consumer notice. A delivered order allows one local review per product. Merchant → Customers ranks net spend and marks customers at ¥300. All counts, visuals, promotions and service responses are synthetic. Sharing a product URL shares no orders or personal data.

## Run locally

- Serve `docs/` as static files, for example with `python -m http.server 8080 --directory docs`. GitHub Pages serves this directory from main.
- Import `miniprogram/` into Weixin DevTools in Tourist Mode. The native Chinese client covers the purchase, loyalty and merchant workflows. The web client also supports product links, review filters, directory navigation and sorting.
- Run `node --test tests/shop.test.cjs` from the repository root with Node 22. No runtime package installation is required.
- After editing `docs/store.js`, `docs/magazine.js` or `docs/art/`, copy them into `miniprogram/` and run the tests. The optional illustration renderer in `tools/art.cjs` uses sharp 0.35.5 and Arial.

## 中文说明

[体验商城](https://loaff123.github.io/shiyang/?lang=zh) · [商家后台](https://loaff123.github.io/shiyang/?lang=zh#admin) · [手机扫码](docs/qr.png)

将鱼油加入购物袋，结算时选择「拾养加倍」并提交模拟订单。模拟付款后到「商家后台 → 订单处理」发货，再回「我的订单」确认收货。也可以申请退款，到后台同意后观察库存、销售额和积分变化。

后台含 20 笔示例订单。提交订单时预留库存，收货时发放积分。退款会撤销奖励，已花掉的积分可能让余额为负。顾客和商家共用当前浏览器的本地数据，页脚可以重置。

商品、配方、价格、地址和交易均为虚构，仅用于作品演示。微信开发者工具可用游客模式导入 `miniprogram/`。原生版和网页版数据独立，网页额外提供商品分享链接、评价筛选、分类侧栏和排序。

[直接试用辅酶 Q10 拼团](https://loaff123.github.io/shiyang/?lang=zh#item-8)。开团后模拟付款，在订单中模拟团友加入或超时。待成团时长为 24 小时，超时退回库存、优惠券与积分。也可以加入已有示例团。众筹商品收货额外获赠 50 分。

共 16 款虚构商品。销量、近期买家、买家秀、新闻、客服与活动均为演示数据。收货后每单每款商品可写一次本机评价。商家后台按累计净消费排序，300 元标记为高消费。
