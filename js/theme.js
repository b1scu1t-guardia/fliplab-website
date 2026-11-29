(function(){
  var DOL=["....................","........###.........","##......####........","###...#########.....",".##############.##..",".###################",".#################..","###...##########....","##......#######.....","..........##........",".........##.........","...................."];
  var b=document.getElementById('tsw'),c=document.getElementById('tswIcon'),root=document.documentElement,meta=document.querySelector('meta[name="theme-color"]');
  if(!b||!c)return;
  var x=c.getContext('2d');x.fillStyle='#ff7a00';
  DOL.forEach(function(r,y){for(var i=0;i<r.length;i++)if(r[i]==='#')x.fillRect(i,y,1,1)});
  function set(t,save){
    root.dataset.theme=t;b.setAttribute('aria-checked',t==='light');
    b.setAttribute('aria-label',t==='light'?'Passer au thème sombre':'Passer au thème clair');
    if(meta)meta.content=t==='light'?'#ffffff':'#000000';
    if(save){try{localStorage.setItem('fl-theme',t)}catch(e){}}
  }
  set(root.dataset.theme==='light'?'light':'dark',false);
  b.addEventListener('click',function(){
    var n=root.dataset.theme==='light'?'dark':'light';
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){root.classList.add('tt');setTimeout(function(){root.classList.remove('tt')},450)}
    set(n,true);
  });
})();
