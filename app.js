
// Frontend: tries API endpoints, falls back to localStorage
const ADMIN_PASS = 'strom';
const API_PREFIX = ''; // change to '/.netlify/functions' after deploy if needed
const fallbackDefault = [
  { id: 'p1', name: 'Ružový háčkovaný medvedík', description: 'Roztomilý ručne háčkovaný medvedík.', price:15, category:'Hračky', image:'assets/medvedik.png', inStock:true }
];

async function fetchProducts(){
  try{
    const res = await fetch(API_PREFIX + '/get-products');
    if(res.ok){ const j = await res.json(); return j.products; }
  }catch(e){}
  const raw = localStorage.getItem('hst_products');
  if(raw) return JSON.parse(raw);
  localStorage.setItem('hst_products', JSON.stringify(fallbackDefault));
  return fallbackDefault;
}

function saveProductsLocal(products){ localStorage.setItem('hst_products', JSON.stringify(products)); }

async function renderProducts(){
  const products = await fetchProducts();
  const container = document.getElementById('products');
  container.innerHTML = '';
  products.forEach(p=>{
    const card = document.createElement('div');
    card.className = 'card';
    const stockLabel = p.inStock ? '' : '<div style="color:#b33">Vypredané</div>';
    card.innerHTML = `<img src="${p.image}" alt="${p.name}"><h4>${p.name}</h4><p>${p.description}</p>${stockLabel}<div><strong>${p.price} €</strong></div><button class="btn add-to-cart" data-id="${p.id}" ${p.inStock? '':'disabled'}>Pridať do košíka</button>`;
    container.appendChild(card);
  });
  attachAddToCart();
}

function attachAddToCart(){ document.querySelectorAll('.add-to-cart').forEach(btn=>btn.addEventListener('click', ()=>{ addToCart(btn.dataset.id); })); }

function getCart(){ return JSON.parse(localStorage.getItem('hst_cart')||'[]'); }
function saveCart(cart){ localStorage.setItem('hst_cart', JSON.stringify(cart)); updateCartCount(); }

function addToCart(id){
  const cart = getCart();
  const entry = cart.find(i=>i.id===id);
  if(entry) entry.qty++; else cart.push({id, qty:1});
  saveCart(cart);
  alert('Produkt pridaný do košíka');
}

function updateCartCount(){ const cart = getCart(); const count = cart.reduce((s,i)=>s+i.qty,0); document.getElementById('cart-count').innerText = count; }

function renderCart(){
  const cartEl = document.getElementById('cart-items');
  const cart = getCart();
  cartEl.innerHTML = '';
  let total = 0;
  const products = JSON.parse(localStorage.getItem('hst_products')||'[]');
  cart.forEach(item=>{ const p = products.find(prod=>prod.id===item.id); if(!p) return; cartEl.innerHTML += `<div>${p.name} x ${item.qty} — ${p.price*item.qty} €</div>`; total += p.price*item.qty; });
  document.getElementById('cart-total').innerText = total.toFixed(2);
}

document.addEventListener('DOMContentLoaded', ()=>{ renderProducts(); updateCartCount(); document.getElementById('cart-link').addEventListener('click', (e)=>{ e.preventDefault(); document.getElementById('cart').classList.toggle('hidden'); renderCart(); }); document.getElementById('pay-btn').addEventListener('click', ()=>{ if(confirm('Potvrď platbu kartou (test). Použi číslo 4242 4242 4242 4242.')){ alert('Platba úspešná (test). Ďakujeme za nákup!'); localStorage.removeItem('hst_cart'); updateCartCount(); renderCart(); } }); });
