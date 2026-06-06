/* ============================================================
   PlayBeat Digital — shared.js
   All shared data, state, and interactive logic for all pages
   ============================================================ */

'use strict';

/* ─── PRODUCT DATA ────────────────────────────────────────── */
const products = {
  trending: [
    { name:'PS Plus Essential 12M', cat:'Gaming Sub', price:'$59', old:'$79', icon:'🎮', badge:'sale' },
    { name:'ChatGPT Plus 1M', cat:'AI Assistant', price:'$20', icon:'🤖', badge:'hot' },
    { name:'Valorant Elderflame Bundle', cat:'Skin Pack', price:'$89', icon:'🔥', badge:'hot' },
    { name:'Adobe CC All Apps 1M', cat:'Creative Suite', price:'$54', icon:'🎨', badge:'' },
    { name:'Netflix Premium 1M', cat:'Streaming', price:'$14', icon:'📺', badge:'hot' },
    { name:'Minecraft Java+Bedrock', cat:'Game', price:'$29', icon:'🧱', badge:'new' },
    { name:'Midjourney Basic 1M', cat:'AI Image Gen', price:'$10', icon:'🖼️', badge:'hot' },
    { name:'Xbox Game Pass 1M', cat:'Gaming Sub', price:'$14', icon:'🟢', badge:'' },
  ],
  bestvalue: [
    { name:'Spotify Premium 12M', cat:'Music Streaming', price:'$89', old:'$119', icon:'🎵', badge:'sale' },
    { name:'Disney+ Bundle 12M', cat:'Streaming', price:'$99', old:'$155', icon:'✨', badge:'sale' },
    { name:'Duolingo Super 1Y', cat:'Education', price:'$39', old:'$84', icon:'🦜', badge:'sale' },
    { name:'PS Plus Extra 12M', cat:'Gaming Sub', price:'$99', old:'$134', icon:'🎮', badge:'sale' },
    { name:'NordVPN 2Y', cat:'VPN', price:'$59', old:'$286', icon:'🛡️', badge:'sale' },
    { name:'Canva Pro 1Y', cat:'Design Tool', price:'$99', old:'$169', icon:'🎨', badge:'sale' },
  ],
  games: [
    { name:'The Blackened Realm — Ult. Ed.', cat:'Action RPG', price:'$59', icon:'🏆', badge:'hot' },
    { name:'Stellar Command: Deep Space', cat:'Space Strategy', price:'$29', icon:'🚀', badge:'' },
    { name:'Minecraft Java+Bedrock', cat:'Sandbox', price:'$29', icon:'🧱', badge:'new' },
    { name:'Elden Ring', cat:'Action RPG', price:'$39', icon:'⚔️', badge:'' },
    { name:'Cyberpunk 2077 + DLC', cat:'RPG', price:'$49', old:'$69', icon:'🌆', badge:'sale' },
    { name:'Red Dead Redemption 2', cat:'Open World', price:'$29', old:'$59', icon:'🤠', badge:'sale' },
    { name:'Baldur\'s Gate 3', cat:'RPG', price:'$59', icon:'🧙', badge:'new' },
    { name:'Stardew Valley', cat:'Indie / Sim', price:'$14', icon:'🌾', badge:'' },
    { name:'Hollow Knight', cat:'Metroidvania', price:'$14', icon:'🦋', badge:'' },
    { name:'Hades II Early Access', cat:'Roguelike', price:'$24', icon:'🔱', badge:'new' },
    { name:'FIFA 25', cat:'Sports', price:'$49', old:'$69', icon:'⚽', badge:'sale' },
    { name:'Counter-Strike 2 Prime', cat:'FPS', price:'$14', icon:'🎯', badge:'' },
  ],
  giftcards: [
    { name:'PlayStation $25 Gift Card', cat:'PlayStation', price:'$25', icon:'🎮', badge:'' },
    { name:'PlayStation $50 Gift Card', cat:'PlayStation', price:'$50', icon:'🎮', badge:'hot' },
    { name:'Xbox $25 Gift Card', cat:'Xbox', price:'$25', icon:'🟢', badge:'' },
    { name:'Xbox $50 Gift Card', cat:'Xbox', price:'$50', icon:'🟢', badge:'' },
    { name:'Steam $20 Wallet', cat:'Steam', price:'$20', icon:'🎁', badge:'hot' },
    { name:'Steam $50 Wallet', cat:'Steam', price:'$50', icon:'🎁', badge:'' },
    { name:'Google Play $25', cat:'Google Play', price:'$25', icon:'▶️', badge:'' },
    { name:'Apple $25 Gift Card', cat:'Apple', price:'$25', icon:'🍎', badge:'new' },
    { name:'Amazon $25 Gift Card', cat:'Amazon', price:'$25', icon:'📦', badge:'' },
    { name:'Nintendo eShop $20', cat:'Nintendo', price:'$20', icon:'🍄', badge:'new' },
    { name:'Roblox 2200 Robux', cat:'Roblox', price:'$19', icon:'🧱', badge:'hot' },
    { name:'Valorant 1000 VP', cat:'Valorant', price:'$9', icon:'🎯', badge:'' },
  ],
  softwares: [
    { name:'Windows 11 Pro Key', cat:'OS License', price:'$19', old:'$199', icon:'💻', badge:'sale' },
    { name:'Office 365 Personal 1Y', cat:'Productivity', price:'$39', old:'$69', icon:'📊', badge:'sale' },
    { name:'Adobe Photoshop 1M', cat:'Design', price:'$22', icon:'🖼️', badge:'' },
    { name:'Adobe Illustrator 1M', cat:'Design', price:'$22', icon:'✏️', badge:'' },
    { name:'Malwarebytes Premium 1Y', cat:'Security', price:'$29', old:'$40', icon:'🛡️', badge:'sale' },
    { name:'NordVPN 1Y', cat:'VPN', price:'$39', old:'$71', icon:'🔒', badge:'sale' },
    { name:'WinRAR License', cat:'Utility', price:'$4', icon:'📦', badge:'' },
    { name:'Kaspersky Total Security', cat:'Antivirus', price:'$24', old:'$49', icon:'🔰', badge:'sale' },
    { name:'Notion Plus 1M', cat:'Productivity', price:'$8', icon:'📝', badge:'new' },
    { name:'1Password Individual 1Y', cat:'Password Manager', price:'$35', old:'$36', icon:'🗝️', badge:'' },
  ],
  aitools: [
    { name:'ChatGPT Plus 1M', cat:'AI Assistant', price:'$20', icon:'🤖', badge:'hot' },
    { name:'ChatGPT Plus 3M', cat:'AI Assistant', price:'$54', old:'$60', icon:'🤖', badge:'sale' },
    { name:'Midjourney Basic 1M', cat:'AI Image Gen', price:'$10', icon:'🎨', badge:'hot' },
    { name:'Midjourney Pro 1M', cat:'AI Image Gen', price:'$60', icon:'🎨', badge:'' },
    { name:'Claude Pro 1M', cat:'AI Assistant', price:'$20', icon:'🧠', badge:'new' },
    { name:'Runway Gen-3 500 Credits', cat:'AI Video', price:'$40', icon:'🎬', badge:'new' },
    { name:'ElevenLabs Creator 1M', cat:'AI Voice', price:'$22', icon:'🎙️', badge:'' },
    { name:'Perplexity Pro 1M', cat:'AI Search', price:'$20', icon:'🔍', badge:'hot' },
    { name:'Sora Access (OpenAI)', cat:'AI Video Gen', price:'$20', icon:'🎥', badge:'new' },
    { name:'Gemini Advanced 1M', cat:'AI Assistant', price:'$20', icon:'💎', badge:'new' },
    { name:'Pika Pro 700 Credits', cat:'AI Video', price:'$35', icon:'✨', badge:'' },
    { name:'DALL·E 3 115 Credits', cat:'AI Image Gen', price:'$15', icon:'🖼️', badge:'' },
  ],
  gameitems: [
    { name:'Valorant Elderflame Bundle', cat:'Skin Pack', price:'$89', icon:'🔥', badge:'hot' },
    { name:'Fortnite Emote Pack x5', cat:'Emotes', price:'$12', icon:'💃', badge:'sale' },
    { name:'CS2 Dragon Lore AWP', cat:'Weapon Skin', price:'$299', icon:'🐉', badge:'rare' },
    { name:'PUBG Vehicle Skin Set', cat:'Cosmetics', price:'$25', icon:'🚗', badge:'' },
    { name:'Dota 2 Arcana Set', cat:'Character', price:'$34', icon:'⚡', badge:'hot' },
    { name:'GTA V Shark Card $8M', cat:'Currency', price:'$99', old:'$119', icon:'🦈', badge:'sale' },
    { name:'Apex Legends Heirloom', cat:'Melee Skin', price:'$160', icon:'🗡️', badge:'rare' },
    { name:'Fortnite 2800 V-Bucks', cat:'Currency', price:'$19', icon:'⚡', badge:'hot' },
    { name:'Warzone Tracer Pack', cat:'Operator Bundle', price:'$19', icon:'🎖️', badge:'' },
    { name:'Minecraft Character Pack', cat:'Cosmetics', price:'$8', icon:'🧱', badge:'new' },
  ],
  accounts: [
    { name:'Netflix Premium Account', cat:'Streaming', price:'$14', icon:'📺', badge:'hot' },
    { name:'Spotify Premium Account', cat:'Music', price:'$9', icon:'🎵', badge:'' },
    { name:'YouTube Premium Account', cat:'Video', price:'$12', icon:'▶️', badge:'new' },
    { name:'Crunchyroll Premium', cat:'Anime', price:'$8', icon:'🎌', badge:'' },
    { name:'Disney+ Account 1M', cat:'Streaming', price:'$7', icon:'✨', badge:'sale' },
    { name:'Duolingo Super 1Y', cat:'Education', price:'$39', old:'$84', icon:'🦜', badge:'sale' },
    { name:'Canva Pro 1M', cat:'Design', price:'$12', icon:'🎨', badge:'' },
    { name:'Grammarly Premium 1M', cat:'Writing Tool', price:'$12', old:'$30', icon:'✍️', badge:'sale' },
  ],
  subs: [
    { name:'PS Plus Essential 1M', cat:'Gaming', price:'$9', icon:'🎮', badge:'' },
    { name:'PS Plus Essential 12M', cat:'Gaming', price:'$59', old:'$79', icon:'🎮', badge:'sale' },
    { name:'Xbox Game Pass 1M', cat:'Gaming', price:'$14', icon:'🎮', badge:'' },
    { name:'Nintendo Online 12M', cat:'Gaming', price:'$19', icon:'🍄', badge:'new' },
    { name:'Adobe CC All Apps 1M', cat:'Creative', price:'$54', icon:'🎨', badge:'' },
    { name:'Disney+ Bundle 1M', cat:'Streaming', price:'$13', icon:'✨', badge:'sale' },
    { name:'NordVPN 1Y', cat:'Security', price:'$39', old:'$71', icon:'🛡️', badge:'sale' },
    { name:'Notion Plus 1M', cat:'Productivity', price:'$8', icon:'📝', badge:'new' },
  ],
  topupPlatforms: [
    { name:'Valorant', icon:'🎯', hint:'VP Points' },
    { name:'Fortnite', icon:'⚡', hint:'V-Bucks' },
    { name:'PUBG', icon:'🎒', hint:'UC Cash' },
    { name:'Free Fire', icon:'🔫', hint:'Diamonds' },
    { name:'Mobile Legends', icon:'🏆', hint:'Diamonds' },
    { name:'Roblox', icon:'🧱', hint:'Robux' },
    { name:'Genshin Impact', icon:'🌟', hint:'Genesis Crystals' },
    { name:'League of Legends', icon:'⚔️', hint:'RP' },
    { name:'Steam', icon:'🎁', hint:'Wallet Funds' },
    { name:'PSN', icon:'🎮', hint:'PSN Credits' },
    { name:'Xbox', icon:'🟢', hint:'Microsoft Points' },
    { name:'Nintendo', icon:'🍄', hint:'eShop Funds' },
  ],
  brands: ['PlayStation','Xbox','Steam','Nintendo','Epic Games','Activision','EA','Ubisoft','Bethesda','Riot Games','Valve','Blizzard','Rockstar','CD Projekt','Naughty Dog'],
};

/* ─── RENDER HELPERS ─────────────────────────────────────── */
function productCard(p) {
  const badge = p.badge ? `<div class="badge-${p.badge==='rare'?'hot':p.badge}">${p.badge.toUpperCase()}</div>` : '';
  const oldPrice = p.old ? `<div class="product-old">${p.old}</div>` : '';
  const pJson = JSON.stringify(p).replace(/'/g,"\\'");
  return `
    <div class="product-card" data-name="${p.name}">
      <div class="product-card-img">${badge}${p.icon}
        <button onclick='toggleWishlist(${JSON.stringify(p)})' class="wish-btn"
          title="Add to Wishlist"
          style="position:absolute;top:10px;right:10px;background:rgba(0,0,0,.6);border:1px solid #333;
                 border-radius:4px;color:#888;cursor:pointer;font-size:16px;padding:4px 8px;
                 transition:all .2s;line-height:1"
          onmouseover="this.style.color='#c88';this.style.borderColor='#c55'"
          onmouseout="this.style.color='#888';this.style.borderColor='#333'">♡</button>
      </div>
      <div class="product-card-body">
        <div class="product-name">${p.name}</div>
        <div class="product-cat">${p.cat}</div>
        <div class="product-price-row">
          <div><div class="product-price">${p.price}</div>${oldPrice}</div>
          <button class="btn-buy" onclick='openCheckout(${JSON.stringify(p)})'>Buy</button>
        </div>
      </div>
    </div>`;
}

function renderGrid(id, arr) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = arr.map(productCard).join('');
}

/* ─── AUTH STATE ─────────────────────────────────────────── */
let currentUser = null;
const users = {};
const wishlist = [];
const orders = [];
let pendingAction = null;

/* ─── MODAL SYSTEM ───────────────────────────────────────── */
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
  if (id === 'checkoutModal') {
    const f = document.getElementById('checkoutForm');
    const s = document.getElementById('checkoutSuccess');
    if (f) f.style.display = 'block';
    if (s) s.style.display = 'none';
    ['coCard','coExp','coCvv','coCardName'].forEach(fid => {
      const el = document.getElementById(fid);
      if (el) el.value = '';
    });
  }
}
function switchModal(from, to) {
  closeModal(from);
  setTimeout(() => openModal(to), 120);
}
document.addEventListener('click', e => {
  ['signinModal','signupModal','checkoutModal'].forEach(id => {
    const el = document.getElementById(id);
    if (el && e.target === el) closeModal(id);
  });
});

/* ─── SIGN IN ─────────────────────────────────────────────── */
function doSignIn() {
  const email = document.getElementById('siEmail').value.trim();
  const pass  = document.getElementById('siPass').value;
  const err   = document.getElementById('siError');
  const suc   = document.getElementById('signinSuccess');
  err.style.display = 'none'; suc.style.display = 'none';
  if (!email || !pass) { err.textContent='Please fill in all fields.'; err.style.display='block'; return; }
  const user = users[email];
  if (!user || user.pass !== pass) { err.textContent='Invalid email or password.'; err.style.display='block'; return; }
  loginUser(user);
  suc.style.display = 'block';
  setTimeout(() => {
    closeModal('signinModal');
    if (pendingAction) { pendingAction(); pendingAction = null; }
  }, 900);
}

/* ─── SIGN UP ─────────────────────────────────────────────── */
function doSignUp() {
  const first = document.getElementById('suFirst').value.trim();
  const last  = document.getElementById('suLast').value.trim();
  const email = document.getElementById('suEmail').value.trim();
  const pass  = document.getElementById('suPass').value;
  const terms = document.getElementById('suTerms').checked;
  const err   = document.getElementById('suError');
  const suc   = document.getElementById('signupSuccess');
  err.style.display = 'none'; suc.style.display = 'none';
  if (!first || !last || !email || pass.length < 6) { err.textContent='Please fill all fields (password min 6 chars).'; err.style.display='block'; return; }
  if (!terms) { err.textContent='Please accept the terms to continue.'; err.style.display='block'; return; }
  if (users[email]) { err.textContent='An account with this email already exists.'; err.style.display='block'; return; }
  const user = { first, last, email, pass };
  users[email] = user;
  loginUser(user);
  suc.style.display = 'block';
  setTimeout(() => {
    closeModal('signupModal');
    if (pendingAction) { pendingAction(); pendingAction = null; }
    else window.location.href = 'my-account.html';
  }, 900);
}

function loginUser(user) {
  currentUser = user;
  const gEl = document.getElementById('headerGuest');
  const uEl = document.getElementById('headerUser');
  const nEl = document.getElementById('headerName');
  if (gEl) gEl.style.display = 'none';
  if (uEl) uEl.style.display = 'flex';
  if (nEl) nEl.textContent = user.first;
  updateWishCount();
  renderOrders();
  renderWishlistItems();
  // update my account fields if present
  const fields = { acctFullName: user.first+' '+user.last, acctEmail: user.email };
  Object.entries(fields).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });
  ['profileFirst','profileLast','profileEmail'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    if (id === 'profileFirst') el.value = user.first;
    if (id === 'profileLast')  el.value = user.last;
    if (id === 'profileEmail') el.value = user.email;
  });
}

function doLogout() {
  currentUser = null;
  const gEl = document.getElementById('headerGuest');
  const uEl = document.getElementById('headerUser');
  if (gEl) gEl.style.display = 'flex';
  if (uEl) uEl.style.display = 'none';
  window.location.href = 'index.html';
}

function requireAuth(action) {
  if (currentUser) { action(); }
  else { pendingAction = action; openModal('signinModal'); }
}

function saveProfile() {
  if (!currentUser) return;
  currentUser.first = document.getElementById('profileFirst')?.value.trim() || currentUser.first;
  currentUser.last  = document.getElementById('profileLast')?.value.trim()  || currentUser.last;
  currentUser.email = document.getElementById('profileEmail')?.value.trim() || currentUser.email;
  loginUser(currentUser);
}

/* ─── WISHLIST ────────────────────────────────────────────── */
function toggleWishlist(p) {
  requireAuth(() => {
    const idx = wishlist.findIndex(w => w.name === p.name);
    if (idx > -1) wishlist.splice(idx, 1);
    else wishlist.push(p);
    updateWishCount();
    renderWishlistItems();
  });
}

function updateWishCount() {
  const cnt = document.getElementById('wishlistCount');
  if (!cnt) return;
  if (wishlist.length > 0) { cnt.style.display='inline'; cnt.textContent=wishlist.length; }
  else cnt.style.display = 'none';
}

function renderWishlistItems() {
  const grid  = document.getElementById('wishlistItems');
  const empty = document.getElementById('wishlistEmpty');
  if (!grid) return;
  if (wishlist.length === 0) {
    if (empty) empty.style.display = 'block';
    grid.innerHTML = '';
  } else {
    if (empty) empty.style.display = 'none';
    grid.innerHTML = wishlist.map(p => `
      <div class="product-card">
        <div class="product-card-img">${p.icon}</div>
        <div class="product-card-body">
          <div class="product-name">${p.name}</div>
          <div class="product-cat">${p.cat}</div>
          <div class="product-price-row">
            <div class="product-price">${p.price}</div>
            <div style="display:flex;gap:6px">
              <button class="btn-buy" onclick='openCheckout(${JSON.stringify(p)})'>Buy</button>
              <button onclick='toggleWishlist(${JSON.stringify(p)})' style="background:none;border:1px solid #333;border-radius:2px;color:#c33;cursor:pointer;padding:6px 8px;font-size:12px" title="Remove">✕</button>
            </div>
          </div>
        </div>
      </div>`).join('');
  }
}

/* ─── CHECKOUT ────────────────────────────────────────────── */
let currentCheckoutProduct = null;

function openCheckout(p) {
  requireAuth(() => {
    currentCheckoutProduct = p;
    const setTxt = (id, v) => { const el=document.getElementById(id); if(el) el.textContent=v; };
    setTxt('coIcon', p.icon);
    setTxt('coName', p.name);
    setTxt('coCat',  p.cat);
    setTxt('coPrice',p.price);
    setTxt('coTotal',p.price);
    setTxt('checkoutTitle','Checkout — '+p.name);
    const f = document.getElementById('checkoutForm');
    const s = document.getElementById('checkoutSuccess');
    if (f) f.style.display = 'block';
    if (s) s.style.display = 'none';
    openModal('checkoutModal');
  });
}

function selectPay(el) {
  document.querySelectorAll('.pay-method').forEach(m => m.classList.remove('selected'));
  el.classList.add('selected');
  const cf = document.getElementById('cardFields');
  if (cf) cf.style.display = el.textContent.includes('Card') ? 'block' : 'none';
}

function formatCard(input) {
  let v = input.value.replace(/\D/g,'').substring(0,16);
  input.value = v.replace(/(\d{4})(?=\d)/g,'$1 ');
}

function doCheckout() {
  const sel    = document.querySelector('.pay-method.selected');
  const isCard = sel && sel.textContent.includes('Card');
  const err    = document.getElementById('coError');
  if (err) err.style.display = 'none';
  if (isCard) {
    const card = document.getElementById('coCard')?.value.replace(/\s/g,'');
    const exp  = document.getElementById('coExp')?.value;
    const cvv  = document.getElementById('coCvv')?.value;
    const name = document.getElementById('coCardName')?.value.trim();
    if (!card || card.length<16 || !exp || !cvv || cvv.length<3 || !name) {
      if (err) err.style.display = 'block';
      return;
    }
  }
  const btn = document.querySelector('#checkoutModal .btn-hero-primary');
  if (btn) { btn.textContent='⏳ Processing...'; btn.disabled=true; }
  setTimeout(() => {
    if (btn) { btn.textContent='🔒 Pay & Get Instant Delivery'; btn.disabled=false; }
    const p = currentCheckoutProduct;
    const order = { ...p, date: new Date().toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric'}), key: generateKey(), status:'Delivered' };
    orders.unshift(order);
    renderOrders();
    const wi = wishlist.findIndex(w => w.name === p.name);
    if (wi > -1) { wishlist.splice(wi,1); updateWishCount(); renderWishlistItems(); }
    const dk = document.getElementById('deliveryKey');
    if (dk) dk.textContent = order.key;
    const f = document.getElementById('checkoutForm');
    const s = document.getElementById('checkoutSuccess');
    if (f) f.style.display = 'none';
    if (s) s.style.display = 'block';
  }, 1800);
}

function generateKey() {
  const s = () => Math.random().toString(36).toUpperCase().substring(2,6);
  return s()+'-'+s()+'-'+s()+'-'+s();
}

function renderOrders() {
  const list  = document.getElementById('ordersList');
  const empty = document.getElementById('ordersEmpty');
  if (!list) return;
  if (orders.length === 0) {
    if (empty) empty.style.display = 'block';
    list.innerHTML = '';
  } else {
    if (empty) empty.style.display = 'none';
    list.innerHTML = orders.map(o => `
      <div class="order-row">
        <div style="display:flex;align-items:center">
          <div class="order-icon">${o.icon}</div>
          <div><div class="order-name">${o.name}</div><div class="order-date">${o.status} · ${o.date}</div></div>
        </div>
        <div style="display:flex;align-items:center;gap:16px">
          <div style="font-family:'Bebas Neue',sans-serif;font-size:20px;color:var(--gold)">${o.price}</div>
          <div class="order-status status-active">Active</div>
        </div>
      </div>`).join('');
  }
}

/* ─── ACCT TABS ───────────────────────────────────────────── */
function switchAcctTab(btn, tabId) {
  document.querySelectorAll('.acct-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.acct-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  const panel = document.getElementById(tabId);
  if (panel) panel.classList.add('active');
}

/* ─── GENERIC TABS ───────────────────────────────────────── */
function switchTab(btn, tabId) {
  const bar = btn.closest('.tab-bar');
  bar.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const wrap = btn.closest('.main') || document.body;
  wrap.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  const target = document.getElementById(tabId);
  if (target) target.classList.add('active');
}

/* ─── FAQ ACCORDION ───────────────────────────────────────── */
function toggleFaq(el) {
  const item = el.closest('.faq-item');
  item.classList.toggle('open');
}

/* ─── SEARCH ─────────────────────────────────────────────── */
const allProducts = [];
function buildSearchIndex() {
  const cats = { games:products.games, aitools:products.aitools, softwares:products.softwares, giftcards:products.giftcards, subs:products.subs, gameitems:products.gameitems, accounts:products.accounts, trending:products.trending, bestvalue:products.bestvalue };
  Object.entries(cats).forEach(([key, arr]) => {
    arr.forEach(p => { if (!allProducts.find(x => x.name===p.name)) allProducts.push({...p,_cat:key}); });
  });
}

function doSearch() {
  const query = document.getElementById('searchInput')?.value.trim().toLowerCase();
  const cat   = document.getElementById('searchCat')?.value || 'all';
  const drop  = document.getElementById('searchDropdown');
  if (!drop) return;
  if (!query) { drop.classList.remove('open'); return; }
  const catMap = { games:'games', ai:'aitools', software:'softwares', giftcards:'giftcards', subs:'subs', items:'gameitems', accounts:'accounts' };
  let pool = allProducts;
  if (cat !== 'all' && catMap[cat]) pool = pool.filter(p => p._cat === catMap[cat]);
  const results = pool.filter(p => p.name.toLowerCase().includes(query) || p.cat.toLowerCase().includes(query)).slice(0,6);
  if (results.length === 0) {
    drop.innerHTML = `<div class="search-drop-empty">No results for "${query}"</div>`;
  } else {
    drop.innerHTML = '<div class="search-drop-header">Results</div>' +
      results.map(p => `<div class="search-drop-item" onclick='openCheckout(${JSON.stringify(p)})'>
        <div class="search-drop-icon">${p.icon}</div>
        <div><div class="search-drop-name">${p.name}</div><div class="search-drop-cat">${p.cat}</div></div>
        <div class="search-drop-price">${p.price}</div></div>`).join('') +
      '<div class="search-drop-footer">Press Enter for all results</div>';
  }
  drop.classList.add('open');
}

document.addEventListener('click', e => {
  const wrap = document.querySelector('.search-wrap');
  if (wrap && !wrap.contains(e.target)) {
    const drop = document.getElementById('searchDropdown');
    if (drop) drop.classList.remove('open');
  }
});

/* ─── BRANDS MARQUEE ─────────────────────────────────────── */
function renderBrands() {
  const bEl = document.getElementById('brandsMarquee');
  if (!bEl) return;
  const b = products.brands.map(b => `<span class="brand-item">${b}</span>`).join('');
  bEl.innerHTML = b + b;
}

/* ─── HERO HEX GRID ──────────────────────────────────────── */
function renderHexGrid() {
  const hexData = [
    {icon:'🎮',label:'Games',href:'games.html'},
    {icon:'🤖',label:'AI Tools',href:'ai-tools.html'},
    {icon:'🎁',label:'Gift Cards',href:'gift-cards.html'},
    {icon:'💿',label:'Software',href:'software.html'},
    {icon:'⚔️',label:'Game Items',href:'game-items.html'},
    {icon:'📋',label:'Subscriptions',href:'subscriptions.html',feat:true},
    {icon:'💰',label:'Top Up',href:'top-up.html'},
    {icon:'👤',label:'Accounts',href:'accounts.html'},
    {icon:'🔥',label:'Trending',href:'trending.html'},
    {icon:'💎',label:'Best Value',href:'best-value.html'},
    {icon:'🛠️',label:'Outsource',href:'outsource.html'},
    {icon:'📞',label:'Contact',href:'contact.html'},
  ];
  const hEl = document.getElementById('heroHexGrid');
  if (!hEl) return;
  hEl.innerHTML = hexData.map(h => `
    <a href="${h.href}" class="hex-card${h.feat?' featured':''}">
      <div class="icon">${h.icon}</div>
      <div class="label">${h.label}</div>
    </a>`).join('');
}

/* ─── NAV ACTIVE STATE ───────────────────────────────────── */
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-item').forEach(n => {
    const href = n.getAttribute('href') || '';
    if (href === path || (path==='' && href==='index.html')) n.classList.add('active');
  });
}

/* ─── INIT ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  buildSearchIndex();
  renderBrands();
  renderHexGrid();
  setActiveNav();
  const si = document.getElementById('searchInput');
  if (si) si.addEventListener('keydown', e => {
    if (e.key==='Escape') document.getElementById('searchDropdown')?.classList.remove('open');
  });
});
