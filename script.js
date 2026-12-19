/* ── FORM SUBMIT ── */
var formSubmitted = false;
function formSubmit(){
  formSubmitted = true;
  const btn=document.getElementById('sb'),bi=document.getElementById('bi'),bt=document.getElementById('bt');
  btn.disabled=true;
  bi.className='fas fa-spinner fa-spin'; bt.textContent=' Sending…';
}
document.getElementById('hidden_iframe').onload = function(){
  if(formSubmitted){
    document.getElementById('bi').className='fas fa-check';
    document.getElementById('bt').textContent=' Sent!';
    showToast("Message sent! I'll reply within 24 hours.",'ok');
    setTimeout(()=>{
      document.getElementById('sb').disabled=false;
      document.getElementById('bi').className='fas fa-paper-plane';
      document.getElementById('bt').textContent='Send Message';
      document.getElementById('cForm').reset();
      document.getElementById('cc').textContent='0 / 2000';
    },3500);
    formSubmitted=false;
  }
};

/* ── 1. PARTICLES ── */
(function(){
  const cv=document.getElementById('pCanvas'),ctx=cv.getContext('2d');
  let W,H,pts=[],mx=null,my=null;
  const resize=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};
  resize();addEventListener('resize',resize);
  addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
  class P{
    constructor(){this.reset(true)}
    reset(init=false){this.x=Math.random()*W;this.y=init?Math.random()*H:(Math.random()<.5?-4:H+4);this.r=Math.random()*1.5+.3;this.vx=(Math.random()-.5)*.4;this.vy=(Math.random()-.5)*.4;this.a=Math.random()*.5+.12;this.c=Math.random()<.6?'0,212,255':'124,58,237'}
    tick(){this.x+=this.vx;this.y+=this.vy;if(mx){const dx=mx-this.x,dy=my-this.y,d=Math.hypot(dx,dy);if(d<120){this.x-=dx*.028;this.y-=dy*.028}}if(this.x<-5||this.x>W+5||this.y<-5||this.y>H+5)this.reset()}
    draw(){ctx.beginPath();ctx.arc(this.x,this.y,this.r,0,Math.PI*2);ctx.fillStyle=`rgba(${this.c},${this.a})`;ctx.fill()}
  }
  for(let i=0;i<140;i++)pts.push(new P());
  function connect(){for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const d=Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y);if(d<88){ctx.beginPath();ctx.strokeStyle=`rgba(0,212,255,${.2*(1-d/88)})`;ctx.lineWidth=.4;ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.stroke()}}}
  (function loop(){ctx.clearRect(0,0,W,H);pts.forEach(p=>{p.tick();p.draw()});connect();requestAnimationFrame(loop)})();
})();

/* ── 2. CURSOR ── */
const cD=document.getElementById('cDot'),cR=document.getElementById('cRing');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cD.style.left=mx+'px';cD.style.top=my+'px'});
document.addEventListener('mousedown',()=>{cD.classList.add('ck');cR.classList.add('ck')});
document.addEventListener('mouseup',()=>{cD.classList.remove('ck');cR.classList.remove('ck')});
(function tickC(){rx+=(mx-rx)*.13;ry+=(my-ry)*.13;cR.style.left=rx+'px';cR.style.top=ry+'px';requestAnimationFrame(tickC)})();
function ah(sel,c='hv'){document.querySelectorAll(sel).forEach(el=>{el.addEventListener('mouseenter',()=>{cD.classList.add(c);cR.classList.add(c)});el.addEventListener('mouseleave',()=>{cD.classList.remove(c);cR.classList.remove(c)})})}
ah('a,button,.sc2,.pc,.tcc,.tg,.fb,.sol,.ob,.mc,.bkt,.hbg,.ec,.cit,.ccard');
ah('input,textarea','tx');

/* ── 3. SCROLL PROGRESS + NAV ── */
window.addEventListener('scroll',()=>{
  const p=scrollY/(document.documentElement.scrollHeight-innerHeight)*100;
  document.getElementById('pb').style.width=p+'%';
  document.getElementById('nav').classList.toggle('sc',scrollY>60);
  document.querySelectorAll('section[id]').forEach(s=>{
    const t=s.offsetTop-100,b=t+s.offsetHeight;
    if(scrollY>=t&&scrollY<b)
      document.querySelectorAll('.navl a').forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+s.id));
  });
});

/* ── 4. MOBILE MENU ── */
function tM(){const m=document.getElementById('mm'),h=document.getElementById('hbg');m.classList.toggle('op');h.classList.toggle('op')}
function cM(){document.getElementById('mm').classList.remove('op');document.getElementById('hbg').classList.remove('op')}

/* ── 5. TYPED TEXT ── */
const phs=['Flutter Developer','Mobile App Developer','AI/ML Enthusiast','Full Stack Developer','UI/UX Designer'];
let pi=0,ci=0,dl=false;
const tEl=document.getElementById('tEl');
function type(){const p=phs[pi];if(!dl){tEl.textContent=p.slice(0,++ci);if(ci===p.length){dl=true;setTimeout(type,2000);return}}else{tEl.textContent=p.slice(0,--ci);if(ci===0){dl=false;pi=(pi+1)%phs.length}}setTimeout(type,dl?52:80)}
type();

/* ── 6. SCROLL REVEAL ── */
const ro=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){const d=parseFloat(e.target.dataset.d)||0;setTimeout(()=>e.target.classList.add('vi'),d)}})},{threshold:.1});
document.querySelectorAll('.rv,.rvl,.rvr').forEach((el,i)=>{el.dataset.d=Math.min(i%6*65,340);ro.observe(el)});

/* ── 7. COUNTERS ── */
const co=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){const t=+e.target.dataset.t,dur=1500;let s=null;const step=ts=>{if(!s)s=ts;const p=Math.min((ts-s)/dur,1),ez=1-Math.pow(1-p,3);e.target.textContent=Math.round(ez*t);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step);co.unobserve(e.target)}})},{threshold:.5});
document.querySelectorAll('.ctr').forEach(el=>co.observe(el));

/* ── 8. SPOTLIGHT on cards ── */
document.querySelectorAll('.sc2,.ec,.ccard').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');c.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%')})});

/* ── 9. 3D TILT HERO ── */
const hCard=document.getElementById('hCard');
if(hCard){hCard.parentElement.addEventListener('mousemove',e=>{const r=hCard.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;hCard.style.transform=`perspective(760px) rotateX(${((e.clientY-cy)/r.height)*16}deg) rotateY(${((e.clientX-cx)/r.width)*-16}deg) scale(1.04)`});hCard.parentElement.addEventListener('mouseleave',()=>{hCard.style.transform='perspective(760px) rotateX(0) rotateY(0) scale(1)'})}

/* ── 10. RIPPLE ── */
document.querySelectorAll('.btp,.bto').forEach(b=>{b.addEventListener('click',e=>{const r=b.getBoundingClientRect(),rp=document.createElement('span'),sz=Math.max(r.width,r.height)*2;rp.className='rpl';rp.style.cssText=`width:${sz}px;height:${sz}px;left:${e.clientX-r.left-sz/2}px;top:${e.clientY-r.top-sz/2}px`;b.appendChild(rp);setTimeout(()=>rp.remove(),630)})});

/* ── 11. MAGNETIC BUTTONS ── */
document.querySelectorAll('.mb').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.3}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener('mouseleave',()=>{b.style.transform='translate(0,0)'})});

/* ── 12. PROJECT FILTER ── */
document.querySelectorAll('.fb').forEach(btn=>{btn.addEventListener('click',()=>{document.querySelectorAll('.fb').forEach(b=>b.classList.remove('act'));btn.classList.add('act');const f=btn.dataset.f;document.querySelectorAll('.pc').forEach(c=>{const show=f==='all'||(c.dataset.cat||'').includes(f);if(show){c.classList.remove('hd');c.style.animation='none';requestAnimationFrame(()=>{c.style.animation='pi .38s forwards'})}else{c.style.opacity='0';c.style.transform='scale(.93)';setTimeout(()=>c.classList.add('hd'),310)}})})});

/* ── 13. PROJECT MODAL ── */
function oM(card){document.getElementById('mImg').src=card.dataset.img||'';document.getElementById('mTag').textContent=card.dataset.tag||'';document.getElementById('mTtl').textContent=card.dataset.title||'';document.getElementById('mDsc').textContent=card.dataset.desc||'';document.getElementById('mTcs').innerHTML=(card.dataset.techs||'').split(',').map(t=>`<span class="mtech">${t.trim()}</span>`).join('');document.getElementById('pModal').classList.add('op');document.body.style.overflow='hidden'}
document.getElementById('mCls').addEventListener('click',cMod);
document.getElementById('pModal').addEventListener('click',e=>{if(e.target===document.getElementById('pModal'))cMod()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')cMod()});
function cMod(){document.getElementById('pModal').classList.remove('op');document.body.style.overflow=''}

/* ── 14. CHAR COUNTER ── */
const msEl=document.getElementById('ms'),ccEl=document.getElementById('cc');
msEl.addEventListener('input',()=>{const n=msEl.value.length;ccEl.textContent=`${n} / 2000`;ccEl.className='cc'+(n>1800?' wn':'')+(n>=2000?' ov':'')});

/* ── 15. TOAST ── */
let tTimer;
function showToast(msg,type='inf'){const t=document.getElementById('toast');t.className=`toast ${type}`;const icons={ok:'fa-check-circle',err:'fa-exclamation-circle',inf:'fa-info-circle'};t.innerHTML=`<i class="fas ${icons[type]}"></i> ${msg}`;t.classList.add('show');clearTimeout(tTimer);tTimer=setTimeout(()=>t.classList.remove('show'),4500)}

/* ── 16. INPUT LABEL ANIMATION ── */
document.querySelectorAll('.fg input,.fg textarea').forEach(inp=>{inp.addEventListener('focus',()=>{const l=inp.parentElement.querySelector('label');if(l)l.style.color='var(--accent)'});inp.addEventListener('blur',()=>{const l=inp.parentElement.querySelector('label');if(l)l.style.color=''})});

/* ── 17. CERT MODAL ── */
const badgeColorMap = {
  blue:   {border:'rgba(0,212,255,.2)',   bg:'rgba(0,212,255,.08)',   color:'var(--accent)'},
  purple: {border:'rgba(124,58,237,.25)', bg:'rgba(124,58,237,.1)',   color:'#a78bfa'},
  green:  {border:'rgba(16,185,129,.25)', bg:'rgba(16,185,129,.1)',   color:'var(--accent3)'},
  orange: {border:'rgba(251,146,60,.25)', bg:'rgba(251,146,60,.08)',  color:'#fb923c'},
};

function openCert(card){
  const img     = card.dataset.img     || '';
  const title   = card.dataset.title   || '';
  const issuer  = card.dataset.issuer  || '';
  const date    = card.dataset.date    || '';
  const badge   = card.dataset.badge   || '';
  const bClass  = card.dataset.badgeClass || 'blue';
  const desc    = card.dataset.desc    || '';
  const skills  = card.dataset.skills  || '';
  const verify  = card.dataset.verify  || '#';

  /* Image / placeholder */
  const wrap = document.getElementById('certImgWrap');
  if(img){
    wrap.innerHTML = `<img class="cmimg" src="${img}" alt="${title}" onerror="this.parentElement.innerHTML=buildPlaceholder('${bClass}')"/>`;
  } else {
    wrap.innerHTML = buildPlaceholder(bClass);
  }

  /* Top badge row */
  const bc = badgeColorMap[bClass] || badgeColorMap.blue;
  document.getElementById('certTopRow').innerHTML =
    `<span class="cbadge ${bClass}">${badge}</span>`;

  /* Title */
  document.getElementById('certTitle').textContent = title;

  /* Meta: issuer + date */
  document.getElementById('certMeta').innerHTML =
    `<div class="cm-meta-item"><i class="fas fa-building"></i>${issuer}</div>
     <div class="cm-meta-item"><i class="fas fa-calendar-alt"></i>${date}</div>`;

  /* Description */
  document.getElementById('certDesc').textContent = desc;

  /* Skills */
  const skillsHtml = skills.split(',').map(s=>`<span class="cm-skill">${s.trim()}</span>`).join('');
  document.getElementById('certSkills').innerHTML = skillsHtml;

  /* Verify link */
  const vLink = document.getElementById('certVerify');
  if(verify && verify !== '#'){
    vLink.href = verify;
    vLink.style.display = 'inline-flex';
  } else {
    vLink.href = '#';
    vLink.style.display = 'none'; // hide if no real link
  }

  /* Open */
  document.getElementById('certModal').classList.add('op');
  document.body.style.overflow = 'hidden';
}

function buildPlaceholder(bClass){
  const iconMap = {blue:'fa-certificate',purple:'fa-robot',green:'fa-graduation-cap',orange:'fa-fire'};
  const icon = iconMap[bClass] || 'fa-certificate';
  return `<div class="cmimg-placeholder">
    <i class="fas ${icon} bigico" style="color:var(--accent);opacity:.35;font-size:4rem"></i>
    <span>Certificate Image</span>
    <small style="color:var(--muted);font-size:.72rem">Add your image path to data-img</small>
  </div>`;
}

function closeCert(){
  document.getElementById('certModal').classList.remove('op');
  document.body.style.overflow='';
}

document.getElementById('certClose').addEventListener('click', closeCert);
document.getElementById('certModal').addEventListener('click', e=>{
  if(e.target === document.getElementById('certModal')) closeCert();
});
document.addEventListener('keydown', e=>{
  if(e.key==='Escape') closeCert();
});
/* Prevent modal inner click from bubbling to backdrop */
document.querySelector('.cmb').addEventListener('click', e=>e.stopPropagation());
