(function(){
  var DOL=["....................","........###.........","##......####........","###...#########.....",".##############.##..",".###################",".#################..","###...##########....","##......#######.....","..........##........",".........##.........","...................."];
  var btn=document.getElementById('botBtn'),panel=document.getElementById('botPanel'),msgs=document.getElementById('botMsgs'),
      form=document.getElementById('botForm'),input=document.getElementById('botIn'),chips=document.getElementById('botChips'),hist=[],busy=false;
  ['botIcon','botIcon2'].forEach(function(id){var x=document.getElementById(id).getContext('2d');x.fillStyle='#0a0a0a';
    DOL.forEach(function(r,y){for(var c=0;c<r.length;c++)if(r[c]==='#')x.fillRect(c,y,1,1)})});
  function add(role,text){var d=document.createElement('div');d.className='m '+(role==='user'?'me':'ai');d.textContent=text;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
  var vv=window.visualViewport,kraf=0,still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function kb(){kraf=0;var k=vv?Math.max(0,innerHeight-vv.height-vv.offsetTop):0;
    panel.classList.toggle('kb',k>80);panel.style.setProperty('--kb',k+'px');panel.style.setProperty('--vh',(vv?vv.height:innerHeight)+'px');
    if(k>80)msgs.scrollTop=msgs.scrollHeight}
  if(vv){var kq=function(){if(!kraf)kraf=requestAnimationFrame(kb)};vv.addEventListener('resize',kq);vv.addEventListener('scroll',kq)}
  var warmT=0,probed=false;
  function warm(){clearTimeout(warmT);panel.classList.add('warm');warmT=setTimeout(function(){if(!panel.classList.contains('open'))panel.classList.remove('warm')},2500)}
  ['pointerdown','mouseenter','focus'].forEach(function(ev){btn.addEventListener(ev,warm)});
  function probe(){if(probed)return;probed=true;var l=performance.now(),m=0,n=0;
    requestAnimationFrame(function f(t){var d=t-l;l=t;if(n++>0&&d>m)m=d;if(n<30)requestAnimationFrame(f);else if(m>300)panel.classList.add('lite')})}
  function open(o){
    panel.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?"Fermer l'assistant":"Ouvrir l'assistant");
    document.documentElement.style.overflow=o?'hidden':'';
    if(o)probe();else setTimeout(function(){if(!panel.classList.contains('open'))panel.classList.remove('warm')},450);   // la page derrière ne bouge plus : le flou n'est pas recalculé
    if(o){msgs.scrollTop=msgs.scrollHeight;if(window.matchMedia('(pointer:fine)').matches)setTimeout(function(){input.focus({preventScroll:true})},230)}
    else{panel.classList.remove('kb');if(document.activeElement===input)input.blur()}
  }
  function say(t){
    var d=add('ai',''),i=0,n=still?t.length:Math.max(2,Math.ceil(t.length/90));
    (function f(){i=Math.min(t.length,i+n);d.textContent=t.slice(0,i);
      if(msgs.scrollHeight-msgs.scrollTop-msgs.clientHeight<90)msgs.scrollTop=msgs.scrollHeight;
      if(i<t.length)requestAnimationFrame(f)})();
  }
  function err(s,e){
    if(e==='no_key'||s===503)return "L'assistant n'est pas encore configuré : il manque la clé Groq sur le serveur.";
    if(s===429)return "Trop de messages d'un coup, réessaie dans une minute.";
    if(s===404||s===405)return "Le chat n'est pas disponible sur cette version du site : il faut le serveur hébergé.";
    return "Petit souci côté assistant, réessaie dans un instant.";
  }
  function send(t){
    t=(t||'').trim();if(!t||busy)return;
    busy=true;chips.style.display='none';add('user',t);input.value='';hist.push({role:'user',content:t});
    var ty=add('ai','');ty.innerHTML='<span class="dots"><i></i><i></i><i></i></span>';
    var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},25000);
    fetch('api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:hist.slice(-8)}),signal:ctl?ctl.signal:undefined})
      .then(function(r){return r.json().catch(function(){return{}}).then(function(j){return{ok:r.ok,s:r.status,j:j}})})
      .then(function(o){
        ty.remove();
        if(o.ok&&o.j.reply){hist.push({role:'assistant',content:o.j.reply});say(o.j.reply)}
        else{hist.pop();add('ai',err(o.s,o.j.error))}
      })
      .catch(function(){ty.remove();hist.pop();add('ai',"Je n'arrive pas à joindre l'assistant. Il ne fonctionne que sur le site hébergé avec son serveur.")})
      .then(function(){clearTimeout(tm);busy=false});
  }
  add('ai',"Salut ! Je suis l'assistant Flip.lab. Pose-moi une question sur le Flipper Zero.");
  ["Que peut faire le Flipper ?","C'est légal ?","À quoi sert l'infrarouge ?"].forEach(function(q){
    var b=document.createElement('button');b.type='button';b.textContent=q;b.addEventListener('click',function(){send(q)});chips.appendChild(b)});
  btn.addEventListener('click',function(){open(!panel.classList.contains('open'))});
  document.getElementById('botX').addEventListener('click',function(){open(false);btn.focus({preventScroll:true})});
  form.addEventListener('submit',function(e){e.preventDefault();send(input.value)});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&panel.classList.contains('open'))open(false)});
})();
