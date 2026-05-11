// Shared nav scroll + mobile menu + scroll reveal + toast + easter eggs
(function(){
  // NAV
  window.addEventListener('scroll',function(){
    var nav=document.getElementById('nav');
    if(nav) nav.classList.toggle('scrolled',window.scrollY>60);
  });

  // MOBILE MENU
  var ham=document.getElementById('navHam');
  var mob=document.getElementById('mobMenu');
  var cls=document.getElementById('mobClose');
  if(ham) ham.addEventListener('click',function(){mob.classList.add('open')});
  if(cls) cls.addEventListener('click',function(){mob.classList.remove('open')});
  window.closeMob=function(){if(mob)mob.classList.remove('open')};

  // SCROLL REVEAL
  var obs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target)}
    });
  },{threshold:0.07});
  document.querySelectorAll('.reveal').forEach(function(el){obs.observe(el)});

  // TOAST
  var toastEl=document.getElementById('toast');
  var toastTimer;
  window.showToast=function(msg,dur){
    if(!toastEl)return;
    toastEl.textContent=msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){toastEl.classList.remove('show')},dur||3200);
  };

  // EASTER EGGS
  var lc=0,lt;
  var logo=document.getElementById('logoLink');
  if(logo) logo.addEventListener('click',function(e){
    if(logo.getAttribute('href')==='#'||logo.getAttribute('href')==='index.html'||logo.getAttribute('href')===''){e.preventDefault()}
    lc++;
    clearTimeout(lt);
    if(lc>=3){lc=0;showToast('Order! Order! - Tuckers Solicitors, Est. 1980',3500)}
    else{lt=setTimeout(function(){lc=0},700)}
  });
  document.addEventListener('contextmenu',function(e){e.preventDefault();showToast('Order in the court.',2000)});
  var idle;
  function ri(){clearTimeout(idle);idle=setTimeout(function(){showToast('Still there? Our 24hr line is always open: 03309 120 010',4500)},30000)}
  ['mousemove','keypress','scroll','click','touchstart'].forEach(function(ev){document.addEventListener(ev,ri)});
  ri();
})();
