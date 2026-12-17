(function(){
  var bar=document.querySelector('.progress span'), top=document.querySelector('.top');
  var links=[].slice.call(document.querySelectorAll('.nav a'));
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
  function onScroll(){
    var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
    if(bar) bar.style.width=(max>0?(h.scrollTop/max*100):0)+'%';
    if(top) top.classList.toggle('show',h.scrollTop>700);
    var y=h.scrollTop+130, cur=-1;
    secs.forEach(function(s,i){ if(s && s.offsetTop<=y) cur=i; });
    links.forEach(function(a,i){ a.classList.toggle('active',i===cur); });
  }
  window.addEventListener('scroll',onScroll,{passive:true}); window.addEventListener('resize',onScroll); onScroll();

  var dlg=document.getElementById('lb'); if(!dlg||!dlg.showModal) return;
  var big=dlg.querySelector('img');
  document.querySelectorAll('.fig').forEach(function(f){
    f.setAttribute('tabindex','0'); f.setAttribute('role','button');
    function open(){ var i=f.querySelector('img'); big.src=i.currentSrc||i.src; big.alt=i.alt; dlg.showModal(); }
    f.addEventListener('click',open);
    f.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();open();} });
  });
  dlg.addEventListener('click',function(e){ if(e.target!==big) dlg.close(); });
})();
