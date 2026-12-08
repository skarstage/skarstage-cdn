/* Isitraukta is gyvos svetaines */
(function(){
  /* ===== CONFIG: tekstus galima keisti cia ===== */
  var CONFIG={
    heroSubtitle:'Scen\u0173 bei pakyl\u0173 nuoma, Layher konstrukcijos, montavimas ir demontavimas j\u016bs\u0173 renginiui',
    sizesEyebrow:'Standartin\u0117s scenos',
    sizesTitle:'Keturi lauko scen\u0173 dyd\u017eiai',
    sizesLead:'Tinka koncertams, festivaliams, miesto \u0161vent\u0117ms ir \u012fmoni\u0173 renginiams. Kitokiems poreikiams \u2013 individual\u016bs Layher sprendimai.',
    sizes:[[6,4],[8,6],[10,8],[12,10]],
    systems:['LAYHER','ALUSTAGE'],
    ctaText:'Gauti pasi\u016blym\u0105',
    ctaHref:'#uzklausa',
    heroId:'ai-RfWFZS'
  };
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var path='';

  function onScroll(){document.documentElement.classList.toggle('sk-scrolled',window.scrollY>40);}
  window.addEventListener('scroll',onScroll,{passive:true});

  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){
    es.forEach(function(e){ if(!e.isIntersecting) return; e.target.classList.add('sk-in'); if(e.target.hasAttribute('data-sk-count')) count(e.target); io.unobserve(e.target); });
  },{threshold:.2}):null;
  function watch(el){ if(io&&!reduced){io.observe(el);} else {el.classList.add('sk-in'); if(el.hasAttribute('data-sk-count')) el.textContent=el.getAttribute('data-sk-count');} }
  function count(el){
    var to=+el.getAttribute('data-sk-count'); if(reduced){el.textContent=to;return;}
    var t0=null,d=1400; function step(t){ if(!t0)t0=t; var p=Math.min((t-t0)/d,1); el.textContent=Math.round(to*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(step); } requestAnimationFrame(step);
  }

  function gpos(el){
    var le=el.closest('.layout-element'), st=le?(le.getAttribute('style')||''):'';
    var c=st.match(/--grid-column:\s*(\d+)\s*\/\s*(\d+)/), r=st.match(/--grid-row:\s*(\d+)\s*\/\s*(\d+)/);
    return c?{c0:+c[1],c1:+c[2],r0:r?+r[1]:0,r1:r?+r[2]:0}:null;
  }
  function cards(block,titles){
    var imgs=[].slice.call(block.querySelectorAll('.layout-element__component--GridImage'));
    if(!imgs.length||imgs.length!==titles.length) return;
    var used=[];
    imgs.forEach(function(img){
      var a=gpos(img), best=-1, bs=-1e9;
      titles.forEach(function(t,j){
        if(used.indexOf(j)>-1) return; var b=gpos(t), sc;
        if(a&&b){ sc=(Math.min(a.c1,b.c1)-Math.max(a.c0,b.c0))*100-Math.min(Math.abs(b.r0-a.r1),Math.abs(a.r0-b.r1)); }
        else { var r=img.getBoundingClientRect(),q=t.getBoundingClientRect(); sc=-Math.abs((q.left+q.width/2)-(r.left+r.width/2))-Math.abs(q.top-r.bottom)*0.5; }
        if(sc>bs){bs=sc;best=j;}
      });
      if(best<0) return; used.push(best); var tb=titles[best];
      img.classList.add('sk-card');
      if(!img.querySelector('.sk-card-title')){
        var t=tb.firstElementChild?tb.firstElementChild.cloneNode(true):document.createElement('p');
        if(!tb.firstElementChild) t.textContent=tb.innerText;
        t.classList.add('sk-card-title'); img.appendChild(t);
      }
      var le=tb.closest('.layout-element'); if(le) le.classList.add('sk-hidden-title');
    });
  }

  function nav(){
    [].forEach.call(document.querySelectorAll('.block-header a.item-content'),function(a){
      var p=(a.pathname||'').replace(/\/+$/,''); a.classList.toggle('sk-active',p===path);
    });
  }

  function home(){
    var hero=document.getElementById(CONFIG.heroId); if(!hero) return;
    /* Paantraste dabar gyvena tik virsutineje juostoje (SKP-HEADER-SUB). Hero dalyje jos NEkurti: ji sukele sokinejima. */
    var titles=[].slice.call(hero.querySelectorAll('.layout-element__component--GridTextBox')).filter(function(t){return !t.querySelector('h1');});
    cards(hero,titles);
    if(!document.getElementById('sk-sizes')){
      var sec=document.createElement('div'); sec.id='sk-sizes'; sec.setAttribute('role','region'); sec.className='sk-sizes';
      var html='<div class="sk-wrap"><p class="sk-eyebrow sk-reveal">'+CONFIG.sizesEyebrow+'</p><h2 class="sk-h2 sk-reveal">'+CONFIG.sizesTitle+'</h2><p class="sk-lead sk-reveal">'+CONFIG.sizesLead+'</p><div class="sk-grid">';
      CONFIG.sizes.forEach(function(s){ html+='<div class="sk-size sk-reveal"><p class="sk-size-dim">'+s[0]+'\u00d7'+s[1]+'<small>m</small></p><p class="sk-size-area"><b data-sk-count="'+(s[0]*s[1])+'">0</b> m\u00b2 scenos ploto</p></div>'; });
      html+='<div class="sk-size sk-foh sk-reveal"><p class="sk-size-dim">Operatorin\u0117 - FOH</p><p class="sk-size-area">4\u00d74 ir 6\u00d74 m</p></div>';
      html+='</div><div class="sk-cta-row sk-reveal"><p class="sk-systems">Dirbame su'+CONFIG.systems.map(function(x){return ' <b>'+x+'</b>';}).join(' \u00b7')+'</p><a class="sk-btn" href="'+CONFIG.ctaHref+'">'+CONFIG.ctaText+'</a></div></div>';
      sec.innerHTML=html; hero.insertAdjacentElement('afterend',sec);
      [].forEach.call(sec.querySelectorAll('.sk-reveal,[data-sk-count]'),watch);
      [].forEach.call(sec.querySelectorAll('.sk-size'),function(c,i){c.style.transitionDelay=(i*0.1)+'s';});
    }
  }


  /* ===== Logotipas: is hero i virsutine juosta ===== */
  var fly=null, slot=null;
  function headerLogo(){ var l=[].slice.call(document.querySelectorAll('.block-header-logo__image')).filter(function(i){var r=i.getBoundingClientRect();return r.width>0&&r.height>0;}); return l[0]||null; }
  function measureSlot(){
    var hero=document.getElementById(CONFIG.heroId); if(!hero) return null; var h1=hero.querySelector('h1'); if(!h1) return null;
    var box=h1.closest('.layout-element__component')||h1, r=box.getBoundingClientRect(), hl=headerLogo(); if(!hl) return null;
    /* Builder ieinant animacija slenka teksta (translateY): matuojam GALUTINE vieta, kad logotipas nesoktu */
    var ty=0; try{ var le=box.closest('.layout-element'); if(le){ ty=new DOMMatrix(getComputedStyle(le).transform).m42||0; } }catch(e){}
    r={top:r.top-ty,left:r.left,width:r.width,height:r.height};
    var ratio=(hl.naturalWidth&&hl.naturalHeight)?hl.naturalWidth/hl.naturalHeight:2.08;
    var mobile=window.innerWidth<=920, h=Math.min(r.height*(mobile?1.9:1.15), (r.width*(mobile?0.62:0.9))/ratio), w=h*ratio;
    return {top:r.top+window.scrollY+(r.height-h)/2-(mobile?6:0), left:r.left+(r.width-w)/2, w:w, h:h};
  }
  function updateFly(){
    if(!fly||!slot) return; var hl=headerLogo(); if(!hl) return;
    var t=hl.getBoundingClientRect(), D=Math.max(1,slot.top-t.top), p=Math.min(1,Math.max(0,window.scrollY/D)), e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
    fly.style.top=(slot.top+(t.top-slot.top)*e)+'px'; fly.style.left=(slot.left+(t.left-slot.left)*e)+'px';
    fly.style.width=(slot.w+(t.width-slot.w)*e)+'px'; fly.style.height=(slot.h+(t.height-slot.h)*e)+'px';
    var docked=p>=1; document.documentElement.classList.toggle('sk-logo-docked',docked); fly.style.opacity=docked?'0':'1';
  }
  function logoHome(){
    var hl=headerLogo(); if(!hl||!hl.complete) return;
    document.documentElement.classList.add('sk-home');
    if(!fly||!document.body.contains(fly)){ fly=document.createElement('img'); fly.className='sk-flylogo'; fly.alt=''; fly.setAttribute('aria-hidden','true'); document.body.appendChild(fly); }
    if(fly.src!==(hl.currentSrc||hl.src)) fly.src=hl.currentSrc||hl.src;
    slot=measureSlot(); updateFly();
  }
  function logoOff(){ document.documentElement.classList.remove('sk-home','sk-logo-docked'); if(fly&&fly.parentNode) fly.parentNode.removeChild(fly); fly=null; slot=null; }
  var raf=0; window.addEventListener('scroll',function(){ if(raf) return; raf=requestAnimationFrame(function(){raf=0; updateFly();}); },{passive:true});
  window.addEventListener('resize',function(){ if(fly){ slot=measureSlot(); updateFly(); } });

  function projects(){
    var blocks=new Set();
    [].forEach.call(document.querySelectorAll('.layout-element__component--GridImage'),function(c){var b=c.closest('section'); if(b) blocks.add(b);});
    blocks.forEach(function(b){ cards(b,[].slice.call(b.querySelectorAll('.layout-element__component--GridTextBox')).filter(function(t){return t.querySelector('h3');})); });
  }

  function hydrated(){ var m=document.querySelector('main.page'), isl=m&&m.closest('astro-island'); return !isl||!isl.hasAttribute('ssr'); }
  function run(){ path=location.pathname.replace(/\/+$/,''); onScroll(); if(!hydrated()){ setTimeout(later,300); return; } nav(); if(path===''){ home(); logoHome(); } else { logoOff(); } if(/igyvendinti-projektai/.test(path)) projects(); }
  var tm; function later(){clearTimeout(tm);tm=setTimeout(run,250);}
  if(document.readyState!=='loading') later(); else document.addEventListener('DOMContentLoaded',later);
  window.addEventListener('load',later);
  new MutationObserver(later).observe(document.documentElement,{childList:true,subtree:true});
})();

/* SKP-GALERIJA v7 */(function(){
  var BASE='https://assets.zyrosite.com/aFFBRQI4wQj8Hs5K/';
  var CDN='https://skarstage.github.io/skarstage-cdn/img/';
  function u(f){return /^(adrina|ebit|ewa|as|mk|agro)-/.test(f)?CDN+f:BASE+f;}
  var PROJECTS=[
    {title:'Tesonet House Party 2026',text:"Tesonet House Party 2026💥\nDžiaugiamės galėdami prisidėti prie šio įspūdingo renginio įgyvendinimo.\nŠiam projektui panaudojome net 10 tonų „Layher\" konstrukcijų bei sumontavome unikalią stogo sistemą, užtikrinančią saugumą, stabilumą ir išskirtinį vizualinį rezultatą.\nDidžiuojamės galėdami būti tokių aukšto lygio renginių dalimi. Ačiū už pasitikėjimą!\nTai gali būti ir jūsų renginio scena!",photos:['tesonet-1-cY7CaQYUaibOPx5o.jpg','tesonet-2-GhPoaDOkhILRWTag.jpg','tesonet-3-IBXSouTTc23rWCH6.jpg','tesonet-4-dk50kePnqf7HldNW.jpg','tesonet-5-5dG3OaWETNCQCuSq.jpg']},
    {title:'SOLO ANSAMBLIS | KAUNAS',text:"SOLO ANSAMBLIS | KAUNAS\nSTAGE: 10x8 - skarstage",photos:['solo-1-ADoc4ZBcNi3UDLhq.jpg','solo-2-6Hubh9An2CS9dsva.jpg','solo-3-tQt1SyYbTJATKDcB.jpg','solo-4-ScksEEZAl8RKpv6w.jpg','solo-5-dxOHkQfLKIXnxfwb.jpg','solo-6-zbjluDxyYTKjSaWQ.jpg']},
    {title:'Fluxus Festivalis 2026',text:"Rugsėjo 19-ąją Parodos kalnas vienam vakarui nuskriejo į kitą orbitą, kurioje puodai ir šaukštai prabyla muzika, pilys statomos iš dėžių, o žvaigždės vaikšto tarp žmonių! Džiaugiamės galėję prisidėti ir mes prie šio renginio! Renginio infrastruktūrai panaudojome Layher sistemą, užtikrinančią patikimą ir saugią konstrukciją. Ačiū Kauno menininkų namai už pasitikėjimą ir galimybę būti šio renginio dalimi!",photos:['fluxus-1-pPVfIrwCqLjJ7wnh.jpg','fluxus-2-QYALYBjb3fcOswTF.jpg','fluxus-3-J6GkYcJVtmzSETFk.jpg','fluxus-4-nh1mgdDYHgVvNsaD.jpg','fluxus-5-Cpp0IVWbyXMm9IcL.jpg','fluxus-6-ax072FMwkj8Zd87s.jpg','fluxus-7-5f3IQmFeyZR8ZsCU.jpg']},
    {title:'Adrina – Dainų slėnis 2026',text:"Vienas didžiausių mūsų šios vasaros projektų - įspūdinga beveik 600 m² scena, kuriai pastatyti panaudota daugiau nei 40 tonų „Layher“ konstrukcijų. Ir visa tai - vienai vakaro žvaigždei, Adrinai.\nDžiaugiamės galėję prisidėti prie šio didelio projekto įgyvendinimo. Mums tai buvo ne tik atsakingas darbas, bet ir rimtas iššūkis, pareikalavęs bemiegių naktų, profesionalumo bei komandinio darbo.",photos:['adrina-1.jpg','adrina-2.jpg','adrina-3.jpg','adrina-4.jpg']},
    {title:'EBIT vadovų konferencija Latvijoje 🇱🇻',text:"Turėjome galimybę prisidėti prie EBIT vadovų konferencijos Latvijoje, kur susitiko verslo ir organizacijų lyderiai iš įvairių šalių.\nMūsų tikslas buvo pastatyti 23 m ilgio Layher konstrukciją bei paruošti ją tolesniam LED ekrano ir šviesos montažui.",photos:['ebit-1.jpg','ebit-2.jpg','ebit-3.jpg','ebit-4.jpg']},
    {title:'EWA (East West Agro) 20 metų gimtadienis',text:"Džiaugiamės galėję prisidėti prie tokios įspūdingos šventės.\nRenginiui pastatėme 20x4m „Layher“ konstrukciją LED ekranui, dvi 8×2 m „Layher“ scenos pakylas, taip pat pasirūpinome scenos dekoravimu su plexiglass elementais ir juodomis medžiagomis.",photos:['ewa-1.jpg','ewa-2.jpg','ewa-3.jpg','ewa-4.jpg','ewa-5.jpg','ewa-6.jpg','ewa-7.jpg','ewa-8.jpg','ewa-9.jpg']},
    {title:'AŠ - DALIS TAVĘS',text:"Vasario 16 dieną mūsų komanda turėjo rimtą iššūkį pastatyti - 300 kv. m layher sceną su dekoru Žalgirio arenoje.\nDidelis plotas, preciziškas planavimas, suderintos konstrukcijos ir detalės, kurios turi veikti be klaidų. Kiekvienas sprendimas buvo apgalvotas taip, kad scena ne tik atrodytų įspūdingai, bet ir būtų techniškai nepriekaištinga.\nDidžiuojamės komanda, kuri tokius projektus paverčia realybe. Rezultatas kalba pats už save.",photos:['as-1.jpg','as-2.jpg','as-3.jpg','as-4.jpg']},
    {title:'Martynas Kavaliauskas - Arena Show',text:"Džiaugiamės galėję prisidėti prie koncertinio turo įgyvendinimo, užtikrinant profesionalią scenos Layher konstrukciją bei sceninį dekorą. Mūsų komandos sprendimai padėjo sukurti saugią, vizualiai įtaigią ir technologiškai patikimą scenos erdvę, atitinkančią aukščiausius areninių pasirodymų standartus.\nOrganizatorius: Kavaliauskas Music Group",photos:['mk-1.jpg','mk-2.jpg','mk-3.jpg','mk-4.jpg','mk-5.jpg']},
    {title:'🌾 Didžiosios lauko dienos 2025',text:"Kartu su Agrokoncernas – ateitį kuriame kartu.\n16x26x3 m konstrukcija su dvigubu kraigu.\nDėkojame už pasitikėjimą!",photos:['agro-1.jpg','agro-2.jpg','agro-3.jpg']}
  ];
  function hydrated(){var m=document.querySelector('main.page');var isl=m&&m.closest('astro-island');return !isl||!isl.hasAttribute('ssr');}
  function hideOld(sec,heading){
    [].forEach.call(sec.querySelectorAll('img'),function(im){
      if(getComputedStyle(im).position==='fixed')return;
      if(im.getBoundingClientRect().width<60)return;
      var t=im,target=null;
      for(var i=0;i<7&&t&&t!==sec;i++){ if(getComputedStyle(t).gridRow!=='auto' && !(heading&&t.contains(heading))) target=t; t=t.parentElement; }
      if(target)target.classList.add('skp-oldhide');
    });
    [].forEach.call(sec.querySelectorAll('*'),function(el){
      if(el.children.length===0 && (el.textContent||'').trim()==='\u2192'){
        var g=el; for(var i=0;i<5;i++){ if(getComputedStyle(g).gridRow!=='auto' && !(heading&&g.contains(heading)))break; if(g.parentElement&&g.parentElement!==sec)g=g.parentElement; }
        g.classList.add('skp-oldhide');
      }
    });
  }
  var idx=0,cur=null;
  function show(i){var lb=document.getElementById('skp-lb');if(!lb||!cur)return;var tr=lb.querySelector('.skp-track');var n=cur.photos.length;idx=(i+n)%n;tr.style.transform='translateX('+(-idx*100)+'%)';var c=lb.querySelector('.skp-counter');if(c)c.textContent=(idx+1)+' / '+n;}
  function openLB(p){cur=p;idx=0;
    var lb=document.getElementById('skp-lb');
    if(!lb){lb=document.createElement('div');lb.id='skp-lb';
      lb.innerHTML='<button class="skp-close" aria-label="Uždaryti">\u00D7</button><div class="skp-lb-inner"><h2 class="skp-lb-title"></h2><p class="skp-lb-text"></p><div class="skp-slider"><div class="skp-track"></div><button class="skp-nav skp-prev" aria-label="Atgal">\u2039</button><button class="skp-nav skp-next" aria-label="Pirmyn">\u203A</button><div class="skp-counter"></div></div></div>';
      document.body.appendChild(lb);
      lb.querySelector('.skp-close').onclick=closeLB;
      lb.querySelector('.skp-prev').onclick=function(){show(idx-1);};
      lb.querySelector('.skp-next').onclick=function(){show(idx+1);};
      lb.onclick=function(e){if(e.target===lb)closeLB();};
      document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')closeLB();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1);});
      var sx=0;var sl=lb.querySelector('.skp-slider');
      sl.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
      sl.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40){show(idx+(dx<0?1:-1));}},{passive:true});
    }
    lb.querySelector('.skp-lb-title').textContent=p.title;
    lb.querySelector('.skp-lb-text').textContent=p.text;
    var tr=lb.querySelector('.skp-track');tr.innerHTML='';tr.style.transition='none';tr.style.transform='translateX(0)';
    p.photos.forEach(function(f){var s=document.createElement('div');s.className='skp-slide';var im=document.createElement('img');im.src=u(f);im.loading='lazy';s.appendChild(im);tr.appendChild(s);});
    lb.querySelector('.skp-counter').textContent='1 / '+p.photos.length;
    lb.style.display='block';lb.scrollTop=0;
    requestAnimationFrame(function(){requestAnimationFrame(function(){tr.style.transition='';lb.classList.add('open');});});
    document.body.classList.add('skp-lock');
  }
  function closeLB(){var lb=document.getElementById('skp-lb');if(!lb)return;lb.classList.remove('open');document.body.classList.remove('skp-lock');setTimeout(function(){if(lb&&!lb.classList.contains('open'))lb.style.display='none';},360);}
  function build(){
    if(!/igyvendinti-projektai/.test(location.pathname))return;
    var sec=document.getElementById('ai-JOys0x');if(!sec)return;
    if(document.getElementById('skp-gallery'))return;
    var heading=document.getElementById('ai-Ne_Jbr');if(!heading)return;
    hideOld(sec,heading);
    var gal=document.createElement('div');gal.id='skp-gallery';
    PROJECTS.forEach(function(p){
      var c=document.createElement('div');c.className='skp-card';
      var im=document.createElement('img');im.src=u(p.photos[0]);im.alt=p.title;im.loading='lazy';
      var ov=document.createElement('div');ov.className='skp-ov';var h=document.createElement('h3');h.textContent=p.title;ov.appendChild(h);
      c.appendChild(im);c.appendChild(ov);
      c.addEventListener('click',function(){openLB(p);});
      gal.appendChild(c);
    });
    heading.parentNode.insertBefore(gal,heading.nextSibling);
  }
  function run(){ if(!/igyvendinti-projektai/.test(location.pathname))return; if(!hydrated()){return setTimeout(run,120);} build(); }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  window.addEventListener('popstate',function(){setTimeout(run,250);});
})();

/* SKP-HEADER-SUB v3 */
(function(){
  var TXT="Scenų bei pakylų nuoma, Layher konstrukcijos, montavimas ir demontavimas jūsų renginiui";
  var sub=null,menuEl=null,logoEl=null;
  function header(){return document.querySelector("header");}
  function findMenu(h){var all=h.getElementsByTagName("*");for(var i=0;i<all.length;i++){var e=all[i];if(e.children.length===0){var t=(e.textContent||"").trim();if(t==="Pagrindinis")return e;}}return null;}
  function ensure(){var h=header();if(!h)return false;var subs=document.getElementsByClassName("sk-sub");for(var i=subs.length-1;i>=0;i--){if(!h.contains(subs[i])&&subs[i].parentNode)subs[i].parentNode.removeChild(subs[i]);}sub=h.querySelector(".sk-sub");if(!sub){sub=document.createElement("div");sub.className="sk-sub";sub.textContent=TXT;h.appendChild(sub);}else if(!sub.textContent.trim()){sub.textContent=TXT;}menuEl=findMenu(h);logoEl=h.querySelector(".block-header-logo__i,[class*=\"header-logo\"] img,[class*=\"header-logo\"]");return true;}
  function place(){if(!sub)return;var iw=window.innerWidth;var lr=logoEl?logoEl.getBoundingClientRect().right:380;var ml=menuEl?menuEl.getBoundingClientRect().left:iw*0.78;sub.style.left=(lr+26)+"px";sub.style.right=(iw-ml+26)+"px";}
  function apply(){var h=header();if(!h)return;if(!sub||!h.contains(sub)){ensure();place();}if(sub){var y=window.pageYOffset||document.documentElement.scrollTop||0;sub.style.setProperty("opacity",Math.max(0,Math.min(1,(y-60)/140)),"important");}}
  var ticking=false;
  function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(function(){ticking=false;apply();});}
  ensure();place();apply();
  var n=0,iv=setInterval(function(){ensure();place();apply();if(++n>30)clearInterval(iv);},500);
  window.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",function(){ensure();place();},{passive:true});
  (function(){var h=header();if(!h||!h.parentNode)return;var t;var mo=new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){ensure();place();apply();},200);});try{mo.observe(h.parentNode,{childList:true});}catch(e){}})();
  function reassert(){var k=0,iv2=setInterval(function(){ensure();place();apply();if(++k>10)clearInterval(iv2);},250);}
  window.addEventListener("popstate",reassert);
  document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("header a");if(a)reassert();},true);
})();

/* SKP-SCENA-360 v2 */
(function(){
  /* matmenys, m */
  var TH=0.45;
  /* dydziai su 360 perziura: pakyla pw x pd (aukstis ph), konstrukcija sw x sd, kolonos col,
     wing - wing fermos ilgis, rise - kraigo pakilimas (tas pats slaitas),
     drop - vienslaicio stogo galo nuleidimas (tada rise nenaudojamas) */
  var SIZES={
    '12×10':{pw:12, pd:10, ph:1.6, sw:12.5, sd:10.5, col:10, wing:3.5, rise:2},
    '10×8': {pw:10, pd:8,  ph:1.6, sw:10.5, sd:8.5,  col:10, wing:3.5, rise:1.68},
    '8×6':  {pw:8,  pd:6,  ph:1.2, sw:8.5,  sd:6.5,  col:9,  wing:3,   rise:1.36},
    '6×4':  {pw:6,  pd:4,  ph:1,   sw:6.5,  sd:4.5,  col:7,  wing:3,   drop:1},
    'FOH4': {foh:4},
    'FOH6': {foh:6}
  };
  var PW, PD, PH, SW, SD, COL, ZT, ZB, WING, RISE, MONO, FOH=0, size='';
  function setSize(key){ var s=SIZES[key]; size=key; FOH=s.foh||0; if(FOH){SW=FOH; SD=4; COL=3.35; return;} PW=s.pw; PD=s.pd; PH=s.ph; SW=s.sw; SD=s.sd; COL=s.col; ZT=s.col-.9; MONO=!!s.drop; ZB=ZT-(s.drop||0); WING=s.wing; RISE=s.rise||0; }
  function num(n){return String(n).replace('.',',');}
  var models={}, model=null, wings=false;

  function build(wg){
    var items=[], labels=[], H=TH/2;
    function add(a,b){return [a[0]+b[0],a[1]+b[1],a[2]+b[2]];}
    function lerp(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
    function line(a,b,w,c){items.push({p:[a,b],w:w,c:c});}
    function poly(p,f,c){items.push({p:p,f:f,c:c,w:.8});}
    function truss(a,b,o1,o2,seg,c,w){
      seg=seg||.6; c=c||'#c9ccd2'; w=w||1.4;
      var n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])/seg)), q=[[0,0,0],o1,add(o1,o2),o2], i,k;
      for(i=0;i<4;i++) for(k=0;k<n;k++){
        var s=k%2?q[(i+1)%4]:q[i], e=k%2?q[i]:q[(i+1)%4];
        line(add(lerp(a,b,k/n),s),add(lerp(a,b,(k+1)/n),e),.6,'#7d828c');
      }
      for(i=0;i<4;i++) for(k=0;k<n;k++) line(add(lerp(a,b,k/n),q[i]),add(lerp(a,b,(k+1)/n),q[i]),w,c);
      [0,1].forEach(function(t){for(var j=0;j<4;j++) line(add(lerp(a,b,t),q[j]),add(lerp(a,b,t),q[(j+1)%4]),.9,c);});
    }
    function box(cx,cy,z0,z1,h){
      var a=cx-h,b=cx+h,c=cy-h,d=cy+h;
      poly([[a,c,z0],[b,c,z0],[b,c,z1],[a,c,z1]],'#8d929b','#555');
      poly([[a,d,z0],[b,d,z0],[b,d,z1],[a,d,z1]],'#8d929b','#555');
      poly([[a,c,z0],[a,d,z0],[a,d,z1],[a,c,z1]],'#777c85','#555');
      poly([[b,c,z0],[b,d,z0],[b,d,z1],[b,c,z1]],'#777c85','#555');
      poly([[a,c,z1],[b,c,z1],[b,d,z1],[a,d,z1]],'#b5b9c1','#555');
    }
    function tower(x,y){
      /* aliumines atramos: koja is kiekvieno kolonos kampo, spyris - prie to paties kampinio fermos vamzdzio */
      [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(d){
        var c=[x+d[0]*H,y+d[1]*H], end=[c[0]+d[0]*.9,c[1]+d[1]*.9,.08], foot=[c[0],c[1],.28];
        line(foot,end,3,'#a9adb5');
        line([c[0],c[1],1.35],lerp(foot,end,.72),2,'#a9adb5');
        line(end,[end[0],end[1],-.06],2.4,'#a9adb5');
        line([end[0]-.1,end[1],-.06],[end[0]+.1,end[1],-.06],2.4,'#a9adb5');
      });
      truss([x-H,y-H,.15],[x-H,y-H,COL],[TH,0,0],[0,TH,0],.55,'#b9bdc4',1.7);
      box(x,y,COL,COL+.28,H+.06);
      tank(x,y+(y<SD/2?-1.05:1.05));
    }
    /* juoda 1 t balastine talpa: per viduri tarp dvieju koju, is scenos isores (priekyje - pries kolona, gale - uz jos) */
    function tank(cx,cy){
      var a=cx-.45, b=cx+.45, c=cy-.45, d=cy+.45, h=1.1, edge='#8b9099';
      [[[a,c,0],[b,c,0],[b,c,h],[a,c,h],'#0b0b0c'],
       [[a,d,0],[b,d,0],[b,d,h],[a,d,h],'#0b0b0c'],
       [[a,c,0],[a,d,0],[a,d,h],[a,c,h],'#141416'],
       [[b,c,0],[b,d,0],[b,d,h],[b,c,h],'#141416'],
       [[a,c,h],[b,c,h],[b,d,h],[a,d,h],'#232326']].forEach(function(f){
        items.push({p:f.slice(0,4),f:f[4],c:edge,w:1,solid:true});
      });
      poly([[cx-.14,cy-.14,h+.02],[cx+.14,cy-.14,h+.02],[cx+.14,cy+.14,h+.02],[cx-.14,cy+.14,h+.02]],'#3a3b40','#8b9099');
    }
    var x0=(SW-PW)/2, y0=(SD-PD)/2, x1=x0+PW, y1=y0+PD, i, j, BK='#8b909a';

    /* pakylos karkasas */
    var NX=PW/2, NY=PD/2;
    for(i=0;i<=NX;i++) for(j=0;j<=NY;j++){
      var x=x0+i*2, y=y0+j*2;
      line([x,y,0],[x,y,PH-.12],2,BK); line([x-.12,y,0],[x+.12,y,0],2.4,BK);
      [.25,PH-.18].forEach(function(z){
        if(i<NX) line([x,y,z],[x+2,y,z],1.4,BK);
        if(j<NY) line([x,y,z],[x,y+2,z],1.4,BK);
      });
    }
    function brace(a,b,k){var lo=.25,hi=PH-.18; line([a[0],a[1],k%2?hi:lo],[b[0],b[1],k%2?lo:hi],1.2,'#6d727b');}
    for(i=0;i<NX;i++){brace([x0+i*2,y0],[x0+i*2+2,y0],i); brace([x0+i*2,y1],[x0+i*2+2,y1],i);}
    for(j=0;j<NY;j++){brace([x0,y0+j*2],[x0,y0+j*2+2],j); brace([x1,y0+j*2],[x1,y0+j*2+2],j);}

    /* deklas: plytelemis, kad teisingai persidengtu sukant */
    for(i=0;i<NX;i++) for(j=0;j<PD;j++){
      var a=x0+i*2, b=y0+j;
      poly([[a,b,PH],[a+2,b,PH],[a+2,b+1,PH],[a,b+1,PH]],(i+j)%2?'#4a4d54':'#53565e','#2a2c31');
    }

    /* tureklai: galas ir sonai */
    function rail(a,b,n){
      for(var k=0;k<=n;k++){var p=lerp(a,b,k/n); line(p,add(p,[0,0,1.08]),2,'#aeb2ba');}
      [.55,1].forEach(function(z){for(var k=0;k<n;k++) line(add(lerp(a,b,k/n),[0,0,z]),add(lerp(a,b,(k+1)/n),[0,0,z]),1.5,'#aeb2ba');});
    }
    rail([x0,y1,PH],[x1,y1,PH],NX); rail([x0,y0,PH],[x0,y1,PH],NY); rail([x1,y0,PH],[x1,y1,PH],NY);

    tower(0,0); tower(SW,0); tower(0,SD); tower(SW,SD);

    /* wing'ai: po viena priekine kolona is abieju sonu.
       WING - pati ferma, matuojant nuo kolonos krasto iki kolonos krasto (ne tarp asiu) */
    if(wg){
      tower(-WING-TH,0); tower(SW+WING+TH,0);
      [[-H-WING,-H],[SW+H,SW+H+WING]].forEach(function(s){
        truss([s[0],-H,ZT],[s[1],-H,ZT],[0,TH,0],[0,0,TH]);
        var zd=COL+.75;
        line([s[0],-H,zd],[s[1],-H,zd],1.2,'#ffffff');
        [s[0],s[1]].forEach(function(x){line([x,-H,ZT+TH],[x,-H,zd+.25],1.2,'#ffffff');});
        labels.push({p:[(s[0]+s[1])/2,-H,zd+.75],t:num(WING)+' m'});
      });
    }

    /* temples */
    function cable(a,b){for(var k=0;k<8;k++) line(lerp(a,b,k/8),lerp(a,b,(k+1)/8),.9,'#e5371f');}
    cable([0,SD,ZB],[SW,SD,.3]); cable([SW,SD,ZB],[0,SD,.3]);
    [0,SW].forEach(function(x){cable([x,0,ZT],[x,SD,.3]); cable([x,SD,ZB],[x,0,.3]);});

    /* stogas */
    var mid=SW/2, top=ZT+RISE+TH;
    if(MONO){
      /* vienslaitis: priekyje auksciau, i gala zemeja */
      var fe=wg?H:.7;
      truss([-fe,-H,ZT],[SW+fe,-H,ZT],[0,TH,0],[0,0,TH]);
      truss([-.7,SD-H,ZB],[SW+.7,SD-H,ZB],[0,TH,0],[0,0,TH]);
      [0,SW].forEach(function(x){truss([x-H,0,ZT],[x-H,SD,ZB],[TH,0,0],[0,0,TH]);});
      cable([0,0,ZT+TH],[SW,SD,ZB+TH]); cable([SW,0,ZT+TH],[0,SD,ZB+TH]);
    } else {
    [0,SD].forEach(function(y){
      /* su wing'ais priekine santvara baigiasi ties kolonomis, kad neuzliptu ant wing fermos */
      var ext=(wg&&y===0)?H:.7;
      truss([-ext,y-H,ZT],[SW+ext,y-H,ZT],[0,TH,0],[0,0,TH]);
      truss([.2,y-H,ZT+TH],[mid,y-H,ZT+RISE],[0,TH,0],[0,0,TH]);
      truss([mid,y-H,ZT+RISE],[SW-.2,y-H,ZT+TH],[0,TH,0],[0,0,TH]);
      truss([mid-H,y-H,ZT+TH],[mid-H,y-H,ZT+RISE],[TH,0,0],[0,TH,0]);
    });
    [0,mid,SW].forEach(function(x){var z=x===mid?ZT+RISE:ZT; truss([x-H,0,z],[x-H,SD,z],[TH,0,0],[0,0,TH]);});
    [0,SW].forEach(function(x){cable([x,0,ZT+TH],[mid,SD,top]); cable([x,SD,ZT+TH],[mid,0,top]);});
    }

    /* matmenys */
    function dim(a,b,text,tick,at){
      line(a,b,1,'#ffffff');
      [a,b].forEach(function(p){line([p[0]-tick[0],p[1]-tick[1],p[2]-tick[2]],add(p,tick),1,'#ffffff');});
      labels.push({p:lerp(a,b,at||.5),t:text});
    }
    /* skaiciai skirtingose linijos vietose, kad siaurame ekrane nepersidengtu */
    dim([x0,-1.9,0],[x1,-1.9,0],num(PW)+' m',[0,.25,0],.3);
    dim([0,-3.4,0],[SW,-3.4,0],num(SW)+' m',[0,.25,0],.72);
    var off=wg?WING+TH:0;
    dim([SW+off+1.9,y0,0],[SW+off+1.9,y1,0],num(PD)+' m',[.25,0,0],.28);
    dim([SW+off+3.4,0,0],[SW+off+3.4,SD,0],num(SD)+' m',[.25,0,0],.74);
    dim([SW+1.6,SD,0],[SW+1.6,SD,COL],num(COL)+' m',[.25,0,0]);
    dim([-1.6,0,0],[-1.6,0,PH],num(PH)+' m',[.25,0,0]);
    return {items:items,labels:labels};
  }

  /* Operatorine (FOH): Layher karkasas len x 4 m, vienslaitis stogas.
     y=0 - zemesnioji puse, y=4 - aukstesnioji. Aukstciai ir spyriai pagal uzsakovo breziini. */
  function buildFOH(len){
    var items=[], labels=[], PH=.4, z0=PH-.07, D=4, NX=len/2, i, j, k, STEEL='#b9bdc4', DIAG='#979da7';
    function lerp(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
    /* layer: didesnis skaicius piesiamas anksciau (apacia po grindimis) */
    function line(a,b,w,c,layer){items.push({p:[a,b],w:w,c:c,layer:layer||0});}
    function tube(a,b,w,c,layer){var n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])/.7)); for(var s=0;s<n;s++) line(lerp(a,b,s/n),lerp(a,b,(s+1)/n),w,c,layer);}
    function roof(y){return z0+2.5+.5*y/D;}
    function ledX(i,y,h){tube([i*2,y,z0+h],[i*2+2,y,z0+h],1.8,STEEL);}
    function ledY(x,j,h){tube([x,j*2,z0+h],[x,j*2+2,z0+h],1.8,STEEL);}

    /* atramines kojeles ir apatiniai rysiai */
    for(i=0;i<=NX;i++) for(j=0;j<=2;j++){
      line([i*2,j*2,0],[i*2,j*2,z0],2.6,STEEL,2);
      line([i*2-.12,j*2,0],[i*2+.12,j*2,0],3,STEEL,2);
      if(i<NX) tube([i*2,j*2,z0],[i*2+2,j*2,z0],1.8,DIAG,2);
      if(j<2) tube([i*2,j*2,z0],[i*2,j*2+2,z0],1.8,DIAG,2);
    }
    /* pakylos apatinis horizontalus rysys (be istrizainiu) */
    for(i=0;i<=NX;i++) for(j=0;j<=2;j++){
      if(i<NX) tube([i*2,j*2,.08],[i*2+2,j*2,.08],1.6,DIAG,2);
      if(j<2) tube([i*2,j*2,.08],[i*2,j*2+2,.08],1.6,DIAG,2);
    }
    /* pakylos - tokios pat kaip scenose: 2 x 1 m, tos pacios spalvos */
    for(i=0;i<NX;i++) for(k=0;k<D;k++){
      var a=i*2, zf=PH;
      items.push({p:[[a,k,zf],[a+2,k,zf],[a+2,k+1,zf],[a,k+1,zf]],f:(i+k)%2?'#4a4d54':'#53565e',c:'#2a2c31',w:.8,layer:1});
    }
    /* stovai su rozetemis kas 0,5 m */
    for(i=0;i<=NX;i++) for(j=0;j<=2;j++){
      if(i>0&&i<NX&&j===1) continue; /* viduryje stulpu nera */
      var x=i*2, y=j*2, top=roof(y);
      tube([x,y,z0],[x,y,top],2.4,STEEL);
      for(k=1;z0+k*.5<top-.05;k++) line([x-.06,y,z0+k*.5],[x+.06,y,z0+k*.5],2.6,'#d5d8dd');
    }
    /* zemesnioji puse */
    for(i=0;i<NX;i++) [.5,1,2,2.5].forEach(function(h){ledX(i,0,h);});
    /* sonai */
    [0,len].forEach(function(x){
      for(var j=0;j<2;j++) [.5,1,2,2.5].forEach(function(h){ledY(x,j,h);});
      tube([x,0,z0+2],[x,2,z0],1.8,DIAG); tube([x,D,z0+2],[x,2,z0],1.8,DIAG);
    });
    /* aukstesnioji puse */
    var open=NX>2?1:0;
    for(i=0;i<NX;i++){ledX(i,D,2.5); ledX(i,D,3);}
    ledX(open,D,.5); ledX(open,D,1);
    tube([open*2,D,z0+1],[open*2+2,D,z0],1.8,DIAG);
    /* vidiniai rysiai 2,5 m aukstyje */
    for(i=0;i<NX;i++) ledX(i,2,2.5);
    for(i=1;i<NX;i++) for(j=0;j<2;j++) ledY(i*2,j,2.5);
    var zb=z0+2.5;
    tube([0,2,zb],[2,D,zb],1.8,DIAG); tube([2,D,zb],[4,2,zb],1.8,DIAG);
    if(NX>2){tube([4,2,zb],[len,D,zb],1.8,DIAG); tube([4,2,zb],[len,0,zb],1.8,DIAG);}
    /* zemesniosios puses spyriai */
    tube([0,0,z0+2],[2,0,z0],2,DIAG); tube([len,0,z0+2],[len-2,0,z0],2,DIAG);
    /* stogo vamzdziai */
    for(i=0;i<=NX;i++) tube([i*2,-.35,roof(-.35)+.07],[i*2,D+.35,roof(D+.35)+.07],4.2,'#eef0f3');

    /* matmenys */
    function dim(a,b,text,t){
      line(a,b,1,'#ffffff');
      [a,b].forEach(function(p){line([p[0]-t[0],p[1]-t[1],p[2]],[p[0]+t[0],p[1]+t[1],p[2]],1,'#ffffff');});
      labels.push({p:lerp(a,b,.5),t:text});
    }
    dim([0,-1.1,0],[len,-1.1,0],len+' m',[0,.2]);
    dim([len+1,0,0],[len+1,D,0],D+' m',[.2,0]);
    dim([-.8,0,0],[-.8,0,PH],num(PH)+' m',[.2,0]);
    return {items:items,labels:labels};
  }

  /* Permatomas langas virs 12x10 langelio: atsiveria uzvedus pele, ant telefono - palietus */
  var box=null, cv=null, ctx=null, az, el, zoom, auto, frame=0, last=0, pointers={}, pinch=0, openT=0, closeT=0, tileEl=null, mouse=null, startY=0;
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function reset(){az=FOH?.5:-.55; el=FOH?.33:.38; zoom=1;}
  function request(){if(!frame) frame=requestAnimationFrame(tick);}
  function tick(t){
    frame=0; if(!box) return;
    if(auto){ az+=Math.min(60,t-(last||t))*.00025; request(); }
    last=t; draw();
  }
  function draw(){
    /* offsetWidth, ne getBoundingClientRect: isdidinimo animacija neturi keisti drobes dydzio */
    var W=cv.offsetWidth, H=cv.offsetHeight, dpr=Math.min(2,window.devicePixelRatio||1);
    if(!W||!H) return;
    if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr);}
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,W,H);
    var ca=Math.cos(az), sa=Math.sin(az), ce=Math.cos(el), se=Math.sin(el), k=(FOH?Math.min(W/(SW+5.2),H/6.4):Math.min(W/((W<500?21.5:23)-(12.5-SW)+(wings?5:0)),H/Math.min(18.5,COL*1.2+SD*.62+1.8)))*zoom;
    function pr(p){
      var x=p[0]-SW/2, y=p[1]-SD/2, z=p[2]-COL*.54, X=x*ca-y*sa, Y=x*sa+y*ca;
      return [W/2+X*k, H*.47-(z*ce+Y*se)*k, Y*ce-z*se];
    }
    var list=model.items.map(function(it){
      var q=it.p.map(pr), d=0; q.forEach(function(v){d+=v[2];}); return {it:it,q:q,d:d/q.length+(it.layer||0)*1000};
    }).sort(function(a,b){return b.d-a.d;});
    var lw=Math.max(.55,Math.min(1.8,k/32));
    ctx.lineCap='round'; ctx.lineJoin='round';
    list.forEach(function(o){
      ctx.beginPath(); ctx.moveTo(o.q[0][0],o.q[0][1]);
      for(var i=1;i<o.q.length;i++) ctx.lineTo(o.q[i][0],o.q[i][1]);
      if(o.it.f){ctx.closePath(); ctx.globalAlpha=o.it.solid?1:.6;ctx.fillStyle=o.it.f; ctx.fill(); ctx.globalAlpha=1;}
      ctx.strokeStyle=o.it.c; ctx.lineWidth=o.it.w*lw; ctx.stroke();
    });
    ctx.font='600 '+(W<500?11:13)+'px Poppins,sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
    model.labels.forEach(function(l){
      var q=pr(l.p), w=ctx.measureText(l.t).width+12, h=W<500?18:21;
      q[0]=Math.max(w/2+3,Math.min(W-w/2-3,q[0]));
      ctx.fillStyle='rgba(0,0,0,.7)'; ctx.fillRect(q[0]-w/2,q[1]-h/2,w,h);
      ctx.fillStyle='#fff'; ctx.fillText(l.t,q[0],q[1]);
    });
  }
  function clamp(){el=Math.max(0,Math.min(1.45,el)); zoom=Math.max(.6,Math.min(3,zoom));}
  function stop(){auto=false;}
  function place(){
    var r=tileEl.getBoundingClientRect(), vw=document.documentElement.clientWidth, vh=window.innerHeight;
    var w=Math.min(680,vw-16), h=Math.min(540,vh-16);
    var left=Math.max(8,Math.min(vw-w-8,r.left+r.width/2-w/2)), top=Math.max(8,Math.min(vh-h-8,r.top+r.height/2-h/2));
    box.style.width=w+'px'; box.style.height=h+'px'; box.style.left=left+'px'; box.style.top=top+'px';
    /* didejimas prasideda is pacio langelio */
    box.style.transformOrigin=(r.left+r.width/2-left)+'px '+(r.top+r.height/2-top)+'px';
  }
  function close(){
    clearTimeout(openT); clearTimeout(closeT);
    if(!box) return;
    cancelAnimationFrame(frame); frame=0;
    if(box.parentNode) box.parentNode.removeChild(box);
    box=null; pointers={}; mouse=null;
    window.removeEventListener('scroll',onScroll);
    window.removeEventListener('resize',onResize);
    document.removeEventListener('keydown',onKey);
    document.removeEventListener('pointerdown',outside,true);
  }
  function onScroll(){ if(Math.abs(window.scrollY-startY)>40) close(); }
  function onResize(){ if(box){place(); request();} }
  function outside(e){ if(box&&!box.contains(e.target)&&!(tileEl&&tileEl.contains(e.target))) close(); }
  function onKey(e){
    if(!box) return;
    if(e.key==='Escape'){var t=tileEl; close(); if(t&&t.focus) t.focus({preventScroll:true}); return;}
    var m={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];
    if(!m) return; e.preventDefault(); stop(); az+=m[0]; el+=m[1]; clamp(); request();
  }
  function leaveSoon(){ clearTimeout(closeT); closeT=setTimeout(function(){ if(!Object.keys(pointers).length) close(); },300); }
  function useModel(){ var key=size+(wings?'w':'n'); model=models[key]||(models[key]=FOH?buildFOH(FOH):build(wings)); }
  function setWings(on){
    wings=on; useModel();
    box.querySelector('.sk360-wings').setAttribute('aria-pressed',on?'true':'false');
    box.querySelector('.sk360-extra').textContent=on?" \u00b7 wing'ai po "+num(WING)+' m':'';
    request();
  }
  /* operatorines dydzio perjungimas 4x4 / 6x4 */
  function setFoh(six){
    setSize(six?'FOH6':'FOH4'); useModel();
    box.querySelector('.sk360-foh').setAttribute('aria-pressed',six?'true':'false');
    box.querySelector('.sk360-fohsize').textContent=FOH+' × 4 m';
    request();
  }
  function open(tile){
    clearTimeout(closeT);
    if(box){ if(tileEl===tile) return; close(); }
    tileEl=tile; setSize(tile.getAttribute('data-sk360')); wings=false; useModel(); reset(); auto=!reduced; last=0; startY=window.scrollY;
    box=document.createElement('div'); box.id='sk360';
    box.setAttribute('role','dialog'); box.setAttribute('aria-label',FOH?'Operatorinė FOH, sukama schema':'Scena '+PW+' x '+PD+' m, sukama schema');
    box.innerHTML=(FOH?'<div class="sk360-head"><div class="sk360-title"><strong>Operatorinė - FOH</strong><button type="button" class="sk360-wings sk360-foh" aria-pressed="false">6×4</button></div><span><span class="sk360-fohsize">4 × 4 m</span> · pakyla 0,4 m · Layher konstrukcija · vienšlaitis stogas</span></div>':'<div class="sk360-head"><div class="sk360-title"><strong>Scena '+PW+' × '+PD+' m</strong><button type="button" class="sk360-wings" aria-pressed="false">Su wing’ais</button></div><span>Konstrukcija '+num(SW)+' × '+num(SD)+' m · kolonos '+num(COL)+' m · pakyla '+num(PH)+' m'+(MONO?' · vienšlaitis stogas':'')+' · balastas po 1 t<span class="sk360-extra"></span></span></div>')
      +'<button type="button" class="sk360-x" aria-label="Uždaryti">&times;</button>'
      +'<canvas></canvas>'
      +'<div class="sk360-foot"><span>Judinkite pelę ar braukite pirštu, kad pasuktumėte</span><a class="sk360-cta" href="#uzklausa">Gauti pasiūlymą</a></div>';
    document.body.appendChild(box);
    cv=box.querySelector('canvas'); ctx=cv.getContext('2d');
    place();
    box.addEventListener('pointerenter',function(){clearTimeout(closeT);});
    box.addEventListener('pointerleave',function(e){ mouse=null; if(e.pointerType==='mouse') leaveSoon(); });
    box.addEventListener('click',function(e){
      if(e.target.closest('.sk360-x')) return close();
      if(e.target.closest('.sk360-foh')) return setFoh(FOH!==6);
      if(e.target.closest('.sk360-wings')) return setWings(!wings);
      if(e.target.closest('.sk360-cta')){
        e.preventDefault(); close();
        var f=document.getElementById('uzklausa'); if(f) f.scrollIntoView({behavior:'smooth'});
      }
    });
    cv.addEventListener('pointerdown',function(e){stop(); pointers[e.pointerId]=[e.clientX,e.clientY]; pinch=0; try{cv.setPointerCapture(e.pointerId);}catch(x){}});
    cv.addEventListener('pointermove',function(e){
      var p=pointers[e.pointerId];
      if(!p){
        /* pele sukama ir nenuspaudus mygtuko */
        if(e.pointerType!=='mouse') return;
        if(mouse){ var mx=e.clientX-mouse[0], my=e.clientY-mouse[1]; if(mx||my){stop(); az+=mx*.01; el+=my*.004; clamp(); request();} }
        mouse=[e.clientX,e.clientY]; return;
      }
      var dx=e.clientX-p[0], dy=e.clientY-p[1]; pointers[e.pointerId]=[e.clientX,e.clientY]; mouse=null;
      var ids=Object.keys(pointers);
      if(ids.length>1){
        var a=pointers[ids[0]], b=pointers[ids[1]], d=Math.hypot(a[0]-b[0],a[1]-b[1]);
        if(pinch) zoom*=d/pinch; pinch=d;
      } else { az+=dx*.01; el+=dy*.006; }
      clamp(); request();
    });
    function up(e){delete pointers[e.pointerId]; pinch=0;}
    cv.addEventListener('pointerup',up); cv.addEventListener('pointercancel',up);
    cv.addEventListener('wheel',function(e){e.preventDefault(); stop(); zoom*=e.deltaY<0?1.1:1/1.1; clamp(); request();},{passive:false});
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',onResize);
    document.addEventListener('keydown',onKey);
    document.addEventListener('pointerdown',outside,true);
    draw(); request();
  }

  /* 12x10 langelis skiltyje "Keturi lauko scenu dydziai" */
  function mark(){
    [].forEach.call(document.querySelectorAll('#sk-sizes .sk-size'),function(c){
      var d=c.querySelector('.sk-size-dim');
      var key=c.classList.contains('sk-foh')?'FOH4':d&&(d.textContent.match(/^\d+×\d+/)||[])[0];
      if(!SIZES[key]||c.classList.contains('sk360-tile')) return;
      c.setAttribute('data-sk360',key); c.classList.add('sk360-tile');c.setAttribute('role','button'); c.setAttribute('tabindex','0');
      var b=document.createElement('span'); b.className='sk360-badge'; b.textContent='360°'; c.appendChild(b);
      c.addEventListener('pointerenter',function(e){ if(e.pointerType!=='mouse') return; clearTimeout(closeT); clearTimeout(openT); openT=setTimeout(function(){open(c);},180); });
      c.addEventListener('pointerleave',function(e){ if(e.pointerType!=='mouse') return; clearTimeout(openT); if(box) leaveSoon(); });
      c.addEventListener('click',function(){ clearTimeout(openT); open(c); });
      c.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault(); open(c);} });
    });
  }
  var t; new MutationObserver(function(){clearTimeout(t); t=setTimeout(mark,300);}).observe(document.documentElement,{childList:true,subtree:true});
  setTimeout(mark,1000);
})();

/* SKP-SLAPUKAI v1 */
(function(){
  /* Kai atsiras ID, irasyti cia. Tuscia = niekas neikeliama.
     Pakeitus ID, lankytoju sutikimo paklausiama is naujo. */
  var IDS={metaPixel:'', googleAds:'', analytics:''};
  var KEY='sk-slapukai';
  var SIG=[IDS.metaPixel,IDS.googleAds,IDS.analytics].join('|');
  var bar=null, loaded=false;

  function read(){try{var v=JSON.parse(localStorage.getItem(KEY));return v&&v.sig===SIG?v:null;}catch(e){return null;}}
  function save(ok){try{localStorage.setItem(KEY,JSON.stringify({ok:ok,sig:SIG,date:new Date().toISOString()}));}catch(e){}}
  function script(src){var s=document.createElement('script');s.async=true;s.src=src;document.head.appendChild(s);}
  function load(){
    if(loaded) return; loaded=true;
    var g=[IDS.analytics,IDS.googleAds].filter(Boolean);
    if(g.length){
      window.dataLayer=window.dataLayer||[];
      window.gtag=function(){window.dataLayer.push(arguments);};
      window.gtag('js',new Date());
      g.forEach(function(id){window.gtag('config',id);});
      script('https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(g[0]));
    }
    if(IDS.metaPixel&&!window.fbq){
      var f=window.fbq=function(){f.callMethod?f.callMethod.apply(f,arguments):f.queue.push(arguments);};
      window._fbq=f; f.push=f; f.loaded=true; f.version='2.0'; f.queue=[];
      script('https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init',IDS.metaPixel); window.fbq('track','PageView');
    }
  }
  function hide(){if(bar&&bar.parentNode)bar.parentNode.removeChild(bar);}
  function choose(ok){
    save(ok); hide();
    if(ok) load();
    else if(loaded) location.reload();
  }
  function show(){
    if(bar&&bar.parentNode) return;
    bar=document.createElement('div'); bar.id='skck';
    bar.setAttribute('role','region'); bar.setAttribute('aria-label','Slapukai');
    bar.innerHTML='<p><strong>Slapukai</strong><br>Svetainės veikimui naudojame tik būtinus įrašus. Analitikos ir reklamos slapukai (Google, Meta) veiks tik jums sutikus. <a href="#privatumo-politika" class="skpp-link">Privatumo politika</a></p>'
      +'<div class="skck-btns"><button type="button" data-ok="0">Atmesti</button><button type="button" data-ok="1">Sutinku</button></div>';
    bar.addEventListener('click',function(e){var b=e.target.closest('button[data-ok]');if(b)choose(b.getAttribute('data-ok')==='1');});
    document.body.appendChild(bar);
  }
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest&&e.target.closest('a.skck-link');
    if(!a) return; e.preventDefault(); e.stopPropagation(); show();
  },true);
  function start(){var v=read(); if(!v) show(); else if(v.ok) load();}
  if(document.readyState==='complete') setTimeout(start,800);
  else window.addEventListener('load',function(){setTimeout(start,800);});
})();

/* SKP-PRIVATUMAS v1 */
(function(){
  var HASH='#privatumo-politika';
  var HTML='<h2 id="skpp-title">Privatumo politika</h2><p class="skpp-date">Atnaujinta: 2026-12-07</p>'
    +'<h3>1. Duomenų valdytojas</h3><p>UAB Skarstage, įmonės kodas 307139660, Saulės g. 3-2, Karmėlava.<br>El. paštas: <a href="mailto:info@skarstage.lt">info@skarstage.lt</a>, tel. <a href="tel:+37064010862">+370 640 10862</a>.</p>'
    +'<h3>2. Kokius duomenis renkame</h3><ul><li>Užklausos formoje pateiktus duomenis: vardą ir pavardę, telefono numerį, el. pašto adresą, informaciją apie renginį.</li><li>Duomenis, kuriuos pateikiate susisiekdami el. paštu ar telefonu.</li><li>Techninius duomenis (pvz., IP adresą, naršyklės tipą), kurie automatiškai perduodami įkeliant svetainę.</li></ul>'
    +'<h3>3. Tikslai ir teisinis pagrindas</h3><ul><li>Atsakyti į užklausą ir parengti pasiūlymą: veiksmai jūsų prašymu prieš sudarant sutartį (BDAR 6 str. 1 d. b p.).</li><li>Sutarties vykdymas ir apskaita: sutartis ir teisinė prievolė (b ir c p.).</li><li>Svetainės veikimas ir saugumas: teisėtas interesas (f p.).</li><li>Reklama ir rinkodara: tik gavus jūsų sutikimą (a p.).</li></ul>'
    +'<h3>4. Saugojimo terminas</h3><p>Užklausų duomenis saugome 12 mėnesių nuo paskutinio susirašymo. Sudarius sutartį, su ja susijusius duomenis saugome tiek, kiek reikalauja teisės aktai. Rinkodaros tikslu duomenis naudojame, kol atšaukiate sutikimą.</p>'
    +'<h3>5. Duomenų gavėjai</h3><ul><li>Svetainės ir formos paslaugų teikėjas Hostinger.</li><li>GitHub, iš kurio įkeliami dalis svetainės failų ir nuotraukų.</li><li>Reklamos paslaugų teikėjai: Meta Platforms Ireland Ltd. (Facebook ir Instagram) bei Google Ireland Ltd. (Google Ads), tik gavus jūsų sutikimą.</li><li>Valstybės institucijos, kai to reikalauja įstatymai.</li></ul><p>Kai kurie teikėjai gali tvarkyti duomenis už Europos ekonominės erdvės ribų. Tokiu atveju taikomos BDAR numatytos apsaugos priemonės.</p>'
    +'<h3>6. Jūsų teisės</h3><p>Galite prašyti susipažinti su savo duomenimis, juos ištaisyti ar ištrinti, apriboti jų tvarkymą, perkelti duomenis, nesutikti su tvarkymu ir bet kada atšaukti sutikimą. Rašykite <a href="mailto:info@skarstage.lt">info@skarstage.lt</a>, atsakysime per vieną mėnesį. Taip pat galite pateikti skundą Valstybinei duomenų apsaugos inspekcijai (<a href="https://vdai.lrv.lt" target="_blank" rel="noopener">vdai.lrv.lt</a>).</p>'
    +'<h3>7. Slapukai</h3><p>Šiuo metu svetainėje nenaudojame analitikos ar reklamos slapukų. Jūsų pasirinkimą slapukų juostoje išsaugome naršyklės vietinėje atmintyje, kad neklaustume kiekvieną kartą.</p><p>Jei įjungsime analitikos ar reklamos įrankius (Google, Meta), jie veiks tik jums sutikus, o šią politiką atnaujinsime. Pasirinkimą bet kada galite pakeisti puslapio apačioje paspaudę „Slapukų nustatymai“ arba ištrynę naršyklės duomenis.</p>';

  var box=null, lastFocus=null, prevOverflow='';
  function close(){
    if(!box||!box.parentNode) return;
    box.parentNode.removeChild(box);
    document.documentElement.style.overflow=prevOverflow;
    if(location.hash===HASH) history.replaceState(history.state,'',location.pathname+location.search);
    if(lastFocus&&lastFocus.focus) lastFocus.focus({preventScroll:true});
  }
  function open(){
    if(box&&box.parentNode) return;
    lastFocus=document.activeElement;
    box=document.createElement('div'); box.id='skpp';
    box.innerHTML='<div class="skpp-win" role="dialog" aria-modal="true" aria-labelledby="skpp-title"><button type="button" class="skpp-x" aria-label="Uždaryti">&times;</button><div class="skpp-body" tabindex="0">'+HTML+'</div></div>';
    box.addEventListener('click',function(e){ if(e.target===box||e.target.closest('.skpp-x')) close(); });
    document.body.appendChild(box);
    prevOverflow=document.documentElement.style.overflow;
    document.documentElement.style.overflow='hidden';
    box.querySelector('.skpp-x').focus({preventScroll:true});
  }
  function link(){var a=document.createElement('a');a.href=HASH;a.className='skpp-link';a.textContent='Privatumo politika';return a;}
  function ensure(){
    var form=document.querySelector('#uzklausa form');
    if(form&&!form.querySelector('.skpp-note')){
      var n=document.createElement('p'); n.className='skpp-note';
      n.appendChild(document.createTextNode('Kaip tvarkome jūsų duomenis: '));
      n.appendChild(link()); form.appendChild(n);
    }
    var ps=document.querySelectorAll('.page__blocks p');
    for(var i=ps.length-1;i>=0;i--){
      if(/Visos teisės saugomos/.test(ps[i].textContent)){
        if(!ps[i].querySelector('.skpp-link')){ ps[i].appendChild(document.createTextNode(' · ')); ps[i].appendChild(link()); }
        if(!ps[i].querySelector('.skck-link')){
          var s=document.createElement('a'); s.href='#slapukai'; s.className='skck-link'; s.textContent='Slapukų nustatymai';
          ps[i].appendChild(document.createTextNode(' · ')); ps[i].appendChild(s);
        }
        break;
      }
    }
  }
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest&&e.target.closest('a.skpp-link');
    if(!a) return; e.preventDefault(); e.stopPropagation(); open();
  },true);
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
  window.addEventListener('hashchange',function(){ if(location.hash===HASH) open(); });

  var t;
  function later(){clearTimeout(t);t=setTimeout(ensure,300);}
  function start(){
    ensure();
    if(location.hash===HASH) open();
    new MutationObserver(later).observe(document.body,{childList:true,subtree:true});
  }
  /* po puslapio uzkrovimo, kad netrukdytume Builder hidratacijai */
  if(document.readyState==='complete') setTimeout(start,600);
  else window.addEventListener('load',function(){setTimeout(start,600);});
})();

/* SKP-SKAMBUTIS v1 */
/* Mygtukas "Teirautis telefonu" salia virsutinio "Gauti pasiulyma" */
(function(){
  var TEL='+37064010862';
  function add(){
    var a=document.querySelector('#ai-RfWFZS a.grid-button[href$="#uzklausa"]'); if(!a) return;
    var w=a.parentElement; if(w.querySelector('.sk-call')) return;
    w.classList.add('sk-call-wrap');
    var c=document.createElement('a'); c.className='sk-call'; c.href='tel:'+TEL;
    c.setAttribute('aria-label','Teirautis telefonu +370 640 10862');
    c.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg><span>Teirautis telefonu</span>';
    w.appendChild(c);
  }
  var t; new MutationObserver(function(){clearTimeout(t); t=setTimeout(add,200);}).observe(document.documentElement,{childList:true,subtree:true});
  setTimeout(add,600);
})();
/* SKP-APSAUGA v1 */
/* Kompiuteryje: be desinio peles mygtuko, nuotrauku nutempimo ir kodo atidarymo klavisu.
   Tai tik apsunkina kopijavima. Formos laukuose meniu paliekamas. */
(function(){
  if(!/(^|\.)skarstage\.lt$/.test(location.hostname)) return;
  if(!window.matchMedia||!window.matchMedia('(pointer: fine)').matches) return;
  function field(t){return !!(t&&t.closest&&t.closest('input,textarea,[contenteditable="true"]'));}
  document.addEventListener('contextmenu',function(e){ if(!field(e.target)) e.preventDefault(); },true);
  document.addEventListener('dragstart',function(e){ var t=e.target; if(t&&t.nodeName&&/^(IMG|A|VIDEO)$/.test(t.nodeName)) e.preventDefault(); },true);
  document.addEventListener('keydown',function(e){
    var c=e.code, mod=e.ctrlKey||e.metaKey;
    var tools=mod&&(e.shiftKey||e.altKey)&&(c==='KeyI'||c==='KeyJ'||c==='KeyC');
    var source=mod&&!e.shiftKey&&(c==='KeyU'||c==='KeyS');
    if(c==='F12'||tools||source) e.preventDefault();
  },true);
})();

/* SKP-KALEDOS v1 */
/* Kaledine nuotaika: snaiges, girlianda, praskrendantis Kaledu Senelis.
   Rodoma tik nuo gruodzio 1 d. iki sausio 6 d. Lankytojas gali isjungti. */
(function(){
  var now=new Date(), m=now.getMonth(), d=now.getDate();
  if(!(m===11||(m===0&&d<=6))) return;
  var KEY='sk-kaledos-off';
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root=null, cv=null, ctx=null, flakes=[], frame=0, last=0, santaT=0, W=0, H=0;
  function off(){try{return localStorage.getItem(KEY)==='1';}catch(e){return false;}}
  function remember(v){try{localStorage.setItem(KEY,v?'1':'0');}catch(e){}}

  function deer(x,nose){
    return '<g transform="translate('+x+',0)">'
      +'<g stroke="#a8713f" stroke-width="4" stroke-linecap="round" fill="none"><path d="M12 56L2 72M20 58L18 76M40 58L46 74M46 54L60 66"/></g>'
      +'<ellipse cx="29" cy="50" rx="22" ry="11" fill="#b98048"/>'
      +'<path d="M43 46L52 28" stroke="#b98048" stroke-width="9" stroke-linecap="round"/>'
      +'<ellipse cx="57" cy="27" rx="10" ry="7" fill="#b98048"/>'
      +'<path d="M52 21C48 10 42 10 40 4M48 13L40 13M55 20C56 10 62 9 62 2M57 12L65 10" stroke="#e8d3ae" stroke-width="2.4" stroke-linecap="round" fill="none"/>'
      +'<path d="M7 47L1 43" stroke="#f3e7d3" stroke-width="4" stroke-linecap="round"/>'
      +'<circle cx="58" cy="25" r="1.6" fill="#1b1b1b"/>'
      +'<circle cx="67" cy="29" r="'+(nose?3.6:2.2)+'" fill="'+(nose?'#ff3b21':'#3a261a')+'"/></g>';
  }
  var SANTA='<svg viewBox="0 0 330 96" aria-hidden="true">'
    +'<path d="M92 56Q170 66 205 48Q240 62 285 48" stroke="#f4c95d" stroke-width="1.6" fill="none"/>'
    /* maisas */
    +'<path d="M14 58Q4 34 24 28L30 34L38 28Q52 40 44 58Z" fill="#2f7d4a"/>'
    /* senelis */
    +'<ellipse cx="62" cy="48" rx="17" ry="18" fill="#d62c1a"/>'
    +'<circle cx="66" cy="27" r="10" fill="#f2c4a0"/>'
    +'<path d="M56 29Q58 48 68 46Q80 42 77 29Q70 36 66 32Q62 36 56 29Z" fill="#fff"/>'
    +'<path d="M55 22Q60 4 78 20Z" fill="#d62c1a"/><path d="M55 22Q66 17 78 21" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>'
    +'<circle cx="52" cy="13" r="4.5" fill="#fff"/><path d="M58 14L52 13" stroke="#d62c1a" stroke-width="4" stroke-linecap="round"/>'
    +'<circle cx="70" cy="26" r="1.5" fill="#1b1b1b"/>'
    +'<path d="M70 46L92 55" stroke="#d62c1a" stroke-width="8" stroke-linecap="round"/><circle cx="92" cy="55" r="4.5" fill="#1f1f1f"/>'
    /* roges */
    +'<path d="M10 50Q20 56 40 54Q70 54 84 62Q96 58 100 48Q108 74 80 76L26 76Q10 72 10 50Z" fill="#b71f10" stroke="#f4c95d" stroke-width="2"/>'
    +'<path d="M30 76L26 86M76 76L80 86M8 86L96 86Q110 86 108 74" stroke="#f4c95d" stroke-width="3.4" stroke-linecap="round" fill="none"/>'
    +deer(150,false)+deer(232,true)
    +'</svg>';

  function size(){
    var dpr=Math.min(2,window.devicePixelRatio||1);
    W=window.innerWidth; H=window.innerHeight;
    cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr); ctx.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.min(90,Math.round(W/15));
    flakes=[];
    for(var i=0;i<n;i++) flakes.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*2.6,v:.35+Math.random()*.8,p:Math.random()*6.3,a:.45+Math.random()*.45});
  }
  function snow(t){
    var k=Math.min(3,(t-(last||t))/16.7); last=t;
    ctx.clearRect(0,0,W,H); ctx.fillStyle='#fff';
    flakes.forEach(function(f){
      f.y+=f.v*k; f.p+=.012*k; f.x+=Math.sin(f.p)*.4*k;
      if(f.y>H+5){f.y=-5; f.x=Math.random()*W;}
      ctx.globalAlpha=f.a; ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,6.3); ctx.fill();
    });
    ctx.globalAlpha=1;
    frame=requestAnimationFrame(snow);
  }
  /* senelis praskrenda kas ~40 s */
  function fly(){
    if(!root) return;
    var s=document.createElement('div'); s.className='skx-santa';
    s.innerHTML='<span>Linksmų švenčių!</span>'+SANTA;
    s.addEventListener('animationend',function(e){ if(e.target===s&&s.parentNode) s.parentNode.removeChild(s); });
    root.appendChild(s);
    santaT=setTimeout(fly,40000);
  }
  function start(){
    if(root) return;
    root=document.createElement('div'); root.id='skx'; root.setAttribute('aria-hidden','true');
    var bulbs='', n=Math.ceil(window.innerWidth/44)+1, i;
    for(i=0;i<n;i++) bulbs+='<i></i>';
    root.innerHTML='<div class="skx-lights">'+bulbs+'</div>';
    document.body.appendChild(root);
    if(!reduced){
      cv=document.createElement('canvas'); cv.className='skx-snow'; root.appendChild(cv); ctx=cv.getContext('2d');
      size(); last=0; frame=requestAnimationFrame(snow);
      window.addEventListener('resize',size);
      santaT=setTimeout(fly,3500);
    }
  }
  function stop(){
    cancelAnimationFrame(frame); clearTimeout(santaT);
    window.removeEventListener('resize',size);
    if(root&&root.parentNode) root.parentNode.removeChild(root);
    root=null;
  }
  function button(){
    if(document.getElementById('skx-btn')) return;
    var b=document.createElement('button'); b.id='skx-btn'; b.type='button'; b.textContent='🎄';
    function label(){
      var on=!off(), text=on?'Išjungti kalėdinius papuošimus':'Įjungti kalėdinius papuošimus';
      b.setAttribute('aria-label',text); b.title=text; b.setAttribute('aria-pressed',on?'true':'false');
    }
    b.addEventListener('click',function(){ var wasOff=off(); remember(!wasOff); if(wasOff) start(); else stop(); label(); });
    label(); document.body.appendChild(b);
  }
  /* po 1,5 s, kad netrukdytu puslapio uzkrovimui (Builder hydration) */
  function init(){ setTimeout(function(){ button(); if(!off()) start(); },1500); }
  if(document.readyState==='complete') init(); else window.addEventListener('load',init);
})();
