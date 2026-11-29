/* Dynamic Island tiruan.
   Island.show({type:'success'|'error'|'info'|'loading', title, text, duration, expanded})
   Island.hide()  — tap pada pill untuk membuka/menutup detail. */
(function(){
  var ICON={
    success:'<svg viewBox="0 0 24 24"><path class="draw" d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    error:'<svg viewBox="0 0 24 24"><path class="draw" d="M6 6l12 12M18 6L6 18"/></svg>',
    info:'<svg viewBox="0 0 24 24"><path class="draw" d="M12 11v6M12 7.2v.1"/></svg>',
    loading:'<div class="di__spin"></div>'
  };
  var el,timer,ready=false;
  function build(){
    if(ready)return;ready=true;
    el=document.createElement('div');el.className='di';el.setAttribute('role','status');el.setAttribute('aria-live','polite');
    el.innerHTML='<div class="di__row"><div class="di__icon"></div><div class="di__text"><div class="di__title"></div><div class="di__sub"></div></div></div>';
    document.body.appendChild(el);
    el.addEventListener('click',function(){
      var open=el.classList.contains('is-expanded');
      el.classList.toggle('is-expanded',!open);el.classList.toggle('is-compact',open);
    });
  }
  function q(s){return el.querySelector(s)}
  function show(o){
    build();o=o||{};clearTimeout(timer);
    var type=ICON[o.type]?o.type:'info';
    el.dataset.type=type;
    q('.di__icon').innerHTML=ICON[type];
    q('.di__title').textContent=o.title||'';
    q('.di__sub').textContent=o.text||'';
    el.classList.remove('is-expanded','is-compact');
    void el.offsetWidth;                       // restart animasi
    el.classList.add('is-visible');
    requestAnimationFrame(function(){
      el.classList.add(o.expanded&&o.text?'is-expanded':'is-compact');
    });
    if(o.expanded&&o.text){setTimeout(function(){
      if(el.classList.contains('is-expanded')&&!o.sticky){el.classList.replace('is-expanded','is-compact')}},2600)}
    var d=o.duration===undefined?(type==='loading'?0:4200):o.duration;
    if(d>0)timer=setTimeout(hide,d);
    if(navigator.vibrate&&type!=='loading')try{navigator.vibrate(type==='error'?[30,40,30]:15)}catch(e){}
  }
  function hide(){if(!el)return;clearTimeout(timer);el.classList.remove('is-expanded','is-compact','is-visible')}
  window.Island={show:show,hide:hide};
})();
