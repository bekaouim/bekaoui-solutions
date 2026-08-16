document.querySelector('.menu-toggle')?.addEventListener('click',function(){
  const menu=document.querySelector('.nav-links');
  const open=menu.classList.toggle('open');
  this.setAttribute('aria-expanded',open);
});
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.nav-links')?.classList.remove('open')));
