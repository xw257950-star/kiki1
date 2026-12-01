/* ================= 17. 开屏页启动：显式等 Great Vibes 加载完再开始动画，保证手写体生效 ================= */
document.getElementById('skipBtn').onclick=launch;

function startSplash(){
  // 显式加载并等待 Great Vibes 手写体，确保画布采样到的是手写体而非系统回退字体
  const tryFont=()=>{
    if(document.fonts && document.fonts.load){
      Promise.all([
        document.fonts.load("120px 'Great Vibes'"),
        document.fonts.load("46px 'Great Vibes'")
      ]).then(()=>{
        try{ runSplash(); }catch(e){ document.getElementById('splashCopy').classList.add('show'); }
      }).catch(()=>{
        // 字体加载失败也兜底启动
        try{ runSplash(); }catch(e){ document.getElementById('splashCopy').classList.add('show'); }
      });
    }else{
      // 旧浏览器不支持 FontLoading API，直接启动
      try{ runSplash(); }catch(e){ document.getElementById('splashCopy').classList.add('show'); }
    }
  };
  // 先等 document.fonts.ready，再显式加载目标字号
  if(document.fonts && document.fonts.ready){
    document.fonts.ready.then(tryFont);
  }else{
    setTimeout(tryFont, 300);
  }
}
function openEntryPage() {
  const page = document.body.dataset.entryScreen;
  switch (page) {
    case 'splash':
      go('splash', true);
      requestAnimationFrame(startSplash);
      setTimeout(() => { if (cur === 'splash') launch(); }, 4400);
      break;
    case 'style':
    case 'body':
      startPreferences(false);
      if (page === 'body') go('body');
      break;
    case 'detail': {
      const look = allLooks().find(item => item.id === initialHash) || feeds[0];
      go('home', true);
      openDetail(look);
      break;
    }
    case 'outfit':
    case 'entry':
      go('wardrobe', true);
      if (page === 'outfit') startOutfit();
      else startEntry();
      break;
    case 'panel':
      go('me', true);
      collection();
      break;
    default:
      go(page, true);
  }
}
openEntryPage();
