import { getCart, saveCart, initCartCount } from './utils.js';

function renderCart(){
  const container = document.getElementById('cart-items');
  container.innerHTML = '';
  const cart = getCart();
  if(!cart || cart.length===0){ container.innerHTML = '<p>Your cart is empty.</p>'; document.getElementById('cart-summary').innerHTML=''; return; }
  cart.forEach(item=>{
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div><strong>${item.title}</strong></div>
      <div>Price: ₹${item.price.toFixed(2)}</div>
      <div>Qty: <input type="number" min="1" data-id="${item.id}" value="${item.qty}" class="qty" /></div>
      <button data-id="${item.id}" class="remove">Remove</button>
    `;
    container.appendChild(el);
  });
  const total = cart.reduce((s,i)=>s + i.price * i.qty,0);
  document.getElementById('cart-summary').innerHTML = `<p>Total: ₹${total.toFixed(2)}</p><button id="checkout">Checkout</button>`;
}

document.addEventListener('click',(e)=>{
  if(e.target.matches('.remove')){
    const id = e.target.dataset.id;
    let cart = getCart();
    cart = cart.filter(i=>i.id!==id);
    saveCart(cart);
    renderCart();
    initCartCount();
  }
  if(e.target.id==='checkout'){
    alert('Checkout flow not implemented in this demo.');
  }
});

document.addEventListener('input',(e)=>{
  if(e.target.matches('.qty')){
    const id = e.target.dataset.id;
    const val = parseInt(e.target.value,10) || 1;
    let cart = getCart();
    cart = cart.map(i=> i.id===id ? {...i, qty: val} : i);
    saveCart(cart);
    renderCart();
    initCartCount();
  }
});

document.addEventListener('DOMContentLoaded', ()=>{
  renderCart();
  initCartCount();
});
