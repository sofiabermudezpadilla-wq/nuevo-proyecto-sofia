const PRODUCTS = [
  { 
    id: 1, 
    name: 'Batido verde', 
    price: 1600, 
    img: 'https://tse3.mm.bing.net/th/id/OIP.7ob9VKua8xFlamUMi5lC3wHaEk?rs=1&pid=ImgDetMain&o=7&rm=3',
    desc: 'Refrescante mezcla de espinaca, piña y manzana verde, ideal para empezar el día con energía.'
  },
  { 
    id: 2, 
    name: 'Batido de fresa', 
    price: 1600, 
    img: 'https://img.freepik.com/fotos-premium/smoothie-fresa-aislado-sobre-fondo-blanco_1075498-500.jpg?w=2000',
    desc: 'Suave, dulce y natural. Hecho con fresas frescas y un toque de yogurt para una textura cremosa.'
  },
  { 
    id: 3, 
    name: 'Batido de mango', 
    price: 1600, 
    img: 'https://houseofnasheats.com/wp-content/uploads/2023/08/Mango-Lassi-Recipe-15-400x400.jpg',
    desc: 'Delicioso y tropical, preparado con mango maduro y un toque de miel pura.'
  },
  { 
    id: 4, 
    name: 'Batido de plátano', 
    price: 1600, 
    img: 'https://grammyrecipes.com/wp-content/uploads/2025/01/recipsp_88738_httpss.mj_.runMDKVtv8BWs4_Pineapple_and_Banana_S_650109be-ad30-4579-a68b-1fa7e6995806_3.webp',
    desc: 'Clásico y nutritivo, elaborado con plátano fresco y leche baja en grasa.'
  },
  { 
    id: 5, 
    name: 'Batido de sandía', 
    price: 1600, 
    img: 'https://recetaland.com/wp-content/uploads/2020/04/2.-batido-de-sandia-licuado-V.jpg',
    desc: 'Hidratante y ligero, preparado con sandía natural y un toque de limón.'
  },
  { 
    id: 6, 
    name: 'Batido de chocolate', 
    price: 2000, 
    img: 'https://okdiario.com/img/2019/09/22/prepara-el-mejor-batido-de-chocolate.jpg',
    desc: 'El favorito de todos. Batido cremoso de cacao con leche y un toque de vainilla.'
  },
  { 
    id: 7, 
    name: 'Batido de arándano', 
    price: 1600, 
    img: 'https://insanelygoodrecipes.com/wp-content/uploads/2022/12/Low-Sugar-Berry-Smoothie-with-Fresh-Blueberries-768x1152.jpg',
    desc: 'Lleno de antioxidantes, este batido combina arándanos frescos con yogurt natural.'
  },
  { 
    id: 8, 
    name: 'Batido de frutos rojos', 
    price: 2000,  
    img: 'https://joyfoodsunshine.com/wp-content/uploads/2024/06/greek-yogurt-smoothie-recipe-1x1-1-500x500.jpg',
    desc: 'Una explosión de sabor con fresa, mora y frambuesa. Dulce, ácido y delicioso.'
  },
  { 
    id: 9, 
    name: 'Batido de papaya', 
    price: 1600,  
    img: 'https://recetasdeliciosas.recipesown.com/wp-content/uploads/2024/10/lkhadma01_93197_httpss.mj_.run3FntloKbrSs_Delicious_Papaya_Smo_83d9bbc7-16f2-4b47-b7a6-c2ef53d608e4_3.webp',
    desc: 'Suave y digestivo, hecho con papaya fresca y un toque de miel natural.'
  },
  { 
    id: 10, 
    name: 'Batido de piña', 
    price: 1600, 
    img: 'https://albiladdaily.com/wp-content/uploads/2022/06/%D8%B9%D8%B5%D9%8A%D8%B1-%D8%A7%D9%84%D8%A3%D9%86%D8%A7%D9%86%D8%A7%D8%B3-%D8%A8%D8%A7%D9%84%D9%85%D9%88%D8%B2.jpg',
    desc: 'Refrescante y tropical. Hecho con piña jugosa y un toque de coco para realzar su sabor.'
  },
];


const formatColones = n => `₡${Number(n).toLocaleString('es-CR')}`;
let state = { cart: JSON.parse(localStorage.getItem('cart_v2') || '{}') };

const productsEl = document.getElementById('products');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const subtotalEl = document.getElementById('subtotal');
const cartEl = document.getElementById('cart');
const modal = document.getElementById('modal');
const yearEl = document.getElementById('year');
yearEl.textContent = new Date().getFullYear();

renderProducts(PRODUCTS);
renderCart();


document.getElementById('search').addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  renderProducts(PRODUCTS.filter(p => p.name.toLowerCase().includes(q)));
});

document.getElementById('sort').addEventListener('change', e => {
  let sorted = [...PRODUCTS];
  if (e.target.value === 'price-asc') sorted.sort((a,b)=>a.price-b.price);
  if (e.target.value === 'price-desc') sorted.sort((a,b)=>b.price-a.price);
  if (e.target.value === 'name-asc') sorted.sort((a,b)=>a.name.localeCompare(b.name));
  renderProducts(sorted);
});

document.getElementById('cartToggle').addEventListener('click', ()=>toggleCart(true));
document.getElementById('closeCart').addEventListener('click', ()=>toggleCart(false));
document.getElementById('checkoutBtn').addEventListener('click', checkout);
document.getElementById('closeModal').addEventListener('click', ()=>openModal(false));
document.getElementById('confirmOrder').addEventListener('click', confirmOrder);

function renderProducts(list) {
  productsEl.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" class="product-image">
      <div class="product-media">${p.name}</div>
      <div>${p.desc}</div>
      <div class="product-price">${formatColones(p.price)}</div>
      <button class="btn primary" onclick="addToCart(${p.id})">Agregar</button>
    `;
    productsEl.appendChild(card);
  });
}

function addToCart(id) {
  const prod = PRODUCTS.find(p=>p.id===id);
  if(!prod) return;
  if(state.cart[id]) state.cart[id].qty +=1;
  else state.cart[id] = {...prod, qty:1};
  saveCart();
  renderCart();
  toggleCart(true);
}

function renderCart() {
  cartItemsEl.innerHTML = '';
  const items = Object.values(state.cart);
  if(items.length===0) {
    cartItemsEl.innerHTML = '<p style="color:gray">Tu pedido está vacío</p>';
  } else {
    items.forEach(it=>{
      const div = document.createElement('div');
      div.className='cart-item';
      div.innerHTML=`
        <div>
          <strong>${it.name}</strong><br>
          <small>${formatColones(it.price)}</small>
        </div>
        <div>
          <button class="qty-btn" onclick="changeQty(${it.id},-1)">-</button>
          ${it.qty}
          <button class="qty-btn" onclick="changeQty(${it.id},1)">+</button>
          <button class="qty-btn" style="background:#c0392b" onclick="removeFromCart(${it.id})">✕</button>
        </div>
      `;
      cartItemsEl.appendChild(div);
    });
  }
  cartCountEl.textContent = items.reduce((s,i)=>s+i.qty,0);
  subtotalEl.textContent = formatColones(items.reduce((s,i)=>s+i.price*i.qty,0));
}

function changeQty(id,delta) {
  if(!state.cart[id]) return;
  state.cart[id].qty+=delta;
  if(state.cart[id].qty<=0) delete state.cart[id];
  saveCart();
  renderCart();
}

function removeFromCart(id){
  delete state.cart[id];
  saveCart();
  renderCart();
}

function saveCart(){
  localStorage.setItem('cart_v2', JSON.stringify(state.cart));
}

function toggleCart(show){
  cartEl.setAttribute('aria-hidden', !show);
  cartEl.style.display = show?'flex':'none';
}

function checkout(){
  const items=Object.values(state.cart);
  if(items.length===0) return alert('Tu pedido está vacío');
  const total=items.reduce((s,i)=>s+i.qty*i.price,0);
  document.getElementById('orderSummary').innerHTML=
    items.map(it=>`${it.name} x${it.qty} — ${formatColones(it.price*it.qty)}`).join('<br>')+
    `<hr><strong>Total: ${formatColones(total)}</strong>`;
  openModal(true);
}

function openModal(show){
  modal.setAttribute('aria-hidden',!show);
  modal.style.display = show?'grid':'none';
}

function confirmOrder(){
  alert('¡Pedido confirmado! Gracias por apoyar la gastronomía guanacasteca.');
  state.cart={};
  saveCart();
  renderCart();
  openModal(false);
  toggleCart(false);
}