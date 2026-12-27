document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const toggle=document.querySelector('[data-menu-toggle]'); if(toggle){toggle.addEventListener('click',()=>document.querySelector('.menu').classList.toggle('open'));}
