(function(){
  var clamp=function(v,a,b){return Math.min(b,Math.max(a,v))};
  var pages=[].slice.call(document.querySelectorAll('.page')),home=pages[0];
  var hero=document.getElementById('hero'),title=document.getElementById('title'),hint=document.getElementById('hint'),
      stage=hero.querySelector('.stage'),stats=document.getElementById('stats'),
      nums=[].slice.call(document.querySelectorAll('.n')),meters=[].slice.call(document.querySelectorAll('.meter b')),
      menu=document.getElementById('menu'),burger=document.getElementById('burger');
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var easeOut=function(t){return 1-Math.pow(1-t,3)},fmt=new Intl.NumberFormat('fr-FR');

  var M={hT:0,hH:0,sT:0,sH:0,sh:0,vh:0},last={},numEls=[];
  nums.forEach(function(n){n.textContent='';var a=document.createTextNode('0');n.appendChild(a);numEls.push(a);
    if(n.dataset.s){var u=document.createElement('span');u.className='u';u.textContent=n.dataset.s;n.appendChild(u)}});
  function measure(){if(home.hidden)return;var y=scrollY,r=hero.getBoundingClientRect(),s=stats.getBoundingClientRect();
    M.hT=r.top+y;M.hH=r.height;M.sT=s.top+y;M.sH=s.height;M.sh=stage.clientHeight||innerHeight;M.vh=innerHeight}
  function update(){
    if(home.hidden)return;
    var y=scrollY,vh=M.vh,p=still?.75:clamp((y-M.hT)/(M.hH-M.sh),0,1);
    if(p!==last.p){last.p=p;if(window.__flip)window.__flip(p);
      title.style.opacity=clamp(1-p*3.6,0,1);title.style.translate='0 '+(-p*80)+'px';
      hint.style.opacity=clamp(1-p*8,0,1);stage.style.opacity=p>.94?clamp(1-(p-.94)/.06,0,1):1}
    var q=still?1:clamp((y-M.sT+vh*.1)/(M.sH-vh*1.1),0,1),t=easeOut(clamp(q*1.15,0,1));
    if(t!==last.t){last.t=t;nums.forEach(function(n,i){numEls[i].nodeValue=fmt.format(Math.round(+n.dataset.t*t));meters[i].style.transform='scaleX('+t+')'})}
  }
  var tick=false;
  function onScroll(){if(!tick){tick=true;requestAnimationFrame(function(){update();tick=false})}}
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',function(){measure();onScroll()});addEventListener('load',function(){measure();onScroll()});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){measure();onScroll()});

  function setMenu(o){
    menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);
    burger.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu');
    document.body.style.overflow=o?'hidden':'';
  }
  burger.addEventListener('click',function(){setMenu(!menu.classList.contains('open'))});
  addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});

  function swap(k,keepHash){
    pages.forEach(function(p){p.hidden=p.id!=='p-'+k});
    document.body.classList.toggle('home',k==='accueil');
    if(k!=='accueil'&&window.__padOff)window.__padOff();
    [].forEach.call(menu.querySelectorAll('a'),function(a){a.setAttribute('aria-current',a.dataset.k===k?'page':'false')});
    if(!keepHash){try{history.replaceState(null,'','#/'+k)}catch(e){}}
    window.scrollTo(0,0);
    var pg=document.getElementById('p-'+k);
    if(!still){pg.classList.add('enter');setTimeout(function(){pg.classList.remove('enter')},1000)}
    if(k==='accueil'&&window.__glResize)window.__glResize();
    measure();update();
  }
  function go(k,keepHash){
    if(!document.getElementById('p-'+k))k='accueil';
    var cur=pages.filter(function(p){return !p.hidden})[0];
    setMenu(false);
    if(cur&&cur.id==='p-'+k)return;
    if(still||!cur||keepHash){swap(k,keepHash);return}
    cur.classList.add('out');
    setTimeout(function(){cur.classList.remove('out');swap(k,keepHash)},190);
  }
  window.__go=go;
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-go]');if(!a)return;
    e.preventDefault();go(a.dataset.go);
  });
  go((location.hash.replace('#/','')||'accueil'),true);
})();
