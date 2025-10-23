document.querySelectorAll('.nav-link').forEach(link=>{
  link.addEventListener('click',e=>{
    e.preventDefault();
    const target=e.currentTarget.getAttribute('href');
    document.body.classList.add('fade-out');
    setTimeout(()=>window.location.href=target,400);
  });
});
const currentPage=window.location.pathname.split('/').pop();
document.querySelectorAll('nav a').forEach(link=>{
  if(link.getAttribute('href')===currentPage)link.classList.add('active');
});
const toggle=document.getElementById('menu-toggle');
const nav=document.getElementById('navbar');
toggle.addEventListener('click',()=>{
  nav.classList.toggle('show');
  toggle.classList.toggle('open');
});