(function(){
  var W=1672,H=941,stage=document.getElementById('stage');
  function sc(){return Math.min(innerWidth/W,innerHeight/H);}
  function place(){var s=sc();stage.style.transform='translate('+(-W*s/2)+'px,'+(-H*s/2)+'px) scale('+s+')';}
  function fit(){
    place();var s=sc();
    stage.querySelectorAll('[data-fit]').forEach(function(el){
      var target=+el.dataset.fit,ls=+el.dataset.ls||0,probe=100;
      el.style.fontSize=probe+'px';el.style.letterSpacing=ls+'em';
      var inner=el.querySelector('.inner')||el,r=document.createRange();r.selectNodeContents(inner);
      var w=r.getBoundingClientRect().width/s-ls*probe;if(!(w>0))return;
      var fs=probe*target/w,h=+el.dataset.h||Math.ceil(fs*1.6);
      el.style.fontSize=fs+'px';el.style.height=h+'px';el.style.top=(+el.dataset.cy-h/2)+'px';el.style.left=el.dataset.left+'px';
      el.style.display='flex';el.style.alignItems='center';
    });
  }
  var tl;
  function A(n){return stage.querySelectorAll('[data-a="'+n+'"]');}
  function build(){
    gsap.set(stage.querySelectorAll('[data-a]'),{opacity:0});
    gsap.set(A('t'),{opacity:1,yPercent:110});
    ['eyebrow','sci','pipe'].forEach(function(g){gsap.set(stage.querySelectorAll('.px[data-a="'+g+'"]'),{scaleX:0,opacity:1});});
    gsap.set(A('logo'),{y:10});gsap.set(A('nav'),{y:8});gsap.set(A('para'),{y:12});gsap.set(A('badge'),{scale:.94,transformOrigin:'50% 50%'});
    ['sci','pipe','card','foot','pill'].forEach(function(g){gsap.set(stage.querySelectorAll('[data-a="'+g+'"]:not(.px)'),{y:12});});
    gsap.fromTo('#plate',{scale:1.012,transformOrigin:'65% 40%'},{scale:1,duration:4.5,ease:'power1.out'});
    var t=gsap.timeline({defaults:{ease:'power2.out'}});
    t.to(A('logo'),{opacity:1,y:0,duration:.7},.15)
     .to(A('nav'),{opacity:1,y:0,duration:.5,stagger:.05},.5)
     .to(stage.querySelectorAll('[data-a="eyebrow"]:not(.px)'),{opacity:1,duration:.6},.9).to(stage.querySelectorAll('.px[data-a="eyebrow"]'),{scaleX:1,duration:.7},.9)
     .to(A('t'),{yPercent:0,duration:.8,stagger:.18,ease:'power3.out'},1.05)
     .to(A('para'),{opacity:1,y:0,duration:.6,stagger:.1},1.8)
     .to(A('badge'),{opacity:1,scale:1,duration:.7},2.0)
     .to(A('sci'),{opacity:1,y:0,scaleX:1,duration:.55,stagger:.06},2.2)
     .to(A('pipe'),{opacity:1,y:0,scaleX:1,duration:.55,stagger:.06},2.45)
     .to(A('card'),{opacity:1,y:0,duration:.5,stagger:.05},2.7)
     .to(A('cbg'),{opacity:1,duration:.7,ease:'power1.inOut'},2.85)
     .to(A('foot'),{opacity:1,y:0,duration:.5,stagger:.04},3.0)
     .to(A('pill'),{opacity:1,y:0,duration:.6,stagger:.1},3.4);
    return t;
  }
  function start(){
    if(tl)tl.kill();fit();
    if(!window.gsap||matchMedia('(prefers-reduced-motion:reduce)').matches){document.documentElement.classList.remove('js');return;}
    tl=build();
  }
  addEventListener('resize',fit);
  addEventListener('keydown',function(e){if(e.key==='r'||e.key==='R')start();});
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(start);
})();
