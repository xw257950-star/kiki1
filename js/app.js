const $ = id => document.getElementById(id);
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, ch =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const id = () => globalThis.crypto?.randomUUID?.() ?? Date.now() + '-' + Math.random();
const today = () => new Date().toLocaleDateString('sv-SE');
const styles = STYLES.map(x => x.cn);
const seasons = ['春秋','夏','冬','四季'];
const colors = ['白色','黑色','米色','灰色','蓝色','粉色','棕色','其他'];
const icons = {'上衣':'top','裤子':'pants','半裙':'skirt','连衣裙':'dress','外套':'coat','鞋子':'shoe','配饰':'acc'};
const categories = Object.keys(icons);
const sample = [
  ['奶油针织衫','上衣','米色','春秋'],['直筒牛仔裤','裤子','蓝色','四季'],
  ['缎面半身裙','半裙','黑色','春秋'],['米杏小西装','外套','米色','春秋'],
  ['白色帆布鞋','鞋子','白色','四季'],['帆布托特包','配饰','白色','四季'],
  ['盘扣衬衫','上衣','白色','春秋'],['玛丽珍小皮鞋','鞋子','黑色','四季']
].map(([name,cat,color,season],i) => ({id:'sample-'+i,name,cat,color,season,style:i===6?'新中式':'韩式简约风',demo:true}));
let data = {welcome:false,profile:'',styles:[],bodies:[],closet:sample,records:[],saved:{},pieces:[],folders:[],likes:[],hidden:[],views:{},viewsByStyle:{},comments:{},posts:[],music:false};
try { Object.assign(data, JSON.parse(localStorage.getItem('kiki-world-v1') || '{}')); }
catch { /* Start with the prototype defaults if the saved data is unavailable. */ }
function save(patch) {
  const next = {...data,...patch};
  try { localStorage.setItem('kiki-world-v1',JSON.stringify(next)); }
  catch { toast('保存失败，浏览器空间可能不足。可缩小照片后重试。'); return false; }
  data = next;
  return true;
}
const btn = (label, handler, className='mini-btn') => {
  const node = document.createElement('button');
  node.type = 'button'; node.className = className; node.textContent = label; node.onclick = handler;
  return node;
};
const box = (label, type='text') => {
  const input = document.createElement('input');
  input.className='box'; input.type=type; input.setAttribute('aria-label',label);
  if(type !== 'date') input.placeholder=label;
  return input;
};
function select(label, values, selected='', placeholder=label) {
  const input = document.createElement('select');
  input.className='box'; input.setAttribute('aria-label',label);
  if(placeholder) input.add(new Option(placeholder,''));
  values.forEach(value => input.add(new Option(value,value)));
  input.value=selected;
  return input;
}
function field(label, input) {
  const node=document.createElement('label');
  node.className='field';
  const title=document.createElement('span'); title.className='k'; title.textContent=label;
  node.append(title,input);
  return node;
}
function empty(host, title, action, label) {
  const node=document.createElement('div'); node.className='empty';
  const h=document.createElement('div'); h.className='t'; h.textContent=title;
  node.append(h);
  if(action) node.append(btn(label,action));
  host.append(node);
}
let panelDraw;
SCREENS.panel={el:'s-panel',cap:'Kiki · 穿搭工作台',tab:false,status:'dark'};
function rememberScreen() {
  const active=document.querySelector('.screen.on .pg');
  stack.push({key:cur,title:$('panelTitle').textContent,draw:panelDraw,detail,scroll:active?.scrollTop||0});
}
function panel(title, draw) {
  rememberScreen();
  panelDraw=draw;
  $('panelTitle').textContent=title;
  go('panel',true);
}
function back() {
  if(cur==='login') pendingAfterLogin=null;
  const previous=stack.pop();
  if(!previous){go('home',true);return;}
  panelDraw=previous.draw;
  detail=previous.detail;
  $('panelTitle').textContent=previous.title;
  go(previous.key,true);
  const active=document.querySelector('.screen.on .pg');
  if(active) active.scrollTop=previous.scroll;
}
$('panelBack').onclick=back;
function refreshScreen(key) {
  if(key==='home') renderFeed();
  if(key==='detail' && detail) drawDetail();
  if(key==='wardrobe') renderCloset();
  if(key==='records') renderRecords();
  if(key==='outfit') drawOutfit();
  if(key==='community') renderCommunity();
  if(key==='me') renderMe();
  if(key==='panel') {
    $('panelContent').replaceChildren();
    panelDraw($('panelContent'));
  }
}
document.querySelectorAll('.tabbar .tb').forEach(t => t.onclick=()=>{
  stack=[];
  if(t.dataset.tab==='wardrobe') clearClosetFilters();
  go(t.dataset.tab);
});
let editingPrefs=false, pref={styles:[],bodies:[]};
function launch() {
  if(data.welcome) {
    const linked=feeds.find(x=>x.id===location.hash.slice(1));
    go('home',true);
    if(linked) openDetail(linked);
  } else startPreferences(false);
}
function startPreferences(edit) {
  editingPrefs=edit;
  pref={styles:[...data.styles],bodies:[...data.bodies]};
  drawPreferences(); go('style');
}
function drawPreferences() {
  [['styleGrid',STYLES,'styles'],['bodyGrid',BODIES,'bodies']].forEach(([host,list,key])=>{
    $(host).replaceChildren();
    list.forEach(item=>{
      const active=pref[key].includes(item.k);
      const card=btn('',()=>{
        pref[key]=active?pref[key].filter(x=>x!==item.k):[...pref[key],item.k];
        drawPreferences();
        $(host).querySelector('[data-value="'+item.k+'"]').focus();
      },(key==='styles'?'style-card':'body-card')+(active?' on':''));
      card.dataset.value=item.k;
      card.setAttribute('aria-pressed',String(active));
      card.innerHTML=key==='styles'
        ? '<img src="'+item.img+'" alt=""><div class="lb"><div class="cn">'+item.cn+'</div><div class="en">'+item.en+'</div></div>'
        : '<div class="fruit"><img src="'+item.img+'" alt=""></div><div class="nm">'+item.cn+'</div><div class="ds">'+item.ds+'</div>';
      $(host).append(card);
    });
  });
  $('bodyNext').textContent=editingPrefs?'保存偏好':'完成，去逛逛发现页';
  $('bodyNext').classList.add('ready');
  $('styleNext').classList.add('ready');
}
function finishPreferences() {
  if(!save({...pref,welcome:true})) return;
  stack=[]; go(editingPrefs?'me':'home',true);
  toast(editingPrefs?'偏好已更新':'欢迎来到 Kiki World');
}
$('styleNext').onclick=()=>go('body');
$('styleSkip').onclick=()=>{ if(!editingPrefs) pref.styles=[]; go('body'); };
$('bodyBack').onclick=back;
$('bodyNext').onclick=finishPreferences;
$('bodySkip').onclick=()=>{ if(!editingPrefs) pref.bodies=[]; finishPreferences(); };
logged=Boolean(data.profile);
$('loginBack').onclick=back;
$('s-login').querySelector('.login-title').textContent='你的 Kiki 空间';
$('s-login').querySelector('.login-sub').textContent='创建本机体验档案，保存你的衣物与灵感';
$('s-login').querySelector('.agree').textContent='档案与穿搭数据保存在当前浏览器';
const profileName=box('输入昵称'); profileName.maxLength=20;
$('s-login').querySelector('.login-list').replaceChildren(profileName,btn('开始体验',()=>{
  const profile=profileName.value.trim();
  if(!profile) { toast('请填写昵称'); profileName.focus(); return; }
  if(!save({profile})) return;
  logged=true;
  const next=pendingAfterLogin;
  back(); next?.();
},'btn ready'));
profileName.onkeydown=e=>{if(e.key==='Enter') profileName.nextElementSibling.click();};

feeds.forEach((f,i)=>Object.assign(f,{id:'look-'+(i+1),bodies:[['H','pear'],['hour'],['H','apple'],['hour','apple']][i]}));
feeds.push({id:'look-5',img:'assets/feed-5.jpg',tag:'美式休闲风',n:'Kiki 灵感',d:'轻松的美式休闲层次',w:FRUIT.apple,l:42,c:0,it:[['上衣','修身短袖','top'],['下装','牛仔长裤','pants'],['鞋子','帆布鞋','shoe']],st:'旅行',bodies:['pear','apple']});
const communityExamples = [
  {...feeds[1],id:'community-1',img:'assets/post-newcn.png',n:'小豆泥',d:'新中式初夏穿搭',l:88,c:0},
  {...feeds[0],id:'community-2',img:'assets/post-2.jpg',n:'小灰酱',d:'简约叠穿的一天',l:156,c:0}
];
const allLooks=()=>[...feeds,...communityExamples,...data.posts];
let detail;
let activeFeed='为你推荐';
const score = f => (data.styles.some(key=>STYLES.find(s=>s.k===key)?.cn===f.tag)?12:0)
  + (f.bodies?.some(b=>data.bodies.includes(b))?3:0)
  + Object.keys(data.saved).filter(key=>allLooks().find(x=>x.id===key)?.tag===f.tag).length*5
  + Math.min(data.views[f.id]||0,4) + Math.min(data.viewsByStyle[f.tag]||0,5);
function feedCard(f, home=false) {
  const node=document.createElement('article'); node.className='post';
  const photo=btn('',()=>openDetail(f),'ph');
  photo.setAttribute('aria-label','查看穿搭 '+f.d);
  const img=document.createElement('img'); img.src=f.img; img.alt=f.d; img.loading='lazy'; photo.append(img);
  const tag=document.createElement('span'); tag.className='tag'; tag.textContent=f.tag; photo.append(tag);
  const meta=document.createElement('div'); meta.className='mt';
  const title=btn(f.d,()=>openDetail(f),'who title-link');
  const liked=data.likes.includes(f.id);
  const likes=btn((liked?'♥ ':'♡ ')+(f.l+Number(liked)),()=>{
    const next=data.likes.includes(f.id)?data.likes.filter(x=>x!==f.id):[...data.likes,f.id];
    if(save({likes:next})) { refreshScreen(cur); toast(next.includes(f.id)?'已点赞':'已取消点赞'); }
  },'mini-btn');
  likes.setAttribute('aria-pressed',String(liked)); likes.setAttribute('aria-label','点赞');
  meta.append(title,likes,btn('评论 '+(data.comments[f.id]?.length||0),()=>comments(f)));
  if(home) meta.append(btn('不感兴趣',()=>{
    if(save({hidden:[...data.hidden,f.id]})) { renderFeed(); toast('已减少这条推荐，可在偏好设置中恢复'); }
  }));
  node.append(photo,meta);
  return node;
}
function renderFeed() {
  const host=$('feed'); host.replaceChildren();
  const query=$('feedQuery').value.trim().toLowerCase();
  const found=feeds.filter(f=>!data.hidden.includes(f.id) &&
    (activeFeed==='为你推荐'||f.tag.startsWith(activeFeed)||f.st===activeFeed) &&
    (f.tag+' '+f.d+' '+f.st+' '+f.it.flat().join(' ')).toLowerCase().includes(query))
    .sort((a,b)=>score(b)-score(a));
  found.forEach(f=>host.append(feedCard(f,true)));
  if(!found.length) empty(host,'没有找到符合条件的穿搭',()=>{
    $('feedQuery').value=''; $('homeChips').firstElementChild.click();
  },'清除筛选');
}
$('feedQuery').oninput=renderFeed;
$('homeChips').onclick=e=>{
  const chip=e.target.closest('span'); if(!chip) return;
  activeFeed=chip.textContent; activate($('homeChips'),chip); renderFeed();
};
function activate(host, selected) {
  [...host.children].forEach(x=>{
    x.classList.toggle('on',x===selected);
    x.setAttribute('aria-pressed',String(x===selected));
  });
}
goods.forEach(g=>{
  const item=btn('',()=>panel(g.n,host=>{
    const img=document.createElement('img'); img.src=g.img; img.alt=g.n; img.className='large-photo';
    const text=document.createElement('p'); text.textContent=g.s+' · '+g.p+'（展示价）';
    host.append(img,text);
    empty(host,'暂无可用的官方购买链接');
  }),'good');
  item.innerHTML='<div class="th"><img src="'+g.img+'" alt=""></div><div class="tx"><div class="n">'+g.n+'</div><div class="s">'+g.s+'</div></div>';
  $('goods').append(item);
});
$('homeBell').onclick=()=>panel('消息',host=>empty(host,'暂时没有新消息'));
const quick={wardrobe:()=>{clearClosetFilters();go('wardrobe');},outfit:()=>startOutfit(),records:()=>go('records')};
document.querySelectorAll('#quickRow .q').forEach(q=>q.onclick=quick[q.dataset.q]);
function openDetail(f) {
  if(cur!=='detail'||detail?.id!==f.id) rememberScreen();
  detail=f;
  save({views:{...data.views,[f.id]:(data.views[f.id]||0)+1},
    viewsByStyle:{...data.viewsByStyle,[f.tag]:(data.viewsByStyle[f.tag]||0)+1}});
  go('detail',true);
}
function matching(garment) {
  return garment==='pants'||garment==='skirt'?['裤子','半裙']:categories.filter(cat=>icons[cat]===garment);
}
function findSimilar(parts) {
  clearClosetFilters();
  similarity=[...new Set(parts.flatMap(part=>matching(part[2])))];
  similarNames=parts.map(part=>part[1]);
  go('wardrobe');
}
function drawDetail() {
  const f=detail;
  $('dtHero').style.backgroundImage='url("'+f.img+'")';
  $('dtTag').textContent=f.tag;
  $('dtTitle').textContent=f.d;
  $('dtChips').replaceChildren(...[f.tag,f.st].map(text=>{
    const node=document.createElement('span'); node.textContent=text; return node;
  }));
  const items=$('dtItems'); items.replaceChildren();
  if(!f.it.length) empty(items,'这篇穿搭暂未添加单品');
  f.it.forEach((part,i)=>{
    const [cat,name,icon]=part;
    const row=document.createElement('div'); row.className='dt-item';
    row.innerHTML='<span class="ic">'+(GARMENT[icon]||GARMENT.top)+'</span>';
    row.append(btn(name,()=>piece(f,i),'nm title-link'),btn('找相似',()=>findSimilar([part])));
    items.append(row);
  });
  const saved=Object.hasOwn(data.saved,f.id);
  $('dtSave').textContent=saved?'已收藏 · 管理收藏':'收藏整套灵感';
  $('dtSave').onclick=()=>requireLogin(()=>manageSave(f),'收藏时需要先创建体验档案');
  $('dtSimilar').disabled=!f.it.length;
  $('dtSimilar').onclick=()=>findSimilar(f.it);
  $('dtSims').replaceChildren(...feeds.filter(x=>x.id!==f.id&&!data.hidden.includes(x.id))
    .sort((a,b)=>Number(b.tag===f.tag)-Number(a.tag===f.tag)).slice(0,3)
    .map(x=>{
      const node=btn(x.d,()=>openDetail(x),'dt-sim');
      node.style.backgroundImage='linear-gradient(transparent,#163426aa),url("'+x.img+'")'; return node;
    }));
}
$('dtBack').onclick=back;
$('dtShare').onclick=async()=>{
  const look=detail;
  if(!feeds.includes(look)) { toast('这篇穿搭仅在当前浏览器的原型中可查看'); return; }
  const link=new URL(pageFiles.detail, document.baseURI); link.hash=look.id;
  try { await navigator.clipboard.writeText(link.href); toast('已复制穿搭链接'); }
  catch { panel('分享穿搭',host=>{const input=box('穿搭链接'); input.value=link.href; input.readOnly=true; host.append(input); input.select();}); }
};
function manageSave(f) {
  panel('收藏灵感',host=>{
    const folder=select('保存到',data.folders,data.saved[f.id]||'','默认收藏');
    host.append(field('保存到',folder),btn('保存收藏',()=>{
      if(save({saved:{...data.saved,[f.id]:folder.value}})) { back(); toast('已保存灵感'); }
    },'btn ready'));
    if(Object.hasOwn(data.saved,f.id)) host.append(btn('取消收藏',()=>{
      const saved={...data.saved}; delete saved[f.id];
      if(save({saved})) { back(); toast('已取消收藏'); }
    }));
  });
}
function piece(f,i) {
  const part=f.it[i], key=f.id+':'+i;
  panel(part[1],host=>{
    const photo=document.createElement('div'); photo.className='piece-art';
    photo.innerHTML=GARMENT[part[2]]||GARMENT.top;
    host.append(photo,field('所属类别',document.createTextNode(part[0])),btn('在我的衣橱找相似',()=>findSimilar([part]),'btn ready'));
    const button=btn(data.pieces.includes(key)?'取消单品收藏':'收藏单品',()=>requireLogin(()=>{
      const exists=data.pieces.includes(key);
      if(save({pieces:exists?data.pieces.filter(x=>x!==key):[...data.pieces,key]})) {
        refreshScreen('panel'); toast(exists?'已取消收藏':'已收藏单品');
      }
    }));
    host.append(button);
  });
}
let cat='', similarity=[], similarNames=[];
const wardrobeSearch=box('搜索衣物名称','search');
const colorFilter=select('全部颜色',colors), styleFilter=select('全部风格',styles);
const filterRow=document.createElement('div'); filterRow.className='form-row'; filterRow.append(colorFilter,styleFilter);
const matchesLabel=document.createElement('div'); matchesLabel.className='note';
$('closetFilters').append(wardrobeSearch,filterRow,matchesLabel);
[wardrobeSearch,colorFilter,styleFilter].forEach(input=>input.oninput=renderCloset);
function clearClosetFilters() {
  cat=''; similarity=[]; similarNames=[];
  wardrobeSearch.value=colorFilter.value=styleFilter.value='';
  activate($('seasonChips'),$('seasonChips').firstElementChild);
}
['',...categories].forEach(c=>$('cats').append(btn(c||'全部',()=>{cat=c;renderCloset();},'cat')));
$('seasonChips').onclick=e=>{
  if(e.target.parentElement!==$('seasonChips')) return;
  activate($('seasonChips'),e.target); renderCloset();
};
const photoFor = item => item.img
  ? '<img class="item-image" src="'+escapeHTML(item.img)+'" alt="">'
  : '<div class="piece-art">'+(GARMENT[icons[item.cat]]||GARMENT.top)+'</div>';
function clothCard(item, handler) {
  const node=btn('',handler,'cloth item-card');
  node.innerHTML=photoFor(item)+'<span class="lbl">'+escapeHTML(item.name)+'</span>';
  return node;
}
function renderCloset() {
  const season=$('seasonChips').querySelector('.on')?.textContent;
  const query=wardrobeSearch.value.trim().toLowerCase();
  activate($('cats'),$('cats').children[['',...categories].indexOf(cat)]);
  matchesLabel.replaceChildren();
  matchesLabel.hidden=!similarity.length;
  if(similarity.length) matchesLabel.append('相似类别 · '+similarity.join('、')+' ',
    btn('返回灵感',back),btn('查看全部',()=>{similarity=[];similarNames=[];renderCloset();}));
  const host=$('closet'); host.replaceChildren();
  const found=data.closet.filter(x=>(!cat||x.cat===cat)&&(!similarity.length||similarity.includes(x.cat))
    && (!query||x.name.toLowerCase().includes(query)) && (!colorFilter.value||x.color===colorFilter.value)
    && (!styleFilter.value||x.style===styleFilter.value) && (!season||season==='全部季节'||x.season===season||x.season==='四季'))
    .sort((a,b)=>Number(similarNames.includes(b.name))-Number(similarNames.includes(a.name)));
  host.classList.toggle('no-results',!found.length);
  if(!found.length) {
    if(data.closet.length) empty(host,'没有符合条件的衣物',()=>{clearClosetFilters();renderCloset();},'查看全部衣物');
    else empty(host,'衣橱还是空的',()=>startEntry(),'添加第一件衣物');
  }
  found.forEach(item=>host.append(clothCard(item,()=>clothDetail(item.id))));
}
$('makeOutfit').onclick=()=>startOutfit();
$('addCloth').onclick=()=>startEntry();
function clothDetail(key) {
  panel('衣物详情',host=>{
    const item=data.closet.find(x=>x.id===key);
    const photo=document.createElement('div'); photo.innerHTML=photoFor(item);
    const name=document.createElement('h2'); name.textContent=item.name;
    const meta=document.createElement('p'); meta.textContent=[item.cat,item.color,item.season,item.style,item.demo?'示例衣物':''].filter(Boolean).join(' · ');
    host.append(photo,name,meta,btn('用它搭配',()=>startOutfit(null,item.id),'btn ready'),
      btn('编辑衣物',()=>startEntry(item)),btn('删除衣物',()=>{
        confirmAction('删除这件衣物？','已经保存的搭配仍会保留当时的预览。',()=>{
          if(save({closet:data.closet.filter(x=>x.id!==key)})){back();toast('已删除衣物');}
        });
      }));
  });
}
function confirmAction(title, description, action, label='确认') {
  $('dlgT').textContent=title; $('dlgD').textContent=description;
  $('dlgYes').textContent=label; $('dlgNo').textContent='取消';
  returnFocus=document.activeElement;
  $('mask').classList.add('show'); $('dlgNo').focus();
  $('dlgYes').onclick=()=>{closeDialog();action();};
}
let returnFocus;
function closeDialog() {$('mask').classList.remove('show');returnFocus?.focus();}
$('dlgNo').onclick=closeDialog;
$('mask').onclick=e=>{if(e.target===$('mask')) closeDialog();};
document.addEventListener('keydown',e=>{
  if(!$('mask').classList.contains('show')) return;
  if(e.key==='Escape') closeDialog();
  if(e.key==='Tab') {e.preventDefault(); (document.activeElement===$('dlgNo')?$('dlgYes'):$('dlgNo')).focus();}
});
async function readPhoto(file) {
  const url=URL.createObjectURL(file);
  try {
    const img=new Image(); img.src=url; await img.decode();
    const scale=Math.min(1,650/Math.max(img.width,img.height));
    const canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(img.width*scale)); canvas.height=Math.max(1,Math.round(img.height*scale));
    const ctx=canvas.getContext('2d'); ctx.fillStyle='#f2f9f6'; ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(img,0,0,canvas.width,canvas.height);
    return canvas.toDataURL('image/jpeg',.76);
  } finally {URL.revokeObjectURL(url);}
}
let entry;
function photoInput(host, onImages, multiple, onBusy=()=>{}) {
  let reading=false;
  const status=document.createElement('p');status.className='note';status.setAttribute('role','status');
  function picker(text,camera) {
    const input=box(text,'file'); input.accept='image/*';input.multiple=multiple&&!camera;
    if(camera) input.setAttribute('capture','environment');
    input.className='sr-only';
    const button=btn(text,()=>{if(!reading) input.click();});
    input.onchange=async()=>{
      const files=[...input.files];input.value='';
      if(!files.length||reading) return;
      reading=true;onBusy(true);
      status.textContent='正在读取 '+files.length+' 张照片…';
      const results=await Promise.allSettled(files.map(async file=>({img:await readPhoto(file), name:file.name.replace(/\.[^.]+$/,'')})));
      const photos=results.filter(x=>x.status==='fulfilled').map(x=>x.value);
      status.textContent=photos.length===files.length?'已读取 '+photos.length+' 张照片':(files.length-photos.length)+' 张照片无法读取，请重新选择。';
      if(photos.length) onImages(photos);
      reading=false;onBusy(false);
    };
    return [input,button];
  }
  host.append(...picker('从相册选图',false),...picker('拍照',true),status);
}
function startEntry(item) {
  requireLogin(()=>{
    const current=entry={item,drafts:item?[{...item}]:[],fields:[],busy:false};
    const host=$('entryForm');host.replaceChildren();
    const upload=document.createElement('div');upload.className='upload';
    const forms=document.createElement('div');
    photoInput(upload,photos=>{
      if(entry!==current||cur!=='entry') return;
      if(item) {
        current.drafts[0].img=photos[0].img;
        current.fields[0].image.innerHTML=photoFor(current.drafts[0]);
      } else photos.forEach(photo=>{
        const draft={...photo,name:photo.name.slice(0,30),cat:'',season:'四季'};
        current.drafts.push(draft); addForm(draft);
      });
    },!item,busy=>{if(entry===current){current.busy=busy;$('entrySave').disabled=busy;}});
    function addForm(draft) {
      const form=document.createElement('div');form.className='editor-card';
      const image=document.createElement('div'); image.innerHTML=photoFor(draft);
      const name=box('单品名称');name.value=draft.name;name.maxLength=30;
      const cat=select('请选择分类',categories,draft.cat);
      const color=select('选择颜色',colors,draft.color);
      const season=select('选择季节',seasons,draft.season);
      const style=select('选择风格',styles,draft.style);
      const row={draft,image,name,cat,color,season,style};
      current.fields.push(row);
      form.append(image,field('单品名称',name),field('所属分类',cat),field('颜色',color),field('季节',season),field('风格',style));
      if(!item) form.append(btn('移除这张照片',()=>{current.fields=current.fields.filter(x=>x!==row); form.remove();}));
      forms.append(form);
    }
    current.drafts.forEach(addForm);
    host.append(upload,forms);
    $('entrySave').disabled=false;
    $('entrySave').textContent=item?'保存衣物修改':'保存到我的衣橱';
    $('entrySave').onclick=()=>{
      if(current.busy) return;
      if(!current.fields.length) {toast('先拍照或选择至少一张单品照片');return;}
      const invalid=current.fields.find(row=>!row.name.value.trim()||!row.cat.value);
      if(invalid){toast('请填写单品名称和分类');(invalid.name.value.trim()?invalid.cat:invalid.name).focus();return;}
      const items=current.fields.map(row=>({...row.draft,id:row.draft.id||id(),name:row.name.value.trim(),cat:row.cat.value,color:row.color.value,season:row.season.value,style:row.style.value,demo:row.draft.demo&&!row.draft.img}));
      const closet=item?data.closet.map(x=>x.id===item.id?items[0]:x):[...items,...data.closet];
      if(save({closet})){if(!item) clearClosetFilters();back();toast(item?'已更新衣物':'已添加 '+items.length+' 件衣物');}
    };
    go('entry');
  },'保存衣物前需要先创建体验档案');
}
$('entryCancel').onclick=()=>{entry=null;back();};
let outfit;
function startOutfit(record=null, itemId=null) {
  requireLogin(()=>{
    outfit={id:record?.id,name:record?.name||'',date:record?.date||today(),scene:record?.scene||'日常出行',
      items:record?[...record.items]:data.closet.filter(item=>item.id===itemId)};
    go('outfit');
  },'保存搭配前需要先创建体验档案');
}
$('ofBack').onclick=back;
$('scenePick').onclick=e=>{
  if(e.target.parentElement!==$('scenePick')) return;
  outfit.scene=e.target.textContent; activate($('scenePick'),e.target);
};
function drawOutfit() {
  const slots=$('slotGrid'); slots.replaceChildren();
  const fields=$('outfitFields'); fields.replaceChildren();
  activate($('scenePick'),[...$('scenePick').children].find(x=>x.textContent===outfit.scene));
  const types=[['上衣',['上衣']],['下装',['裤子','半裙']],['连衣裙',['连衣裙']],['外套',['外套']],['鞋子',['鞋子']],['配饰',['配饰']]];
  types.forEach(([label,cats])=>{
    const pool=data.closet.filter(x=>cats.includes(x.cat));
    const selected=outfit.items.filter(x=>cats.includes(x.cat));
    slots.append(btn(label+' · '+(selected.length?selected.length+' 件':'选择'),()=>panel('选择'+label,host=>{
      const choices=new Map(outfit.items.filter(x=>cats.includes(x.cat)).map(x=>[x.id,x]));
      const grid=document.createElement('div'); grid.className='closet';
      const candidates=[...pool,...selected.filter(x=>!pool.some(item=>item.id===x.id))];
      candidates.forEach(item=>{
        const card=clothCard(item,()=>{
          if(choices.has(item.id)) choices.delete(item.id); else choices.set(item.id,item);
          sync();
        });
        function sync(){card.classList.toggle('selected',choices.has(item.id));card.setAttribute('aria-pressed',String(choices.has(item.id)));}
        sync();grid.append(card);
      });
      host.append(grid);
      if(!candidates.length) empty(host,'衣橱里还没有这一类单品',()=>startEntry(),'添加衣物');
      host.append(btn('确认选择',()=>{
        outfit.items=[...outfit.items.filter(x=>!cats.includes(x.cat)),...choices.values()];back();
      },'btn ready'));
    }),'slot'+(selected.length?' filled':'')));
  });
  const preview=document.createElement('div'); preview.className='outfit-preview';
  outfit.items.forEach(item=>preview.append(clothCard(item,()=>{
    outfit.items=outfit.items.filter(x=>x.id!==item.id);drawOutfit();
  })));
  if(!outfit.items.length) empty(preview,'所选单品会在这里预览');
  const name=box('给这套穿搭起个名字');name.value=outfit.name;name.maxLength=40;name.oninput=()=>outfit.name=name.value;
  const date=box('穿搭日期','date');date.value=outfit.date;date.oninput=()=>outfit.date=date.value;
  fields.append(preview,field('搭配名称',name),field('穿搭日期',date));
}
$('outfitSave').classList.add('ready');
$('outfitSave').onclick=()=>{
  if(!outfit.items.length){toast('请先选择至少一件单品');return;}
  if(!outfit.date){toast('请选择穿搭日期');return;}
  const record={...outfit,id:outfit.id||id(),name:outfit.name.trim()||outfit.scene+' Look'};
  const records=outfit.id?data.records.map(x=>x.id===outfit.id?record:x):[record,...data.records];
  if(save({records})){
    if(outfit.id || stack.at(-1)?.key==='records') back(); else go('records',true);
    toast('已保存搭配');
  }
};
function recordCard(record) {
  const row=document.createElement('div');row.className='rec';
  const thumb=document.createElement('div');thumb.className='record-thumb';thumb.innerHTML=photoFor(record.items[0]);
  const meta=btn(record.name,()=>recordDetail(record.id),'title-link');
  const date=document.createElement('div');date.className='note';date.textContent=record.date+' · '+record.scene;
  const info=document.createElement('div');info.className='in';info.append(meta,date);
  row.append(thumb,info);
  return row;
}
function recordDetail(key) {
  panel('搭配详情',host=>{
    const record=data.records.find(x=>x.id===key);
    const grid=document.createElement('div');grid.className='outfit-preview';
    record.items.forEach(item=>{
      const card=document.createElement('div');card.className='item-card';card.innerHTML=photoFor(item);
      const label=document.createElement('span');label.textContent=item.name;card.append(label);grid.append(card);
    });
    host.append(document.createTextNode(record.name+' · '+record.date+' · '+record.scene),grid,btn('编辑搭配',()=>startOutfit(record),'btn ready'),
      btn('删除搭配',()=>confirmAction('删除这套搭配？','此操作无法撤销。',()=>{
        if(save({records:data.records.filter(x=>x.id!==key)})){back();toast('已删除搭配');}
      },'删除')));
  });
}
function renderRecords() {
  const host=$('recList'); host.replaceChildren(...data.records.map(recordCard));
  if(!data.records.length) empty(host,'还没有穿搭记录',()=>startOutfit(),'创建第一套搭配');
}
$('rcBack').onclick=back;
function collection() {
  let type='灵感', folder='全部收藏夹';
  panel('我的收藏',host=>{
    const filters=document.createElement('div');filters.className='form-row';
    const types=select('收藏类型',['灵感','单品','我的搭配','点赞'],type,'');
    const folders=select('收藏夹',['全部收藏夹','默认收藏',...data.folders],folder,'');
    const results=document.createElement('div');
    filters.append(types,folders);
    host.append(filters,btn('新建收藏夹',()=>panel('新建收藏夹',container=>{
      const name=box('例如：通勤');name.maxLength=16;
      container.append(field('收藏夹名称',name),btn('新建',()=>{
        const candidate=name.value.trim();
        if(!candidate||['全部收藏夹','默认收藏',...data.folders].includes(candidate)){toast('请填写未使用的收藏夹名称');return;}
        if(save({folders:[...data.folders,candidate]})){back();toast('已创建收藏夹');}
      },'btn ready'));
    })),results);
    function draw() {
      type=types.value;folder=folders.value;folders.hidden=type!=='灵感';
      results.replaceChildren();
      if(type==='我的搭配') results.append(...data.records.map(recordCard));
      if(type==='点赞') results.append(...allLooks().filter(x=>data.likes.includes(x.id)).map(x=>feedCard(x)));
      if(type==='灵感') results.append(...allLooks().filter(x=>Object.hasOwn(data.saved,x.id)
        && (folder==='全部收藏夹'||data.saved[x.id]===(folder==='默认收藏'?'':folder))).map(x=>feedCard(x)));
      if(type==='单品') allLooks().forEach(f=>f.it.forEach((part,i)=>{
        if(data.pieces.includes(f.id+':'+i)) results.append(btn(part[1],()=>piece(f,i),'collection-row'));
      }));
      if(!results.childElementCount) empty(results,'这里还没有内容',()=>{stack=[];go('home',true);},'去发现穿搭');
    }
    types.onchange=folders.onchange=draw;draw();
  });
}
function renderMe() {
  $('s-me').querySelector('.profile .nm').textContent=data.profile||'游客';
  $('s-me').querySelector('.ava .in').textContent=(data.profile||'K')[0];
  const card=$('s-me').querySelector('.card-info');
  card.textContent='风格偏好 · '+(STYLES.filter(x=>data.styles.includes(x.k)).map(x=>x.cn).join('、')||'尚未设置');
  const host=$('outfits');host.replaceChildren(...data.records.slice(0,4).map(recordCard));
  if(!data.records.length) empty(host,'还没有保存的搭配',()=>startOutfit(),'创建搭配');
}
const entries={records:()=>go('records'),likes:collection,pref:()=>startPreferences(true),wardrobe:quick.wardrobe};
document.querySelectorAll('.entry[data-entry]').forEach(e=>e.onclick=entries[e.dataset.entry]);
$('meSetting').onclick=()=>panel('设置',host=>{
  host.append(btn('修改风格和穿搭偏好',()=>startPreferences(true),'collection-row'),
    btn('清除推荐浏览历史',()=>confirmAction('清除推荐浏览历史？','浏览记录与不感兴趣的筛选将重置。',()=>{
      if(save({views:{},viewsByStyle:{},hidden:[]}))toast('推荐浏览历史已清除');
    }),'collection-row'),
    btn(data.music?'关闭背景音乐':'开启背景音乐',async()=>{
      try {
        if(data.music){if(save({music:false}))stopMusic();}
        else {await startMusic();if(!save({music:true}))stopMusic();}
        refreshScreen(cur);
      } catch {toast('音乐暂时无法播放');}
    },'collection-row'));
});
let audio, musicTimer, noteIndex=0;
const melody=[261.63,329.63,392,440,392,329.63,293.66,349.23,440,392,349.23,293.66];
async function startMusic() {
  audio ||= new AudioContext();
  await audio.resume();
  if(musicTimer) return;
  const play=()=>{
    const osc=audio.createOscillator(), gain=audio.createGain(), t=audio.currentTime;
    osc.frequency.value=melody[noteIndex++%melody.length];
    gain.gain.setValueAtTime(.001,t);
    gain.gain.exponentialRampToValueAtTime(.055,t+.035);
    gain.gain.exponentialRampToValueAtTime(.001,t+.78);
    osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+.8);
  };
  play();musicTimer=setInterval(play,740);
}
function stopMusic(){clearInterval(musicTimer);musicTimer=null;audio?.suspend();}
document.addEventListener('pointerdown',()=>{if(data.music&&!musicTimer)startMusic().catch(()=>{});},{once:true});
function comments(look) {
  panel('穿搭评论',host=>{
    const title=document.createElement('p');title.textContent=look.d;host.append(title);
    const list=data.comments[look.id]||[];
    list.forEach(comment=>{
      const p=document.createElement('p');p.className='collection-row';p.textContent=comment.author+' · '+comment.text;host.append(p);
    });
    if(!list.length) empty(host,'还没有评论');
    const input=box('写下你的搭配想法');input.maxLength=150;
    host.append(input,btn('发布评论',()=>{
      const text=input.value.trim();
      if(!text){toast('请先写下评论');return;}
      requireLogin(()=>{
        if(save({comments:{...data.comments,[look.id]:[...list,{author:data.profile,text}]}})){
          refreshScreen('panel');toast('评论已保存');
        }
      });
    },'btn ready'));
  });
}
let communityTab='plaza';
$('seg').onclick=e=>{
  const tab=e.target.closest('[data-seg]');if(!tab) return;
  communityTab=tab.dataset.seg;activate($('seg'),tab);renderCommunity();
};
function renderCommunity() {
  const host=$('communityBody');host.replaceChildren();
  if(communityTab==='friends'){empty(host,'还没有好友');return;}
  host.append(btn('发布穿搭',()=>requireLogin(publish),'btn ready'));
  [...data.posts.filter(x=>x.visibility==='公开预览'),...communityExamples].forEach(x=>host.append(feedCard(x)));
}
$('addFriend').onclick=()=>panel('我的发布',host=>{
  if(!data.posts.length) empty(host,'还没有发布穿搭',()=>requireLogin(publish),'发布第一篇');
  data.posts.forEach(post=>{
    host.append(feedCard(post));
    const p=document.createElement('p');p.className='note';p.textContent=post.visibility;host.append(p);
  });
});
$('addFriend').setAttribute('aria-label','我的发布');
function publish() {
  let photo='', busy=false, title='', desc='', tag=styles[0], visibility='仅自己';
  panel('发布穿搭',host=>{
    const upload=document.createElement('div');upload.className='upload';
    const preview=document.createElement('div');
    const name=box('穿搭标题');name.value=title;name.maxLength=40;name.oninput=()=>title=name.value;
    const caption=box('分享搭配心得');caption.value=desc;caption.maxLength=150;caption.oninput=()=>desc=caption.value;
    const style=select('风格',styles,tag,'');style.onchange=()=>tag=style.value;
    const scope=select('可见范围',['仅自己','公开预览'],visibility,'');scope.onchange=()=>visibility=scope.value;
    const renderPhoto=()=>preview.innerHTML=photo?photoFor({img:photo}):'';
    const submit=btn('发布',()=>{
      if(!photo||!title.trim()){toast('请选择照片并填写标题');return;}
      const post={id:id(),img:photo,d:title.trim(),desc:desc.trim(),n:data.profile,tag,st:'社区穿搭',visibility,l:0,c:0,it:[]};
      if(save({posts:[post,...data.posts]})){back();openDetail(post);toast('已发布到本机原型');}
    },'btn ready');
    photoInput(upload,photos=>{photo=photos[0].img;renderPhoto();},false,value=>{busy=value;submit.disabled=value;});
    submit.disabled=busy;renderPhoto();
    host.append(upload,preview,field('标题',name),field('描述',caption),field('风格',style),field('可见范围',scope),submit);
    const note=document.createElement('p');note.className='note';note.textContent='公开预览会显示在本机灵感广场。';host.append(note);
  });
}
const actualDrawDetail=drawDetail;
drawDetail=function(){
  actualDrawDetail();
  let desc=$('detailDesc');
  if(!desc){desc=document.createElement('p');desc.id='detailDesc';$('dtChips').after(desc);}
  desc.textContent=detail.desc||'';
};
[
  ['homeBell','消息'],['addCloth','添加衣物'],['meSetting','设置'],['dtShare','分享穿搭'],
  ['dtBack','返回'],['ofBack','返回'],['rcBack','返回'],['bodyBack','返回'],['loginBack','返回'],['entryCancel','取消']
].forEach(([key,label])=>$(key).setAttribute('aria-label',label));
document.querySelectorAll('.tabbar .tb,.icon-btn,.skip-link,#skipBtn,.q,.entry[data-entry],#homeChips span,#seasonChips span,#scenePick span,#seg .s').forEach(node=>{
  if(node.tagName==='BUTTON')return;
  node.tabIndex=0;node.setAttribute('role','button');
  node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();node.click();}});
});
