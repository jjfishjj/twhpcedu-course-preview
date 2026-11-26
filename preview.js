(function(){
  var btn=document.querySelector('[data-menu-btn]'), menu=document.querySelector('[data-menu]');
  if(btn&&menu){btn.addEventListener('click',function(){var open=menu.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));});}
  var toast=document.querySelector('[data-toast]');
  document.querySelectorAll('[data-demo-action]').forEach(function(el){el.addEventListener('click',function(e){e.preventDefault();if(toast){toast.textContent='這是靜態預覽，登入、購買與訂閱不會送出資料。';toast.classList.add('show');window.clearTimeout(window.__toastTimer);window.__toastTimer=window.setTimeout(function(){toast.classList.remove('show');},3200);}});});
})();
