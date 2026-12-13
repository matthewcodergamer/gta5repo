/* Sunset Garage — shared site script */
(function(){
  var $ = function(s,r){return (r||document).querySelector(s)};
  var $$ = function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

  /* Sidebar */
  var c = $('#collapse'); if(c) c.onclick = function(){ document.body.classList.toggle('collapsed'); };
  var m = $('#menuBtn'); if(m) m.onclick = function(){ document.body.classList.toggle('open'); };
  $$('.side nav a').forEach(function(a){ a.addEventListener('click', function(){ document.body.classList.remove('open'); }); });

  /* Card rail arrows (home page) */
  var rail = $('#rail');
  $$('.rail-btn').forEach(function(b){ b.addEventListener('click', function(){ rail.scrollBy({left: b.dataset.dir * 240, behavior:'smooth'}); }); });

  /* Footer year */
  var y = $('#yr'); if(y) y.textContent = new Date().getFullYear();

  /* Cheat table: search, phone numbers and copy buttons */
  var body = $('#cheatBody');
  if(body){
    var keys = {a:2,b:2,c:2,d:3,e:3,f:3,g:4,h:4,i:4,j:5,k:5,l:5,m:6,n:6,o:6,p:7,q:7,r:7,s:7,t:8,u:8,v:8,w:9,x:9,y:9,z:9};
    var phone = function(code){ return '1-999-' + code.toLowerCase().split('').map(function(ch){ return keys[ch] || ch; }).join(''); };
    var rows = $$('tr', body);
    rows.forEach(function(tr){
      var code = tr.dataset.code;
      var ph = $('.ph', tr); if(ph) ph.textContent = phone(code);
      var btn = document.createElement('button'); btn.textContent = 'Copy'; btn.dataset.code = code;
      tr.lastElementChild.appendChild(btn);
    });
    var s = $('#search');
    if(s) s.addEventListener('input', function(){
      var q = s.value.trim().toLowerCase();
      rows.forEach(function(tr){ tr.style.display = !q || tr.textContent.toLowerCase().indexOf(q) > -1 ? '' : 'none'; });
    });
    body.addEventListener('click', function(e){
      var b = e.target.closest('button'); if(!b) return;
      var done = function(){ b.textContent = 'Copied'; b.classList.add('ok'); setTimeout(function(){ b.textContent = 'Copy'; b.classList.remove('ok'); }, 1400); };
      if(navigator.clipboard) navigator.clipboard.writeText(b.dataset.code).then(done, done);
      else { var t = document.createElement('textarea'); t.value = b.dataset.code; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); done(); }
    });
  }

  /* AdSense: request every in-content unit on the page */
  $$('ins.adsbygoogle').forEach(function(){ try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch(e){} });
})();
