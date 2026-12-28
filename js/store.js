/* Shared storefront behavior. Orders and cart are stored in this browser. */
(function () {
  const CART_KEY = 'sneakerzone-cart';
  const ORDER_KEY = 'sneakerzone-orders';
  const products = [
    { id: 'af1', brand: 'Nike', name: 'Nike Air Force 1 Low', price: 1990000, oldPrice: 2450000, rating: 4.8, reviews: 120, image: 'nike-air-force-1.png', discount: '-20%', sizes: [38,39,40,41,42,43] },
    { id: 'dunk', brand: 'Nike', name: 'Nike Dunk Low Retro', price: 2090000, oldPrice: 2450000, rating: 4.7, reviews: 98, image: 'nike-dunk-low.png', discount: '-15%', sizes: [38,39,40,41,42] },
    { id: 'ultra', brand: 'Adidas', name: 'Adidas Ultraboost 5.0', price: 2990000, oldPrice: 3990000, rating: 4.9, reviews: 210, image: 'adidas-ultraboost.png', discount: '-25%', sizes: [39,40,41,42,43] },
    { id: 'galaxy', brand: 'Adidas', name: 'Adidas Galaxy 6', price: 1890000, oldPrice: 2300000, rating: 4.6, reviews: 87, image: 'adidas-galaxy-6.png', discount: '-18%', sizes: [38,39,40,41,42,43] },
    { id: 'jordan', brand: 'Jordan', name: 'Air Jordan 1 Retro High', price: 3490000, oldPrice: 4490000, rating: 4.8, reviews: 176, image: 'air-jordan-1-high.png', discount: '-22%', sizes: [39,40,41,42] },
    { id: 'puma', brand: 'Puma', name: 'Puma RS-X', price: 2190000, oldPrice: 2490000, rating: 4.5, reviews: 64, image: 'puma-rsx.png', discount: '-12%', sizes: [38,39,40,41,42,43] }
  ];
  const money = n => new Intl.NumberFormat('vi-VN').format(n) + ' \u20ab';
  const read = key => { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch (_) { return []; } };
  const readCart = () => read(CART_KEY);
  function writeCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartCount(); }
  function updateCartCount() {
    const count = readCart().reduce((sum, row) => sum + Number(row.qty || 0), 0);
    document.querySelectorAll('[data-cart-count]').forEach(el => el.textContent = count);
  }
  function toast(message) {
    let el = document.querySelector('.store-toast');
    if (!el) { el = document.createElement('div'); el.className = 'store-toast'; document.body.appendChild(el); }
    el.textContent = message; el.classList.add('show'); clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove('show'), 2400);
  }
  function addToCart(id, size) {
    const product = products.find(p => p.id === id); if (!product) return;
    const chosenSize = Number(size || product.sizes[0]);
    const cart = readCart(), row = cart.find(x => x.id === id && Number(x.size) === chosenSize);
    if (row) row.qty += 1; else cart.push({ id, size: chosenSize, qty: 1 });
    writeCart(cart); toast('\u0110\u00e3 th\u00eam v\u00e0o gi\u1ecf h\u00e0ng: ' + product.name + ' / ' + chosenSize);
  }
  function cartTotal(cart) {
    return cart.reduce((sum, row) => { const p = products.find(x => x.id === row.id); return sum + (p ? p.price * row.qty : 0); }, 0);
  }
  function renderCart(panel) {
    const cart = readCart();
    panel.innerHTML = '<div class="cart-head"><h2>Gi&#7887; h&#224;ng (' + cart.reduce((s,x)=>s+x.qty,0) + ')</h2><button type="button" data-close-cart aria-label="&#272;&#243;ng">&times;</button></div>' +
      (cart.length ? '<div class="cart-rows">' + cart.map(row => {
        const p = products.find(x => x.id === row.id); if (!p) return '';
        return '<div class="cart-row"><img src="images/'+p.image+'" alt="'+p.name+'"><div class="cart-row-info"><b>'+p.name+'</b><small>Size '+row.size+' &middot; '+money(p.price)+'</small><div class="qty-controls"><button type="button" data-qty="-1" data-id="'+p.id+'" data-size="'+row.size+'" aria-label="Gi&#7843;m s&#7889; l&#432;&#7907;ng">&minus;</button><span>'+row.qty+'</span><button type="button" data-qty="1" data-id="'+p.id+'" data-size="'+row.size+'" aria-label="T&#259;ng s&#7889; l&#432;&#7907;ng">+</button><button type="button" data-remove data-id="'+p.id+'" data-size="'+row.size+'">X&#243;a</button></div></div></div>';
      }).join('') + '</div><div class="cart-total"><span>T&#7893;ng c&#7897;ng</span><b>'+money(cartTotal(cart))+'</b></div><button class="checkout-start" type="button">Ti&#7871;n h&#224;nh &#273;&#7863;t h&#224;ng</button><button class="cart-clear" type="button">X&#243;a gi&#7887; h&#224;ng</button><button class="orders-link" type="button">Xem &#273;&#417;n h&#224;ng &#273;&#227; l&#432;u</button>' : '<p class="cart-empty">Gi&#7887; h&#224;ng &#273;ang tr&#7889;ng.</p><button class="orders-link" type="button">Xem &#273;&#417;n h&#224;ng &#273;&#227; l&#432;u</button>');
    panel.classList.add('open');
  }
  function openCart() {
    let panel = document.querySelector('.cart-panel');
    if (!panel) { panel = document.createElement('section'); panel.className = 'cart-panel'; panel.setAttribute('aria-label', 'Gi\u1ecf h\u00e0ng'); document.body.appendChild(panel); }
    renderCart(panel);
    panel.onclick = e => {
      const button = e.target.closest('button'); if (!button) return;
      if (button.matches('[data-close-cart]')) panel.classList.remove('open');
      if (button.matches('[data-back-cart]')) { renderCart(panel); return; }
      if (button.matches('[data-remove]')) writeCart(readCart().filter(x => !(x.id === button.dataset.id && Number(x.size) === Number(button.dataset.size))));
      if (button.matches('[data-qty]')) {
        const cart = readCart(), row = cart.find(x => x.id === button.dataset.id && Number(x.size) === Number(button.dataset.size));
        if (row) row.qty += Number(button.dataset.qty);
        writeCart(cart.filter(x => x.qty > 0));
      }
      if (button.matches('.cart-clear')) writeCart([]);
      if (button.matches('.orders-link')) { renderOrders(panel); return; }
      if (button.matches('.checkout-start')) { renderCheckout(panel); return; }
      if (!button.matches('[data-close-cart]')) renderCart(panel);
    };
  }
  function renderOrders(panel) {
    const orders = read(ORDER_KEY).slice().reverse();
    panel.innerHTML = '<div class="cart-head"><h2>&#272;&#417;n h&#224;ng &#273;&#227; l&#432;u</h2><button type="button" data-back-cart aria-label="Quay l&#7841;i">&larr;</button></div>' +
      (orders.length ? orders.map(order => '<article class="saved-order"><b>'+order.number+'</b><span>'+new Date(order.createdAt).toLocaleString('vi-VN')+'</span><span>'+order.items.reduce((n,x)=>n+x.qty,0)+' s&#7843;n ph&#7849;m &middot; '+money(order.total)+'</span></article>').join('') : '<p class="cart-empty">Ch&#432;a c&#243; &#273;&#417;n h&#224;ng n&#224;o tr&#234;n thi&#7871;t b&#7883; n&#224;y.</p>');
    panel.querySelector('[data-back-cart]').onclick = () => renderCart(panel);
  }
  function renderCheckout(panel) {
    const cart = readCart();
    if (!cart.length) { renderCart(panel); return; }
    panel.innerHTML = '<div class="cart-head"><h2>Th&#244;ng tin &#273;&#7863;t h&#224;ng</h2><button type="button" data-back-cart aria-label="Quay l&#7841;i">&larr;</button></div>' +
      '<form class="checkout-form"><label>H&#7885; v&#224; t&#234;n<input name="customer" autocomplete="name" required></label><label>S&#7889; &#273;i&#7879;n tho&#7841;i<input name="phone" type="tel" autocomplete="tel" required pattern="[0-9+() .-]{8,16}"></label><label>&#272;&#7883;a ch&#7881; giao h&#224;ng<textarea name="address" autocomplete="street-address" required></textarea></label><label>Ph&#432;&#417;ng th&#7913;c thanh to&#225;n<select name="payment"><option value="cod">Thanh to&#225;n khi nh&#7853;n h&#224;ng</option></select></label><label>Ghi ch&#250; (kh&#244;ng b&#7855;t bu&#7897;c)<textarea name="note"></textarea></label><div class="checkout-total">T&#7893;ng thanh to&#225;n <b>'+money(cartTotal(cart))+'</b></div><p class="demo-note">B&#7843;n th&#7917; nghi&#7879;m: &#273;&#417;n h&#224;ng s&#7869; &#273;&#432;&#7907;c l&#432;u tr&#234;n thi&#7871;t b&#7883; n&#224;y.</p><button class="checkout-submit" type="submit">X&#225;c nh&#7853;n &#273;&#7863;t h&#224;ng</button></form>';
    panel.querySelector('[data-back-cart]').onclick = () => renderCart(panel);
    panel.querySelector('form').onsubmit = event => {
      event.preventDefault();
      const order = { number: 'SZ-' + Date.now().toString().slice(-8), createdAt: new Date().toISOString(), customer: Object.fromEntries(new FormData(event.currentTarget)), items: cart, total: cartTotal(cart) };
      const orders = read(ORDER_KEY); orders.push(order); localStorage.setItem(ORDER_KEY, JSON.stringify(orders)); writeCart([]);
      panel.innerHTML = '<div class="order-success"><div class="success-mark">&#10003;</div><h2>&#272;&#7863;t h&#224;ng th&#224;nh c&#244;ng!</h2><p>M&#227; &#273;&#417;n: <b>'+order.number+'</b></p><p>Th&#244;ng tin &#273;&#417;n h&#224;ng &#273;&#227; &#273;&#432;&#7907;c l&#432;u tr&#234;n thi&#7871;t b&#7883; n&#224;y.</p><button type="button" data-close-cart>Ti&#7871;p t&#7909;c mua s&#7855;m</button></div>';
    };
  }
  function productCard(p) {
    return '<article class="card"><span class="badge">'+p.discount+'</span><img src="images/'+p.image+'" alt="'+p.name+'"><h3>'+p.name+'</h3><div class="price">'+money(p.price)+' <s>'+money(p.oldPrice)+'</s></div><div class="rate">'+p.rating+' ('+p.reviews+' &#273;&#225;nh gi&#225;)</div><div class="buy-row"><select class="product-size" aria-label="Ch&#7885;n size gi&#224;y">'+p.sizes.map(s=>'<option value="'+s+'">Size '+s+'</option>').join('')+'</select><button class="cart" type="button" data-add="'+p.id+'" aria-label="Th&#234;m '+p.name+' v&#224;o gi&#7887; h&#224;ng"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11h11.6L21 8H6"/><circle cx="9" cy="19" r="1.5"/><circle cx="18" cy="19" r="1.5"/></svg></button></div></article>';
  }
  function setupHeader() {
    const tools = document.querySelector('.tools'); if (!tools) return;
    const icons = tools.querySelectorAll(':scope > svg');
    if (icons.length > 1) {
      const ordersButton = document.createElement('button'); ordersButton.type='button'; ordersButton.className='store-account-button'; ordersButton.setAttribute('aria-label','Xem \u0111\u01a1n h\u00e0ng \u0111\u00e3 l\u01b0u'); ordersButton.title='Xem \u0111\u01a1n h\u00e0ng \u0111\u00e3 l\u01b0u'; ordersButton.innerHTML=icons[0].outerHTML; icons[0].replaceWith(ordersButton); ordersButton.onclick=()=>{openCart();renderOrders(document.querySelector('.cart-panel'));};
      const button = document.createElement('button'); button.type='button'; button.className='store-cart-button'; button.setAttribute('aria-label','Mở giỏ hàng'); button.innerHTML=icons[1].outerHTML+'<span data-cart-count>0</span>'; icons[1].replaceWith(button); button.onclick=openCart;
    }
    const input = tools.querySelector('.search input');
    if (input) {
      input.value = new URLSearchParams(location.search).get('q') || '';
      const search = () => { const q=input.value.trim(); location.href='san-pham.html'+(q?'?q='+encodeURIComponent(q):''); };
      input.addEventListener('keydown', e => { if(e.key==='Enter') search(); });
      const icon = tools.querySelector('.search svg'); if (icon) { icon.setAttribute('role','button'); icon.setAttribute('aria-label','T\u00ecm ki\u1ebfm'); icon.addEventListener('click',search); }
    }
    updateCartCount();
  }
  function setupProducts() {
    const list=document.getElementById('list'), filter=document.querySelector('.filter'); if (!list || !filter) return;
    const params=new URLSearchParams(location.search), search=(params.get('q')||'').toLocaleLowerCase('vi');
    const sort=document.querySelector('main .bar select'), bar=document.querySelector('main .bar span');
    let page=1, selectedSize=null;
    function render() {
      let rows=products.filter(p=>!search || (p.name+' '+p.brand).toLocaleLowerCase('vi').includes(search));
      const brands=[...filter.querySelectorAll('input[type=checkbox]')].filter(x=>x.checked).map(x=>x.parentElement.textContent.trim());
      if(brands.length) rows=rows.filter(p=>brands.includes(p.brand));
      const price=filter.querySelector('input[name=gia]:checked'), priceIndex=price?[...filter.querySelectorAll('input[name=gia]')].indexOf(price):0;
      if(priceIndex===1) rows=rows.filter(p=>p.price<1500000);
      if(priceIndex===2) rows=rows.filter(p=>p.price>=1500000&&p.price<=3000000);
      if(priceIndex===3) rows=rows.filter(p=>p.price>3000000);
      if(selectedSize) rows=rows.filter(p=>p.sizes.includes(selectedSize));
      if(sort && sort.selectedIndex===1) rows.sort((a,b)=>a.price-b.price);
      if(sort && sort.selectedIndex===2) rows.sort((a,b)=>b.price-a.price);
      if(sort && sort.selectedIndex===3) rows.sort((a,b)=>b.rating-a.rating);
      const pages=Math.max(1,Math.ceil(rows.length/6)); page=Math.min(page,pages);
      const visible=rows.slice((page-1)*6,page*6);
      list.innerHTML=visible.length?visible.map(productCard).join(''):'<p class="no-results">Kh&#244;ng t&#236;m th&#7845;y s&#7843;n ph&#7849;m ph&#249; h&#7907;p.</p>';
      list.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>addToCart(b.dataset.add,b.closest('.card').querySelector('.product-size').value));
      if(bar) bar.textContent='Hi\u1ec3n th\u1ecb '+visible.length+' tr\u00ean '+rows.length+' s\u1ea3n ph\u1ea9m'+(search?' cho "'+params.get('q')+'"':'');
      const pager=document.getElementById('pager');
      if(pager){pager.innerHTML=Array.from({length:pages},(_,i)=>'<button type="button" class="'+(i+1===page?'on':'')+'" data-page="'+(i+1)+'">'+(i+1)+'</button>').join('');pager.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>{page=Number(b.dataset.page);render();});}
    }
    filter.querySelectorAll('input[type=checkbox],input[name=gia]').forEach(el=>el.addEventListener('change',()=>{page=1;render();}));
    filter.querySelectorAll('#sizes button').forEach(b=>b.onclick=()=>{const next=Number(b.textContent);selectedSize=selectedSize===next?null:next;filter.querySelectorAll('#sizes button').forEach(x=>x.classList.toggle('on',Number(x.textContent)===selectedSize));page=1;render();});
    if(sort) sort.addEventListener('change',render);
    const apply=filter.querySelector('.apply'); if(apply) apply.onclick=()=>{page=1;render();toast('\u0110\u00e3 \u00e1p d\u1ee5ng b\u1ed9 l\u1ecdc');}; render();
  }
  window.SneakerZone={products,addToCart,openCart,readOrders:()=>read(ORDER_KEY)};
  document.addEventListener('DOMContentLoaded',()=>{
    const style=document.createElement('style'); style.textContent='.store-account-button,.store-cart-button{position:relative;border:0;background:transparent;cursor:pointer;padding:4px}.store-cart-button svg,.store-account-button svg{width:20px;height:20px;stroke:#14141f;fill:none;stroke-width:2}.store-cart-button span{position:absolute;right:-5px;top:-5px;min-width:17px;height:17px;padding:0 4px;border-radius:10px;background:#e0202b;color:#fff;font:700 10px/17px Inter,sans-serif}.cart-panel{display:none;position:fixed;z-index:1000;right:0;top:0;width:min(420px,100vw);height:100vh;background:#fff;box-shadow:0 0 0 100vmax #0006;padding:20px;overflow:auto}.cart-panel.open{display:block}.cart-head{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #eee;padding-bottom:14px}.cart-head h2{font-size:20px}.cart-head button{font-size:26px;background:none;border:0;cursor:pointer}.cart-empty{padding:28px 0;color:#666}.cart-row{display:flex;gap:12px;padding:14px 0;border-bottom:1px solid #eee}.cart-row img{width:70px;height:64px;object-fit:contain}.cart-row-info{flex:1}.cart-row small{display:block;margin-top:6px;color:#666}.qty-controls{display:flex;align-items:center;gap:10px;margin-top:9px}.qty-controls button{border:1px solid #ddd;background:#fff;border-radius:4px;cursor:pointer;padding:3px 8px}.qty-controls button[data-remove]{margin-left:auto;color:#d21f2a;border:0}.cart-total,.checkout-total{display:flex;justify-content:space-between;padding:20px 0}.checkout-start,.checkout-submit,.order-success button{width:100%;border:0;border-radius:7px;background:#e0202b;color:#fff;padding:12px;font-weight:700;cursor:pointer}.cart-clear,.orders-link{display:block;margin:12px auto;border:0;background:none;color:#777;cursor:pointer}.saved-order{display:grid;gap:6px;padding:14px 0;border-bottom:1px solid #eee}.saved-order span{font-size:13px;color:#666}.checkout-form label{display:block;margin:14px 0;font-size:13px;font-weight:600}.checkout-form input,.checkout-form textarea,.checkout-form select{display:block;width:100%;margin-top:6px;padding:10px;border:1px solid #ddd;border-radius:6px;font:inherit}.checkout-form textarea{min-height:70px;resize:vertical}.checkout-total{border-top:1px solid #eee}.demo-note{font-size:12px;color:#777;margin-bottom:12px}.order-success{text-align:center;padding:56px 8px}.order-success p{line-height:1.6;color:#555}.success-mark{width:54px;height:54px;margin:0 auto 16px;border-radius:50%;background:#e8f6ec;color:#16803b;font-size:30px;line-height:54px}.store-toast{position:fixed;z-index:1100;bottom:22px;left:50%;transform:translate(-50%,20px);opacity:0;background:#14141f;color:#fff;padding:12px 18px;border-radius:8px;transition:.2s;pointer-events:none}.store-toast.show{opacity:1;transform:translate(-50%,0)}.no-results{padding:20px;color:#666}.buy-row{display:flex;align-items:center;justify-content:space-between;margin-top:8px}.product-size{border:1px solid #ddd;border-radius:5px;padding:5px;background:#fff}.card{height:auto;min-height:255px;padding-bottom:14px}.card .cart{position:static;width:32px;height:30px;color:#fff;font-size:20px}.card img{height:135px;object-fit:contain}.card h3{min-height:32px}.form-status{margin-top:12px;color:#16803b;font-weight:600}.search{flex:1}.search svg{cursor:pointer}@media(max-width:900px){.tools{width:100%;order:4}.search{display:flex;flex:1}}'; document.head.appendChild(style);
    setupHeader();setupProducts();
  });
})();
