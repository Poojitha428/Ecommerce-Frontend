export function getCart(){
  try{ return JSON.parse(localStorage.getItem('shopmate_cart')||'[]'); }catch(e){ return []; }
}
export function saveCart(cart){
  localStorage.setItem('shopmate_cart', JSON.stringify(cart));
}
export function addToCart(product, qty=1){
  let cart = getCart();
  const existing = cart.find(i=>i.id===product.id);
  if(existing){ existing.qty += qty; } else {
    cart.push({ id: product.id, title: product.title, price: product.price, qty });
  }
  saveCart(cart);
}
export function initCartCount(){
  const el = document.getElementById('cart-count');
  if(!el) return;
  const cart = getCart();
  const count = cart.reduce((s,i)=>s+i.qty,0);
  el.textContent = count;
}
