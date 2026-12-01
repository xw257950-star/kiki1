const pageFiles = {
  "splash": "./index.html",
  "style": "./style.html",
  "body": "./body.html",
  "login": "./login.html",
  "home": "./discover.html",
  "wardrobe": "./wardrobe.html",
  "community": "./community.html",
  "me": "./profile.html",
  "detail": "./detail.html",
  "outfit": "./outfit.html",
  "records": "./records.html",
  "entry": "./entry.html",
  "panel": "./workspace.html"
};

const initialHash = location.hash.slice(1);

// Each HTML file owns one screen. Mount its siblings before binding the
// original UI handlers so unsaved outfits survive in-app navigation.
async function mountScreen(key, file) {
  if (document.getElementById('s-' + key)) return;
  const response = await fetch(file);
  if (!response.ok) throw new Error('无法加载 ' + file);
  const source = new DOMParser().parseFromString(await response.text(), 'text/html');
  const screen = source.getElementById('s-' + key);
  if (!screen) throw new Error('页面缺少内容：' + file);
  screen.classList.remove('on');
  document.querySelector('.viewport').append(document.importNode(screen, true));
}
function loadScript(file) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.onload = resolve;
    script.onerror = () => reject(new Error('无法加载 ' + file));
    script.src = './js/' + file;
    document.body.append(script);
  });
}
async function initialize() {
  await Promise.all(Object.entries(pageFiles).map(([key, file]) => mountScreen(key, file)));
  for (const file of ['core.js', 'app.js', 'start.js']) await loadScript(file);
}
initialize().catch(error => {
  console.error(error);
  document.getElementById('caption').textContent = location.protocol === 'file:'
    ? '本地预览请按照 README 启动静态服务器。'
    : '页面加载失败，请刷新重试。';
});
