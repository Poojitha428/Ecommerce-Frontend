import { initCartCount } from './utils.js';
// basic behaviour for hamburger and header
document.addEventListener('DOMContentLoaded', ()=>{
  const hamb = document.getElementById('hamburger');
  const nav = document.querySelector('.nav');
  if(hamb) hamb.addEventListener('click', ()=> nav && (nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex'));
  initCartCount();
});
