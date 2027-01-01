(function(){
  var button=document.querySelector('[data-menu-btn]'), menu=document.querySelector('[data-menu]');
  if(button&&menu)button.addEventListener('click',function(){var open=menu.classList.toggle('open');button.setAttribute('aria-expanded',String(open));});
  var toast=document.querySelector('[data-toast]'), timer;
  document.querySelectorAll('[data-demo-action]').forEach(function(el){el.addEventListener('click',function(e){e.preventDefault();if(!toast)return;toast.textContent=el.getAttribute('data-demo-message')||'靜態預覽：此功能尚未連接正式服務。';toast.classList.add('show');clearTimeout(timer);timer=setTimeout(function(){toast.classList.remove('show');},3500);});});
})();
