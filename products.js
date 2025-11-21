import { products } from './products.data.js';
import { addToCart, initCartCount } from './utils.js';

const grid = document.getElementById('product-grid');
const search = document.getElementById('search');
const category = document.getElementById('category');
const modal = document.getElementById('product-modal');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

function renderProducts(list){
  grid.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${p.image}" alt="${p.title}">
      <div class="title">${p.title}</div>
      <div class="desc">${p.short}</div>
      <div class="price">₹${p.price.toFixed(2)}</div>
      <button data-id="${p.id}" class="add-btn">Add to cart</button>
    `;
    grid.appendChild(card);
  });
}

function populateCategories(){
  const cats = Array.from(new Set(products.map(p=>p.category)));
  cats.forEach(c=>{
    const opt = document.createElement('option');
    opt.value = c; opt.textContent = c;
    category.appendChild(opt);
  });
}

grid && grid.addEventListener('click', (e)=>{
  if(e.target.matches('.add-btn')){
    const id = e.target.dataset.id;
    const p = products.find(x=>x.id===id);
    addToCart(p, 1);
    initCartCount();
  }
});

grid && grid.addEventListener('click', (e)=>{
  const card = e.target.closest('.product-card');
  if(card && !e.target.matches('.add-btn')){
    const id = card.querySelector('.add-btn')?.dataset.id;
    const p = products.find(x=>x.id===id);
    openModal(p);
  }
});

function openModal(p){
  modalBody.innerHTML = `
    <h3>${p.title}</h3>
    <img style="max-width:100%;height:260px;object-fit:cover" src="${p.image}" alt="${p.title}">
    <p>${p.description}</p>
    <p><strong>Price: ₹${p.price.toFixed(2)}</strong></p>
    <button id="modal-add" data-id="${p.id}">Add to cart</button>
  `;
  modal.classList.remove('hidden');
  document.getElementById('modal-add').addEventListener('click', ()=>{
    addToCart(p,1);
    initCartCount();
    modal.classList.add('hidden');
  });
}

modalClose && modalClose.addEventListener('click', ()=> modal.classList.add('hidden'));

search && search.addEventListener('input', ()=>{
  const q = search.value.toLowerCase().trim();
  const filtered = products.filter(p=>p.title.toLowerCase().includes(q) || p.short.toLowerCase().includes(q));
  renderProducts(filtered);
});

category && category.addEventListener('change', ()=>{
  const val = category.value;
  const filtered = val ? products.filter(p=>p.category===val) : products;
  renderProducts(filtered);
});

document.addEventListener('DOMContentLoaded', ()=>{
  populateCategories();
  renderProducts(products);
  initCartCount();
});
