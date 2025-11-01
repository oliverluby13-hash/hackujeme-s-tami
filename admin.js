
const ADMIN_PASS = 'strom';
const API_PREFIX = ''; // set to '/.netlify/functions' when deployed

function $(id){return document.getElementById(id);}
function localLoad(){ return JSON.parse(localStorage.getItem('hst_products')||'[]'); }
function localSave(p){ localStorage.setItem('hst_products', JSON.stringify(p)); }

document.addEventListener('DOMContentLoaded', ()=>{
  $('login-btn').addEventListener('click', async ()=>{
    const val = $('admin-pass').value;
    if(val===ADMIN_PASS){
      document.getElementById('login-section').classList.add('hidden');
      document.getElementById('admin-panel').classList.remove('hidden');
      await renderExisting();
    } else {
      $('login-error').innerText = 'Nesprávne heslo';
    }
  });

  $('p-img').addEventListener('change', (e)=>{
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = function(ev){ $('p-img').dataset.dataurl = ev.target.result; };
    reader.readAsDataURL(file);
  });

  $('save-product').addEventListener('click', async ()=>{
    const name = $('p-name').value || 'Bez názvu';
    const desc = $('p-desc').value || '';
    const price = parseFloat($('p-price').value) || 0;
    const cat = $('p-cat').value || '';
    const img = $('p-img').dataset.dataurl || 'assets/medvedik.png';
    const inStock = $('p-stock').value === 'true';
    const product = { id: 'p' + Date.now(), name, description: desc, price, category: cat, image: img, inStock };

    try{
      const res = await fetch(API_PREFIX + '/create-product', {
        method: 'POST',
        headers: {'Content-Type':'application/json', 'x-admin-pass': ADMIN_PASS},
        body: JSON.stringify({product})
      });
      if(res.ok){ alert('Produkt uložený na serveri'); await renderExisting(); return; }
    }catch(e){}
    const prods = localLoad();
    prods.push(product);
    localSave(prods);
    alert('Produkt uložený lokálne (offline)');
    renderExisting();
    $('p-name').value='';$('p-desc').value='';$('p-price').value='';$('p-cat').value='';$('p-img').value=''; delete $('p-img').dataset.dataurl;
  });
});

async function renderExisting(){
  const container = $('existing-products');
  container.innerHTML = '';
  let products = [];
  try{
    const res = await fetch(API_PREFIX + '/get-products');
    if(res.ok){ const j = await res.json(); products = j.products; }
    else products = localLoad();
  }catch(e){ products = localLoad(); }
  products.forEach(p=>{
    const div = document.createElement('div');
    div.className='card';
    div.innerHTML = `
      <div style="display:flex; gap:12px; align-items:center;">
        <img src="${p.image}" style="width:80px; height:80px; object-fit:cover; border-radius:8px"/>
        <div style="flex:1">
          <strong>${p.name}</strong>
          <div>${p.price} €</div>
        </div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          <button class="btn btn-delete" data-id="${p.id}">Vymazať</button>
        </div>
      </div>
    `;
    container.appendChild(div);
  });
  document.querySelectorAll('.btn-delete').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      const id = btn.dataset.id;
      if(!confirm('Naozaj chcete vymazať tento produkt?')) return;
      try{
        const res = await fetch(API_PREFIX + '/delete-product', {
          method: 'DELETE',
          headers: {'Content-Type':'application/json', 'x-admin-pass': ADMIN_PASS},
          body: JSON.stringify({id})
        });
        if(res.ok){ alert('Produkt vymazaný zo servera'); await renderExisting(); return; }
      }catch(e){}
      let prods = localLoad();
      prods = prods.filter(x=>x.id!==id);
      localSave(prods);
      alert('Produkt vymazaný lokálne');
      renderExisting();
    });
  });
}
