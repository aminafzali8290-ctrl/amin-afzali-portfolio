(function(){
  var S=window.SITE,P=window.PROJECTS;
  var page=document.body.dataset.page;
  function el(h){var t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild}
  // header + footer
  var nav=[["index.html","نمونه‌کارها","home"],["about.html","درباره","about"],["contact.html","تماس","contact"]];
  document.getElementById('hdr').innerHTML='<div class="wrap row"><a class="brand" href="index.html">'+S.name+'<small>'+S.intro+'</small></a><nav class="menu" aria-label="منوی اصلی">'+
    nav.map(function(n){return '<a href="'+n[0]+'"'+((page===n[2]||(page==='project'&&n[2]==='home'))?' aria-current="page"':'')+'>'+n[1]+'</a>'}).join('')+'</nav></div>';
  document.getElementById('ftr').innerHTML='<div class="wrap row"><span>© '+new Date().getFullYear()+' '+S.name+'</span><span><a href="https://instagram.com/'+S.instagram+'" target="_blank" rel="noopener">اینستاگرام</a> · <a href="https://t.me/'+S.telegram+'" target="_blank" rel="noopener">تلگرام</a> · <a href="mailto:'+S.email+'">ایمیل</a></span></div>';

  if(page==='home'){
    var cats=["همه"].concat(P.map(function(p){return p.cat}).filter(function(c,i,a){return a.indexOf(c)===i}));
    var f=document.getElementById('filters'),g=document.getElementById('grid');
    f.innerHTML=cats.map(function(c,i){return '<button type="button"'+(i===0?' class="on"':'')+' data-c="'+c+'">'+c+'</button>'}).join('');
    g.innerHTML=P.map(function(p){return '<a class="card'+(p.fit==='contain'?' contain':'')+'" data-c="'+p.cat+'" href="project.html?p='+p.id+'"><img src="img/'+p.cover+'-t.jpg" alt="'+p.title+'" loading="lazy"><div class="cap"><b>'+p.title+'</b><span>'+p.cat+'</span></div></a>'}).join('');
    f.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;
      f.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});
      g.querySelectorAll('.card').forEach(function(c){c.classList.toggle('hide',b.dataset.c!=='همه'&&c.dataset.c!==b.dataset.c)});
    });
  }
  if(page==='project'){
    var id=new URLSearchParams(location.search).get('p'),i=P.findIndex(function(p){return p.id===id});
    var box=document.getElementById('proj');
    if(i<0){box.innerHTML='<p>پروژه پیدا نشد. <a class="back" href="index.html">بازگشت به نمونه‌کارها</a></p>';return}
    var p=P[i],prev=P[(i-1+P.length)%P.length],next=P[(i+1)%P.length];
    document.title=p.title+' — '+S.name;
    box.innerHTML='<a class="back" href="index.html">→ همه کارها</a><div class="ptitle"><h1>'+p.title+'</h1></div>'+
      '<div class="meta"><span>دسته: <b>'+p.cat+'</b></span><span>نقش: <b>'+p.role+'</b></span></div><p class="pdesc">'+p.desc+'</p>'+
      '<div class="gallery">'+p.images.map(function(m){return '<a href="img/'+m+'.jpg" target="_blank" rel="noopener"><img src="img/'+m+'.jpg" alt="'+p.title+'" loading="lazy" class="'+(/banner/.test(m)?'wide':'')+'"></a>'}).join('')+'</div>'+
      '<div class="pnav"><a href="project.html?p='+next.id+'">→ '+next.title+'</a><a href="project.html?p='+prev.id+'">'+prev.title+' ←</a></div>';
  }
  if(page==='contact'){
    var cp=document.getElementById('copy');
    if(cp)cp.addEventListener('click',function(){
      (navigator.clipboard?navigator.clipboard.writeText(S.email):Promise.reject()).then(function(){cp.textContent='کپی شد ✓'},function(){cp.textContent=S.email});
      setTimeout(function(){cp.textContent='کپی ایمیل'},2200);
    });
  }
})();
