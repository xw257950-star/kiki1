/* ================= 1. 状态栏时间 ================= */
function tick(){
  const d=new Date();
  let h=d.getHours(), m=String(d.getMinutes()).padStart(2,'0');
  document.getElementById('clock').textContent = h+':'+m;
}
tick(); setInterval(tick,10000);

/* ================= 2. 页面切换 ================= */
const SCREENS={
  splash:{el:'s-splash',cap:'01 · 开屏页',tab:false,status:'dark'},
  style:{el:'s-style',cap:'02 · 风格选择引导页',tab:false,status:'dark'},
  body:{el:'s-body',cap:'03 · 身材选择引导页',tab:false,status:'dark'},
  login:{el:'s-login',cap:'04 · 登录页',tab:false,status:'dark'},
  home:{el:'s-home',cap:'05 · Tab1 发现页',tab:true,status:'dark'},
  wardrobe:{el:'s-wardrobe',cap:'06 · Tab2 衣橱页',tab:true,status:'dark'},
  community:{el:'s-community',cap:'07 · Tab3 社区页',tab:true,status:'dark'},
  me:{el:'s-me',cap:'08 · Tab4 我的页',tab:true,status:'dark'},
  detail:{el:'s-detail',cap:'09 · 穿搭详情页',tab:false,status:'dark'},
  outfit:{el:'s-outfit',cap:'10 · 创建搭配页',tab:false,status:'dark'},
  records:{el:'s-records',cap:'11 · 穿搭记录页',tab:false,status:'dark'},
  entry:{el:'s-entry',cap:'12 · 衣橱录入单品',tab:false,status:'dark'}
};
let cur='splash', stack=[];
function go(key,noPush){
  if(!SCREENS[key]) return;
  if(!noPush && key!==cur) rememberScreen();
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('on'));
  document.getElementById(SCREENS[key].el).classList.add('on');
  document.getElementById('caption').textContent=SCREENS[key].cap;
  document.getElementById('tabbar').classList.toggle('show',!!SCREENS[key].tab);
  if(SCREENS[key].tab) setTab(key);
  document.querySelectorAll('.pg').forEach(p=>p.scrollTop=0);
  const sb=document.getElementById('statusbar');
  sb.classList.toggle('light',SCREENS[key].status==='light');
  cur=key;
  const pageURL = new URL(pageFiles[key], document.baseURI);
  if (key === 'splash' && initialHash) pageURL.hash = initialHash;
  if (key === 'detail' && detail) pageURL.hash = detail.id;
  history.replaceState(null, '', pageURL);
  document.title = 'KIKI · ' + SCREENS[key].cap.replace(/^.*? · /, '');
  if(typeof refreshScreen==='function') refreshScreen(key);
}
function setTab(key){ document.querySelectorAll('.tabbar .tb').forEach(t=>t.classList.toggle('on',t.dataset.tab===key)); }

/* ================= 3. Toast ================= */
let toastTimer;
function toast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>t.classList.remove('show'),1900);
}

/* ================= 3.5 登录态 & 场景触发登录（登录已移出主流程） ================= */
let logged=false, pendingAfterLogin=null;
function requireLogin(next,msg){
  if(logged){ next(); return; }
  pendingAfterLogin=next;
  toast(msg||'先登录一下，才能帮你保存');
  go('login');
}

/* ================= 4. 色板：手绘水果 SVG（水印/图标沿用，身材页改用照片） ================= */
const FRUIT={
  avocado:`<svg viewBox="0 0 100 100"><path d="M50 12c-14 0-24 12-24 29 0 20 9 40 24 40s24-20 24-40c0-17-10-29-24-29Z"/><path d="M50 24c-8 0-14 8-14 20 0 13 6 26 14 26s14-13 14-26c0-12-6-20-14-20Z" opacity=".65"/><circle cx="50" cy="60" r="8"/><path d="M50 12v-5"/></svg>`,
  pear:`<svg viewBox="0 0 100 100"><path d="M50 10c-5 0-8 4-8 9 0 5 2 8 2 12-1 8-10 12-15 20-7 11-5 27 5 34 6 4 12 5 16 5s10-1 16-5c10-7 12-23 5-34-5-8-14-12-15-20 0-4 2-7 2-12 0-5-3-9-8-9Z"/><path d="M50 20c-3 1-4 4-3 7" opacity=".6"/><circle cx="50" cy="63" r="7" opacity=".55"/></svg>`,
  coconut:`<svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="27"/><path d="M50 25c-9 0-13 13-11 27s7 27 11 27 9-13 11-27-2-27-11-27Z" opacity=".6"/><path d="M50 8c-4 0-6 3-5 6l3 8c1 3 4 3 5 0l3-8c1-3-1-6-6-6Z"/><circle cx="41" cy="45" r="2.4" fill="currentColor" stroke="none"/><circle cx="55" cy="61" r="2.4" fill="currentColor" stroke="none"/></svg>`,
  apple:`<svg viewBox="0 0 100 100"><path d="M50 26c-6-6-16-8-23-2-9 7-9 24-1 37 5 8 12 15 18 15 2 0 4-1 6-1s4 1 6 1c6 0 13-7 18-15 8-13 8-30-1-37-7-6-17-4-23 2Z"/><path d="M50 26c-2-6 0-13 5-17 4-3 9-3 11-1-1 5-4 12-9 15-3 2-5 3-7 3Z" opacity=".6"/><path d="M50 8v6"/><circle cx="42" cy="50" r="7" opacity=".5"/></svg>`
};
const GARMENT={
  top:`<svg viewBox="0 0 60 60"><path d="M20 12 30 17 40 12l10 5-5 9-5-2v22H20V24l-5 2-5-9 10-5Z"/><path d="M25 12c1 4 8 4 10 0"/></svg>`,
  pants:`<svg viewBox="0 0 60 60"><path d="M20 10h20l3 40h-9l-4-24-4 24h-9l3-40Z"/><path d="M20 10c0 5 20 5 20 0"/><path d="M29 26h2v8h-2z" opacity=".6"/></svg>`,
  skirt:`<svg viewBox="0 0 60 60"><path d="M18 14h24l7 34H11l7-34Z"/><path d="M18 14c2 4 22 4 24 0"/><path d="M19 22h22" opacity=".55"/><path d="M17 30h26" opacity=".55"/></svg>`,
  dress:`<svg viewBox="0 0 60 60"><path d="M24 10 30 14 36 10l7 4-3 8-3-1 9 27H14l9-27-3 1-3-8 7-4Z"/><path d="M27 10c1 3 5 3 6 0"/><path d="M21 28h18" opacity=".55"/></svg>`,
  coat:`<svg viewBox="0 0 60 60"><path d="M22 10 30 15 38 10l9 5V50H13V15l9-5Z"/><path d="M30 15v35"/><path d="M30 15 24 22M30 15l6 7" opacity=".6"/><circle cx="30" cy="30" r="1.6" fill="currentColor" stroke="none"/></svg>`,
  acc:`<svg viewBox="0 0 60 60"><path d="M30 8c-6 0-10 5-10 11v13a6 6 0 0 0 12 0V19"/><path d="M20 32l-6 8c-2 3 0 6 3 6h26c3 0 5-3 3-6l-6-8"/></svg>`,
  shoe:`<svg viewBox="0 0 60 60"><path d="M10 40v-7c0-6 3-9 6-13 2-3 6-3 8 0l4 6c7 4 18 5 26 6 3 .4 6 2.2 6 5v3H10Z"/><path d="M10 44h40" opacity=".55"/></svg>`
};

/* ================= 5. 风格数据（含对应曲目，仅展示不播放） ================= */
const STYLES=[
  {k:'y2k',cn:'千禧风',en:'Y2K',img:'assets/style-y2k.jpg',song:'KiiiKiii — 404'},
  {k:'korean',cn:'韩式简约风',en:'Korean Minimal',img:'assets/style-korean.jpg',song:'边伯贤 — Un Village'},
  {k:'american',cn:'美式休闲风',en:'American Casual',img:'assets/style-american.jpg',song:'Mariah Carey — Touch My Body'},
  {k:'hk',cn:'港式轻熟风',en:'HK Chic',img:'assets/style-hk.jpg',song:'AGA — 圆'},
  {k:'newcn',cn:'新中式',en:'New Chinese',img:'assets/style-newcn.jpg',song:'王菲 — 红豆'}
];
const BODIES=[
  {k:'H',cn:'牛油果型',ds:'H 型 · 肩腰胯接近',img:'assets/body-h.jpg'},
  {k:'pear',cn:'梨型',ds:'肩窄胯宽 · 下半身友好',img:'assets/body-pear.jpg'},
  {k:'hour',cn:'椰子型',ds:'沙漏型 · 腰线明显',img:'assets/body-hour.jpg'},
  {k:'apple',cn:'苹果型',ds:'腰腹丰满 · 匀称四肢',img:'assets/body-apple.jpg'}
];

/* ================= 6. 开屏页：颗粒汇聚 Kiki Logo（手写体 Great Vibes + 持续颗粒抖动 + 噪点层） ================= */
function runSplash(){
  const showCopy=()=>document.getElementById('splashCopy').classList.add('show');
  try{
  const cv=document.getElementById('splashCanvas');
  const ctx=cv.getContext('2d');
  const dpr=Math.min(window.devicePixelRatio||1,2);
  let W=Math.round(cv.getBoundingClientRect().width), H=Math.round(cv.getBoundingClientRect().height);
  if(W<20||H<20){
    const r=cv.parentElement.getBoundingClientRect();
    W=Math.round(r.width)||392; H=Math.round(r.height)||812;
  }
  cv.width=W*dpr; cv.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);

  // 用 Great Vibes 手写体采样 "Kiki" 形状
  const off=document.createElement('canvas'); off.width=W; off.height=H;
  const octx=off.getContext('2d');
  octx.fillStyle='#000';
  octx.textAlign='center'; octx.textBaseline='middle';
  const fs=Math.min(128,W*0.38);
  octx.font=fs+"px 'Great Vibes', cursive";
  octx.fillText('Kiki',W/2,H*0.40);

  const data=octx.getImageData(0,0,W,H).data;
  const targets=[];
  const step=3; // 更密的采样 → 更细腻的颗粒
  for(let y=0;y<H;y+=step){
    for(let x=0;x<W;x+=step){
      if(data[(y*W+x)*4+3]>128) targets.push({x,y});
    }
  }
  // 加入一些散落的"尘埃"颗粒，让整体有颗粒感而非实心字
  const dust=[];
  for(let i=0;i<140;i++){
    dust.push({
      x:W/2+(Math.random()-0.5)*W*1.2,
      y:H*0.40+(Math.random()-0.5)*H*0.5,
      r:0.6+Math.random()*1.2,
      a:0.15+Math.random()*0.4
    });
  }
  const parts=targets.map(t=>({
    tx:t.x, ty:t.y,
    x:W/2+(Math.random()-0.5)*W*1.5,
    y:H*0.40+(Math.random()-0.5)*H*0.9,
    r:1.0+Math.random()*1.6,
    e:0.028+Math.random()*0.05,
    a:0,
    jx:(Math.random()-0.5)*1.2,  // 汇聚后的持续抖动幅度（颗粒感）
    jy:(Math.random()-0.5)*1.2,
    jp:Math.random()*6.283      // 抖动相位
  }));
  const maxE=Math.max(...parts.map(p=>p.e));
  let t0=performance.now();
  const DUR=2600;
  function frame(now){
    const p=Math.min((now-t0)/DUR,1);
    ctx.clearRect(0,0,W,H);
    ctx.shadowColor='rgba(111,199,168,.5)'; ctx.shadowBlur=12;

    // 散落尘埃（一直漂浮，营造颗粒氛围）
    for(const d of dust){
      d.x += (Math.random()-0.5)*0.4;
      d.y += (Math.random()-0.5)*0.4;
      ctx.globalAlpha = d.a * (0.5+p*0.5);
      ctx.fillStyle='#9ED8C4';
      ctx.beginPath(); ctx.arc(d.x,d.y,d.r,0,6.283); ctx.fill();
    }

    // Kiki 粒子：汇聚后持续微小抖动 → 保持颗粒感，不变成实心平滑字
    for(const q of parts){
      const e=Math.min(p*(q.e/maxE)*1.5,1);
      q.a+=Math.min((1-q.a)*0.12,0.2);
      q.x+=(q.tx-q.x)*(0.045+e*0.22);
      q.y+=(q.ty-q.y)*(0.045+e*0.22);
      // 汇聚后加入持续抖动
      const jitter = (p>=1) ? 1 : 0;
      const ox = jitter * Math.sin(now*0.004+q.jp) * q.jx;
      const oy = jitter * Math.cos(now*0.004+q.jp) * q.jy;
      ctx.globalAlpha=Math.min(q.a,1)*(0.5+p*0.5);
      ctx.fillStyle= (p>0.6)?'#5FBEA0':'#8FD6BE';
      ctx.beginPath(); ctx.arc(q.x+ox,q.y+oy,q.r*(0.6+p*0.6),0,6.283); ctx.fill();
    }
    ctx.globalAlpha=1; ctx.shadowBlur=0;
    if(p<1) requestAnimationFrame(frame);
    else{
      showCopy();
      requestAnimationFrame(frame); // 动画结束后继续循环，保持颗粒抖动
    }
  }
  document.fonts.ready.then(()=>requestAnimationFrame(frame));
  }catch(err){ console.warn('splash animation skipped:',err); showCopy(); }
}

/* ================= 7. 风格轮播（风格页 & 发现页：均持续自动轮播，支持手动切换） ================= */
let curSlide=0;
function buildSlides(host){
  host.innerHTML='';
  STYLES.forEach((s,i)=>{
    const d=document.createElement('div');
    d.className='slide'+(i===0?' on':'');
    d.style.backgroundImage=`url("${s.img}")`;
    d.innerHTML=`<div class="veil"></div><div class="cap"><div class="en">${s.en}</div><div class="cn">${s.cn}</div></div>`;
    host.appendChild(d);
  });
}
function setSlide(i,host,dots){
  const arr=[...host.children];
  curSlide=(i+arr.length)%arr.length;
  arr.forEach((el,k)=>el.classList.toggle('on',k===curSlide));
  if(dots) [...dots.children].forEach((d,k)=>d.classList.toggle('on',k===curSlide));
}
// 风格页
const styleHost=document.getElementById('slides');
const dots=document.getElementById('dots');
buildSlides(styleHost);
STYLES.forEach((s,i)=>{const d=document.createElement('i'); if(i===0)d.classList.add('on'); d.onclick=()=>{setSlide(i,styleHost,dots);}; dots.appendChild(d);});
document.getElementById('prevS').onclick=()=>setSlide(curSlide-1,styleHost,dots);
document.getElementById('nextS').onclick=()=>setSlide(curSlide+1,styleHost,dots);

// 风格页轮播：持续自动轮播，左右箭头与圆点可手动切换
let autoTimer;
function startAuto(){
  clearInterval(autoTimer);
  autoTimer=setInterval(()=>{ setSlide(curSlide+1,styleHost,dots); },4200);
}
startAuto();

// 发现页轮播：持续自动轮播
const c2=document.getElementById('carousel2');
buildSlides(c2);
let s2=0; setInterval(()=>{ s2=(s2+1)%STYLES.length; [...c2.children].forEach((el,k)=>el.classList.toggle('on',k===s2)); },3800);

/* ================= 12. 发现页内容 ================= */
const feeds=[
  {img:'assets/feed-1.jpg',tag:'韩式简约风',n:'Kiki 灵感',d:'针织开衫与直筒牛仔裤',w:FRUIT.avocado,l:128,c:12,
   it:[['上衣','奶油色针织开衫','top'],['下装','直筒牛仔裤','pants'],['鞋子','白色帆布鞋','shoe'],['包包','帆布托特包','acc']],st:'日常出行'},
  {img:'assets/feed-2.jpg',tag:'新中式',n:'Kiki 灵感',d:'盘扣衬衫 + 缎面半裙',w:FRUIT.pear,l:342,c:27,
   it:[['上衣','盘扣衬衫','top'],['下装','缎面半身裙','skirt'],['鞋子','玛丽珍小皮鞋','shoe'],['包包','奶油手提包','acc']],st:'约会'},
  {img:'assets/feed-3.jpg',tag:'千禧风',n:'Kiki 灵感',d:'渐变短上衣 + 低腰阔腿裤',w:FRUIT.coconut,l:96,c:8,
   it:[['上衣','渐变短上衣','top'],['下装','低腰阔腿裤','pants'],['鞋子','白色帆布鞋','shoe'],['包包','帆布托特包','acc']],st:'聚会'},
  {img:'assets/feed-4.jpg',tag:'港式轻熟风',n:'Kiki 灵感',d:'米杏西装 + 缎面吊带',w:FRUIT.apple,l:210,c:19,
   it:[['外套','米杏小西装','coat'],['上衣','缎面吊带','top'],['下装','直筒西裤','pants'],['鞋子','尖头平底鞋','shoe']],st:'通勤'}
];
const goods=[
  {n:'Baekhyun咕噜酱',s:'韩系软萌玩偶周边',p:'¥69',img:'assets/goods-doll.jpg'},
  {n:'KIKI 果冻包',s:'软萌联名 · 线下店铺合作单品',p:'¥129',img:'assets/goods-jellybag.jpg'},
  {n:'韩系托特包',s:'KIKI 专属优惠',p:'¥59',img:'assets/goods-tote.png'},
  {n:'ins小众设计帽子',s:'合作 IP · 秋冬适配',p:'¥89',img:'assets/goods-hat.png'}
];
