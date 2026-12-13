(function(){
  /* build the project cards from js/projects.js */
  (function(){
    var track=document.getElementById('htrack'),list=window.PROJECTS||[];
    function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
    function link(url,label,pri){var a=el('a',pri?'pri':'',label);a.href=url;a.target='_blank';a.rel='noopener';return a}
    list.forEach(function(p,i){
      var card=el('article','card');card.tabIndex=0;
      var th=el('div','thumb');th.style.setProperty('--g',p.grad||'var(--g1)');
      th.appendChild(el('span','tag',p.tag||''));
      if(p.logo&&!p.image){th.classList.add('has-logo');var pl=el('span','plate');var lg=el('img','',null);lg.src=p.logo;lg.alt=p.title+' logo';pl.appendChild(lg);th.appendChild(pl)}
      if(p.image){th.classList.add('has-img');var im=el('img','shot');im.src=p.image;im.alt=p.title+' screenshot';im.loading='lazy';th.appendChild(im)}
      else if(!p.logo){if(p.snip)th.appendChild(el('div','snip',p.snip));th.appendChild(el('span','mod',p.mod||''))}
      th.appendChild(el('span','hint-i','Hover for details'));
      card.appendChild(th);
      var info=el('div','card-info');info.appendChild(el('span','n',String(i+1).padStart(2,'0')));
      var box=el('div');box.appendChild(el('h3','',p.title));box.appendChild(el('small','',p.meta||''));box.appendChild(el('p','',p.summary||''));
      info.appendChild(box);card.appendChild(info);
      var ov=el('div','ov');
      var s1=el('div');s1.appendChild(el('h4','','What I did'));var ul=el('ul');(p.did||[]).forEach(function(t){ul.appendChild(el('li','',t))});s1.appendChild(ul);ov.appendChild(s1);
      var s2=el('div');s2.appendChild(el('h4','','Built with'));var ch=el('div','chips');(p.stack||[]).forEach(function(t){ch.appendChild(el('span','',t))});s2.appendChild(ch);ov.appendChild(s2);
      var ln=el('div','links');
      if(p.live)ln.appendChild(link(p.live,'Live site \u2197',true));
      if(p.github)ln.appendChild(link(p.github,'GitHub \u2197',!p.live));
      if(!p.live&&!p.github&&p.note)ln.appendChild(el('span','note',p.note));
      if(ln.children.length)ov.appendChild(ln);
      card.appendChild(ov);
      card.addEventListener('click',function(e){if(e.target.closest('a'))return;var o=card.classList.contains('open');[].forEach.call(track.children,function(c){c.classList.remove('open')});if(!o)card.classList.add('open')});
      card.addEventListener('keydown',function(e){if(e.key==='Escape')card.classList.remove('open')});
      track.appendChild(card);
    });
    var hs=document.getElementById('hscroll');if(hs)hs.style.setProperty('--n',Math.max(list.length,1));
  })();

  /* Light / Night switch */
  (function(){
    var root=document.documentElement,btn=document.getElementById('mode');
    function label(){btn.textContent='Mode: '+(root.getAttribute('data-mode')==='night'?'Oracle':'Terminal')}
    label();
    btn.addEventListener('click',function(){
      var n=root.getAttribute('data-mode')==='night'?'light':'night';
      root.setAttribute('data-mode',n);try{localStorage.setItem('mode',n)}catch(e){}label();
    });
  })();

  var off=false;try{off=localStorage.getItem('motion')==='off'}catch(e){}
  var reduce=off;
  if(off)document.documentElement.classList.add('nomo');
  var mo=document.getElementById('motion');
  mo.textContent='Motion: '+(off?'off':'on');
  mo.addEventListener('click',function(){try{localStorage.setItem('motion',off?'on':'off')}catch(e){}location.reload()});
  var vh=function(){return window.innerHeight};
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};

  /* reveal on scroll: only below-the-fold items start hidden */
  var items=[].slice.call(document.querySelectorAll('[data-r]'));
  if(!reduce&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.remove('pre');io.unobserve(e.target)}})},{threshold:.12});
    items.forEach(function(el){
      if(el.getBoundingClientRect().top>vh()*.92){el.classList.add('pre');io.observe(el)}
    });
  }

  /* count up */
  var counts=[].slice.call(document.querySelectorAll('[data-count]'));
  if(!reduce&&'IntersectionObserver' in window){
    var co=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting)return; co.unobserve(e.target);
      var el=e.target,to=+el.dataset.count,suf=el.dataset.suf||'',t0=performance.now();
      (function tick(t){var p=clamp((t-t0)/1200,0,1),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=v+suf;if(p<1)requestAnimationFrame(tick)})(t0);
    })},{threshold:.6});
    counts.forEach(function(el){co.observe(el)});
  }

  /* cursor arrows drift with the pointer */
  var curs=[].slice.call(document.querySelectorAll('.cur'));
  if(!reduce){
    window.addEventListener('pointermove',function(e){
      var x=e.clientX/window.innerWidth-.5,y=e.clientY/vh()-.5;
      curs.forEach(function(c){var m=+c.dataset.m;c.style.transform='translate('+(x*m*2)+'px,'+(y*m*2)+'px)'});
    },{passive:true});
  }

  var bar=document.getElementById('bar'),big=document.getElementById('bigname'),por=document.getElementById('portrait'),
      marq=document.getElementById('marq'),hs=document.getElementById('hscroll'),track=document.getElementById('htrack'),
      steps=document.getElementById('steps'),win=document.getElementById('win'),
      lis=[].slice.call(steps.children),lns=[].slice.call(win.querySelectorAll('.ln')),
      links=[].slice.call(document.querySelectorAll('nav ul a')),
      secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});

  function frame(){
    var y=window.scrollY,H=document.documentElement.scrollHeight-vh();
    bar.style.transform='scaleX('+clamp(y/Math.max(H,1),0,1)+')';
    if(!reduce){
      var hp=clamp(y/(vh()*.9),0,1.4);
      big.style.transform='translateX('+(-hp*40)+'px)';
      por.style.transform='translateY('+(-y*.08)+'px) rotate('+(-2+hp*2.5)+'deg)';
      marq.style.transform='translateX('+(-y*.45)+'px)';
    }
    /* pinned horizontal gallery (desktop) */
    if(!reduce){
      var r=hs.getBoundingClientRect(),span=hs.offsetHeight-vh(),p=clamp(-r.top/Math.max(span,1),0,1),
          dist=Math.max(track.scrollWidth-window.innerWidth,0);
      track.style.transform='translateX('+(-p*dist)+'px)';
    }else{track.style.transform=''}
    /* timeline draw */
    var sr=steps.getBoundingClientRect(),tp=clamp((vh()*.62-sr.top)/Math.max(sr.height,1),0,1);
    if(reduce)tp=1;
    steps.style.setProperty('--tp',tp);
    lis.forEach(function(li,i){li.classList.toggle('on',tp>=(i+.35)/lis.length||reduce)});
    /* code lines typed by scroll */
    var wr=win.getBoundingClientRect(),cp=clamp((vh()*.85-wr.top)/(wr.height+vh()*.25),0,1);
    if(reduce)cp=1;
    lns.forEach(function(l,i){l.classList.toggle('on',cp>=(i+1)/lns.length*.98)});
    /* nav highlight */
    var cur=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<vh()*.4)cur=i});
    links.forEach(function(a,i){a.classList.toggle('act',i===cur)});
  }
  var tick=false;
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;frame()})}},{passive:true});
  window.addEventListener('resize',frame);
  frame();

  /* copy buttons */
  [].slice.call(document.querySelectorAll('[data-copy]')).forEach(function(b){
    var label=b.textContent;
    b.addEventListener('click',function(){
      var t=b.dataset.copy;
      function done(){b.textContent='Copied';setTimeout(function(){b.textContent=label},1600)}
      try{navigator.clipboard.writeText(t).then(done,function(){b.textContent=t})}catch(e){b.textContent=t}
    });
  });

  /* certificate lightbox */
  var lb=document.getElementById('lb'),lbi=document.getElementById('lbi');
  function closeLb(){lb.hidden=true;lbi.removeAttribute('src')}
  [].slice.call(document.querySelectorAll('.cv')).forEach(function(b){
    b.addEventListener('click',function(){lbi.src=b.dataset.full;lbi.alt=b.querySelector('img').alt;lb.hidden=false;document.getElementById('lbx').focus()});
  });
  lb.addEventListener('click',closeLb);
  window.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)closeLb()});
})();

/* ghost cursors: intro, wandering visitors, scripted selection */
(function(){
  var off=false;try{off=localStorage.getItem('motion')==='off'}catch(e){}
  if(off)return;
  var layer=document.getElementById('ghosts'),hero=document.getElementById('top');
  if(!layer||!hero)return;
  var ARROW='<svg viewBox="0 0 20 20"><path d="M3 2l13 7.4-5.8 1.7L7.8 17.5z" fill="var(--c)" style="stroke:var(--ink)" stroke-width="1.3" stroke-linejoin="round"/></svg>';
  var rnd=function(a,b){return a+Math.random()*(b-a)};
  var sleep=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
  var inView=true;
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){inView=es[0].isIntersecting},{threshold:0}).observe(hero)}
  async function visible(){while(!inView||document.hidden)await sleep(400)}

  function size(){layer.style.height=(hero.offsetTop+hero.offsetHeight)+'px'}
  size();window.addEventListener('resize',size);window.addEventListener('load',size);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(size);

  function make(host,name,color,x,y){
    var el=document.createElement('div');el.className='gc';el.style.setProperty('--c',color);
    el.innerHTML=ARROW+(name?'<span class="gn">'+name+'</span>':'');
    el.style.transform='translate('+x+'px,'+y+'px)';host.appendChild(el);
    return {el:el,x:x,y:y};
  }
  function go(a,x,y,dur){a.x=x;a.y=y;a.el.style.setProperty('--t',dur+'s');a.el.style.transform='translate('+x+'px,'+y+'px)'}
  function tap(a,host){
    var t=document.createElement('div');t.className='tap';t.style.left=(a.x+3)+'px';t.style.top=(a.y+2)+'px';
    t.style.setProperty('--c',a.el.style.getPropertyValue('--c'));(host||layer).appendChild(t);setTimeout(function(){t.remove()},800);
  }

  /* intro: cursors fly in and gather around the mark while the page scans */
  var loader=document.getElementById('loader'),lc=document.getElementById('lc');
  if(loader&&!document.documentElement.classList.contains('noloader')){
    var cols=['var(--cur1)','var(--cur2)','var(--cur3)','var(--cur4)','var(--fg)','var(--cur1)','var(--cur2)'],W=innerWidth,H=innerHeight,cx=W/2,cy=H/2-6,ps=[];
    cols.forEach(function(col,i){
      var side=i%4,sx=side===0?-40:side===1?W+20:rnd(0,W),sy=side===2?-40:side===3?H+20:rnd(0,H);
      ps.push(make(lc,'',col,sx,sy));
    });
    setTimeout(function(){ps.forEach(function(p,i){var ang=i/ps.length*Math.PI*2,r=Math.min(W,H)*.2;go(p,cx+Math.cos(ang)*r-8,cy+Math.sin(ang)*r-8,rnd(1.1,1.6))})},120);
    setTimeout(function(){ps.forEach(function(p,i){var ang=i/ps.length*Math.PI*2;go(p,cx+Math.cos(ang)*46-8,cy+Math.sin(ang)*46-8,.7)})},1500);
    setTimeout(function(){ps.forEach(function(p){tap(p,lc)})},2000);
    setTimeout(function(){loader.classList.add('out')},2500);
    setTimeout(function(){loader.remove()},3300);
  }

  /* visitors */
  var T0=document.documentElement.classList.contains('noloader')?400:2700;
  var small=innerWidth<700;
  var cast=[['Recruiter','var(--cur1)'],['Tech Lead','var(--cur2)'],['Client','var(--cur3)'],['HR','var(--cur4)']].slice(0,small?3:4);
  var sel=document.createElement('div');sel.className='sel';sel.innerHTML='<i></i><i></i><i></i><i></i><b></b>';layer.appendChild(sel);
  var rect=function(el){var a=el.getBoundingClientRect(),b=layer.getBoundingClientRect();return {x:a.left-b.left,y:a.top-b.top,w:a.width,h:a.height}};
  var clampX=function(x){return Math.max(8,Math.min(layer.clientWidth-90,x))};

  setTimeout(function(){
    size();
    var W=layer.clientWidth,H=layer.clientHeight;
    var actors=cast.map(function(c,i){var a=make(layer,c[0],c[1],rnd(W*.1,W*.9),H+30);a.name=c[0];return a});

    /* the first visitor edits the page: picks elements and selects them */
    (async function(){
      var a=actors[0],navs=[].slice.call(document.querySelectorAll('nav ul a'));
      var steps=[
        {el:function(){return navs[0]},nav:1},
        {el:function(){return document.getElementById('bigname')},label:'Heading \u00b7 Display'},
        {el:function(){return hero.querySelector('.role')},label:'Text \u00b7 Role'},
        {el:function(){return document.getElementById('portrait')},label:'Image \u00b7 3:4'},
        {el:function(){return hero.querySelector('.btn')},label:'Button \u00b7 Primary'},
        {el:function(){return hero.querySelector('.stats')},label:'Group \u00b7 Stats'},
        {el:function(){return navs[2]},nav:1}
      ];
      while(true){
        for(var i=0;i<steps.length;i++){
          await visible();
          var st=steps[i],el=st.el(),r=rect(el);
          if(st.nav){
            sel.classList.remove('show');
            go(a,clampX(r.x+r.w*.5),r.y+r.h*.5,1.4);await sleep(1500);
            tap(a);el.classList.add('flash');await sleep(900);el.classList.remove('flash');await sleep(500);
          }else{
            go(a,clampX(r.x+r.w-12),r.y+r.h-10,1.4);await sleep(1500);
            tap(a);
            sel.style.left=r.x+'px';sel.style.top=r.y+'px';sel.style.width=r.w+'px';sel.style.height=r.h+'px';
            sel.lastChild.textContent=st.label;sel.classList.add('show');
            await sleep(1900);
          }
        }
      }
    })();

    /* the others just look around */
    actors.slice(1).forEach(function(a,k){
      (async function(){
        await sleep(300+k*500);
        while(true){
          await visible();
          var W=layer.clientWidth,H=layer.clientHeight,x=rnd(W*.04,W*.92),y=rnd(70,Math.max(120,H-50)),d=rnd(1.3,2.6);
          go(a,x,y,d);await sleep(d*1000+60);
          if(Math.random()<.45){tap(a);}
          await sleep(rnd(500,1500));
        }
      })();
    });
  },T0);
})();
