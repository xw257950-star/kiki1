# KIKI 完整源码

按文件列出可复制的代码块。照片见压缩包 assets 目录。

## index.html

````html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>KIKI · 欢迎</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link media="print" onload="this.media='all'" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Caveat:wght@500;600;700&family=Quicksand:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="./css/layout.css">
<link rel="stylesheet" href="./css/app.css">
</head>
<body data-entry-screen="splash">
<div class="stage">

  <div class="stage-top">
    <div class="mk">Kiki</div>
    <div>
      <div class="tt">穿搭灵感与衣橱助手</div>
      <div class="sl">Choose your style, be your voice.</div>
    </div>
  </div>

  <div class="phone">
    <div class="bezel">
      <div class="island"></div>

      <!-- 状态栏：仅信号格 + 电量 -->
      <div class="statusbar" id="statusbar">
        <span id="clock">9:41</span>
        <span class="sb-right">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/>
            <rect x="4.6" y="5.6" width="3" height="6.4" rx="1" fill="currentColor"/>
            <rect x="9.2" y="3.2" width="3" height="8.8" rx="1" fill="currentColor"/>
            <rect x="13.8" y="0.8" width="3" height="11.2" rx="1" fill="currentColor"/>
          </svg>
          <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
            <rect x="0.8" y="0.9" width="21" height="11.2" rx="3.4" stroke="currentColor" stroke-width="1.1" opacity=".5"/>
            <rect x="2.6" y="2.7" width="15.4" height="7.6" rx="2.2" fill="currentColor"/>
            <path d="M24 4.4v4.2c1.1-.4 1.6-1.1 1.6-2.1s-.5-1.7-1.6-2.1Z" fill="currentColor" opacity=".5"/>
          </svg>
        </span>
      </div>

      <div class="viewport">

        <!-- ============ 1. 开屏页 ============ -->
        <section id="s-splash" class="screen on">
          <div class="grain"></div>
          <canvas id="splashCanvas"></canvas>
          <div class="splash-skip" id="skipBtn">跳过</div>
          <div class="splash-copy" id="splashCopy">
            <p class="welcome-line"><span class="l1">Welcome to</span><span class="l2">Kiki</span><span class="l3">World</span></p>
            <div class="cn">选 择 你 的 风 格 · 发 出 你 的 声 音</div>
          </div>
        </section>
      </div><!-- /viewport -->

      <!-- 底部 TabBar -->
      <nav class="tabbar show" id="tabbar">
        <div class="tb on" data-tab="home"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5Z"/></svg><span>发现</span></div>
        <div class="tb" data-tab="wardrobe"><svg viewBox="0 0 24 24"><path d="M12 6.5a2 2 0 1 1 1.7-1.1"/><path d="M12 6.5 3.5 13.2c-.5.4-.2 1.3.5 1.3h16c.7 0 1-.9.5-1.3L12 6.5Z"/></svg><span>衣橱</span></div>
        <div class="tb" data-tab="community"><svg viewBox="0 0 24 24"><path d="M8 16.5H5.5a1.5 1.5 0 0 1-1.5-1.5V6.5A1.5 1.5 0 0 1 5.5 5h9A1.5 1.5 0 0 1 16 6.5v2"/><path d="M12 11h6.5A1.5 1.5 0 0 1 20 12.5v6A1.5 1.5 0 0 1 18.5 20H18l-1.6 1.6V20H12a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 12 11Z"/></svg><span>社区</span></div>
        <div class="tb" data-tab="me"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.6 19.5c.7-3.6 3.7-5.6 7.4-5.6s6.7 2 7.4 5.6"/></svg><span>我的</span></div>
      </nav>

      <!-- 浮层 -->
      <div class="mask" id="mask">
        <div class="dialog" id="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgT">
          <div class="ip" id="dlgIp"></div>
          <div class="t" id="dlgT">匹配通讯录好友</div>
          <div class="d" id="dlgD">允许 KIKI 匹配通讯录里的朋友<br>不允许也完全不影响使用，随时可在设置里更改</div>
          <div class="btns">
            <button class="no" id="dlgNo">不 允 许</button>
            <button class="yes" id="dlgYes">允 许</button>
          </div>
        </div>
      </div>

    </div><!-- /bezel -->
  </div><!-- /phone -->

  <div class="caption" id="caption">01 · 开屏页</div>
</div>

<div class="toast" id="toast" role="status"></div>

<script src="./js/bootstrap.js" defer></script>
</body>
</html>
````

## body.html

````html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>KIKI · 身材偏好</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link media="print" onload="this.media='all'" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Caveat:wght@500;600;700&family=Quicksand:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="./css/layout.css">
<link rel="stylesheet" href="./css/app.css">
</head>
<body data-entry-screen="body">
<div class="stage">

  <div class="stage-top">
    <div class="mk">Kiki</div>
    <div>
      <div class="tt">穿搭灵感与衣橱助手</div>
      <div class="sl">Choose your style, be your voice.</div>
    </div>
  </div>

  <div class="phone">
    <div class="bezel">
      <div class="island"></div>

      <!-- 状态栏：仅信号格 + 电量 -->
      <div class="statusbar" id="statusbar">
        <span id="clock">9:41</span>
        <span class="sb-right">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/>
            <rect x="4.6" y="5.6" width="3" height="6.4" rx="1" fill="currentColor"/>
            <rect x="9.2" y="3.2" width="3" height="8.8" rx="1" fill="currentColor"/>
            <rect x="13.8" y="0.8" width="3" height="11.2" rx="1" fill="currentColor"/>
          </svg>
          <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
            <rect x="0.8" y="0.9" width="21" height="11.2" rx="3.4" stroke="currentColor" stroke-width="1.1" opacity=".5"/>
            <rect x="2.6" y="2.7" width="15.4" height="7.6" rx="2.2" fill="currentColor"/>
            <path d="M24 4.4v4.2c1.1-.4 1.6-1.1 1.6-2.1s-.5-1.7-1.6-2.1Z" fill="currentColor" opacity=".5"/>
          </svg>
        </span>
      </div>

      <div class="viewport">

        <!-- ============ 1. 开屏页 ============ -->
        <section id="s-body" class="screen on">
          <div class="pg">
            <div class="topbar">
              <div class="logo">Kiki</div>
              <div class="icon-btn" id="bodyBack"><svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg></div>
            </div>
            <div class="h-title">What's your body type?</div>
            <div class="h-sub">这只是穿搭偏好，不是标签 · 可多选，也可以跳过</div>
            <div class="body-grid" id="bodyGrid" style="margin-top:20px;"></div>
            <div class="helper">没有正确答案，只是为了更懂你的衣橱</div>
          </div>
          <div style="padding:0 22px 26px;">
            <button class="btn" id="bodyNext">完成，去逛逛发现页</button>
            <div class="skip-link" id="bodySkip">跳过，之后在「我的」里补充 ›</div>
          </div>
        </section>
      </div><!-- /viewport -->

      <!-- 底部 TabBar -->
      <nav class="tabbar show" id="tabbar">
        <div class="tb on" data-tab="home"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5Z"/></svg><span>发现</span></div>
        <div class="tb" data-tab="wardrobe"><svg viewBox="0 0 24 24"><path d="M12 6.5a2 2 0 1 1 1.7-1.1"/><path d="M12 6.5 3.5 13.2c-.5.4-.2 1.3.5 1.3h16c.7 0 1-.9.5-1.3L12 6.5Z"/></svg><span>衣橱</span></div>
        <div class="tb" data-tab="community"><svg viewBox="0 0 24 24"><path d="M8 16.5H5.5a1.5 1.5 0 0 1-1.5-1.5V6.5A1.5 1.5 0 0 1 5.5 5h9A1.5 1.5 0 0 1 16 6.5v2"/><path d="M12 11h6.5A1.5 1.5 0 0 1 20 12.5v6A1.5 1.5 0 0 1 18.5 20H18l-1.6 1.6V20H12a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 12 11Z"/></svg><span>社区</span></div>
        <div class="tb" data-tab="me"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.6 19.5c.7-3.6 3.7-5.6 7.4-5.6s6.7 2 7.4 5.6"/></svg><span>我的</span></div>
      </nav>

      <!-- 浮层 -->
      <div class="mask" id="mask">
        <div class="dialog" id="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgT">
          <div class="ip" id="dlgIp"></div>
          <div class="t" id="dlgT">匹配通讯录好友</div>
          <div class="d" id="dlgD">允许 KIKI 匹配通讯录里的朋友<br>不允许也完全不影响使用，随时可在设置里更改</div>
          <div class="btns">
            <button class="no" id="dlgNo">不 允 许</button>
            <button class="yes" id="dlgYes">允 许</button>
          </div>
        </div>
      </div>

    </div><!-- /bezel -->
  </div><!-- /phone -->

  <div class="caption" id="caption">01 · 开屏页</div>
</div>

<div class="toast" id="toast" role="status"></div>

<script src="./js/bootstrap.js" defer></script>
</body>
</html>
````

## community.html

````html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>KIKI · 社区</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link media="print" onload="this.media='all'" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Caveat:wght@500;600;700&family=Quicksand:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="./css/layout.css">
<link rel="stylesheet" href="./css/app.css">
</head>
<body data-entry-screen="community">
<div class="stage">

  <div class="stage-top">
    <div class="mk">Kiki</div>
    <div>
      <div class="tt">穿搭灵感与衣橱助手</div>
      <div class="sl">Choose your style, be your voice.</div>
    </div>
  </div>

  <div class="phone">
    <div class="bezel">
      <div class="island"></div>

      <!-- 状态栏：仅信号格 + 电量 -->
      <div class="statusbar" id="statusbar">
        <span id="clock">9:41</span>
        <span class="sb-right">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/>
            <rect x="4.6" y="5.6" width="3" height="6.4" rx="1" fill="currentColor"/>
            <rect x="9.2" y="3.2" width="3" height="8.8" rx="1" fill="currentColor"/>
            <rect x="13.8" y="0.8" width="3" height="11.2" rx="1" fill="currentColor"/>
          </svg>
          <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
            <rect x="0.8" y="0.9" width="21" height="11.2" rx="3.4" stroke="currentColor" stroke-width="1.1" opacity=".5"/>
            <rect x="2.6" y="2.7" width="15.4" height="7.6" rx="2.2" fill="currentColor"/>
            <path d="M24 4.4v4.2c1.1-.4 1.6-1.1 1.6-2.1s-.5-1.7-1.6-2.1Z" fill="currentColor" opacity=".5"/>
          </svg>
        </span>
      </div>

      <div class="viewport">

        <!-- ============ 1. 开屏页 ============ -->
        <section id="s-community" class="screen on">
          <div class="pg pb-tab">
            <div class="topbar">
              <div class="logo">Kiki</div>
              <div class="icon-btn" id="addFriend"><svg viewBox="0 0 24 24"><circle cx="10" cy="8" r="3.4"/><path d="M3.6 19.5c.6-3.2 3.2-5 6.4-5s5.8 1.8 6.4 5"/><line x1="18" y1="8" x2="18" y2="14"/><line x1="15" y1="11" x2="21" y2="11"/></svg></div>
            </div>
            <div class="h-title cn-title">社区</div>
            <div class="h-sub">低压力弱社交 · 陌生人只看不打扰</div>
            <div class="seg" id="seg" style="margin-top:14px;">
              <div class="s on" data-seg="plaza">灵感广场</div>
              <div class="s" data-seg="friends">我的好友</div>
            </div>
            <div id="communityBody"></div>
          </div>
        </section>
      </div><!-- /viewport -->

      <!-- 底部 TabBar -->
      <nav class="tabbar show" id="tabbar">
        <div class="tb on" data-tab="home"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5Z"/></svg><span>发现</span></div>
        <div class="tb" data-tab="wardrobe"><svg viewBox="0 0 24 24"><path d="M12 6.5a2 2 0 1 1 1.7-1.1"/><path d="M12 6.5 3.5 13.2c-.5.4-.2 1.3.5 1.3h16c.7 0 1-.9.5-1.3L12 6.5Z"/></svg><span>衣橱</span></div>
        <div class="tb" data-tab="community"><svg viewBox="0 0 24 24"><path d="M8 16.5H5.5a1.5 1.5 0 0 1-1.5-1.5V6.5A1.5 1.5 0 0 1 5.5 5h9A1.5 1.5 0 0 1 16 6.5v2"/><path d="M12 11h6.5A1.5 1.5 0 0 1 20 12.5v6A1.5 1.5 0 0 1 18.5 20H18l-1.6 1.6V20H12a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 12 11Z"/></svg><span>社区</span></div>
        <div class="tb" data-tab="me"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.6 19.5c.7-3.6 3.7-5.6 7.4-5.6s6.7 2 7.4 5.6"/></svg><span>我的</span></div>
      </nav>

      <!-- 浮层 -->
      <div class="mask" id="mask">
        <div class="dialog" id="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgT">
          <div class="ip" id="dlgIp"></div>
          <div class="t" id="dlgT">匹配通讯录好友</div>
          <div class="d" id="dlgD">允许 KIKI 匹配通讯录里的朋友<br>不允许也完全不影响使用，随时可在设置里更改</div>
          <div class="btns">
            <button class="no" id="dlgNo">不 允 许</button>
            <button class="yes" id="dlgYes">允 许</button>
          </div>
        </div>
      </div>

    </div><!-- /bezel -->
  </div><!-- /phone -->

  <div class="caption" id="caption">01 · 开屏页</div>
</div>

<div class="toast" id="toast" role="status"></div>

<script src="./js/bootstrap.js" defer></script>
</body>
</html>
````

## detail.html

````html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>KIKI · 穿搭详情</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link media="print" onload="this.media='all'" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Caveat:wght@500;600;700&family=Quicksand:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="./css/layout.css">
<link rel="stylesheet" href="./css/app.css">
</head>
<body data-entry-screen="detail">
<div class="stage">

  <div class="stage-top">
    <div class="mk">Kiki</div>
    <div>
      <div class="tt">穿搭灵感与衣橱助手</div>
      <div class="sl">Choose your style, be your voice.</div>
    </div>
  </div>

  <div class="phone">
    <div class="bezel">
      <div class="island"></div>

      <!-- 状态栏：仅信号格 + 电量 -->
      <div class="statusbar" id="statusbar">
        <span id="clock">9:41</span>
        <span class="sb-right">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/>
            <rect x="4.6" y="5.6" width="3" height="6.4" rx="1" fill="currentColor"/>
            <rect x="9.2" y="3.2" width="3" height="8.8" rx="1" fill="currentColor"/>
            <rect x="13.8" y="0.8" width="3" height="11.2" rx="1" fill="currentColor"/>
          </svg>
          <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
            <rect x="0.8" y="0.9" width="21" height="11.2" rx="3.4" stroke="currentColor" stroke-width="1.1" opacity=".5"/>
            <rect x="2.6" y="2.7" width="15.4" height="7.6" rx="2.2" fill="currentColor"/>
            <path d="M24 4.4v4.2c1.1-.4 1.6-1.1 1.6-2.1s-.5-1.7-1.6-2.1Z" fill="currentColor" opacity=".5"/>
          </svg>
        </span>
      </div>

      <div class="viewport">

        <!-- ============ 1. 开屏页 ============ -->
        <section id="s-detail" class="screen on">
          <div class="pg">
            <div class="topbar">
              <div class="icon-btn" id="dtBack"><svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg></div>
              <div class="hand" style="font-size:23px;color:var(--ink);">outfit detail</div>
              <div class="icon-btn" id="dtShare"><svg viewBox="0 0 24 24"><path d="M12 3v12"/><path d="m7.5 7.5 4.5-4.5 4.5 4.5"/><path d="M5 12v6.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V12"/></svg></div>
            </div>
            <div class="dt-hero" id="dtHero"><div class="veil2"></div><span class="tag" id="dtTag">新中式</span></div>
            <div class="dt-meta">
              <div class="h-title" id="dtTitle">奶油色针织的秋天</div>
              <div class="chips" id="dtChips"><span>风格</span><span>场景</span></div>
            </div>
            <div class="sec-h"><div class="l">单品拆解</div><div class="r">喜欢的单品去衣橱找相似</div></div>
            <div class="dt-items" id="dtItems"></div>
            <div style="margin-top:18px;">
              <button class="btn ready" id="dtSave">收藏整套灵感</button>
              <button class="btn" id="dtSimilar" style="margin-top:10px;background:var(--mint-1);color:var(--mint-ink);">在我的衣橱找相似单品</button>
            </div>
            <div class="sec-h"><div class="l">相似穿搭</div><div class="r">继续逛逛</div></div>
            <div class="dt-sims" id="dtSims"></div>
          </div>
        </section>
      </div><!-- /viewport -->

      <!-- 底部 TabBar -->
      <nav class="tabbar show" id="tabbar">
        <div class="tb on" data-tab="home"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5Z"/></svg><span>发现</span></div>
        <div class="tb" data-tab="wardrobe"><svg viewBox="0 0 24 24"><path d="M12 6.5a2 2 0 1 1 1.7-1.1"/><path d="M12 6.5 3.5 13.2c-.5.4-.2 1.3.5 1.3h16c.7 0 1-.9.5-1.3L12 6.5Z"/></svg><span>衣橱</span></div>
        <div class="tb" data-tab="community"><svg viewBox="0 0 24 24"><path d="M8 16.5H5.5a1.5 1.5 0 0 1-1.5-1.5V6.5A1.5 1.5 0 0 1 5.5 5h9A1.5 1.5 0 0 1 16 6.5v2"/><path d="M12 11h6.5A1.5 1.5 0 0 1 20 12.5v6A1.5 1.5 0 0 1 18.5 20H18l-1.6 1.6V20H12a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 12 11Z"/></svg><span>社区</span></div>
        <div class="tb" data-tab="me"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.6 19.5c.7-3.6 3.7-5.6 7.4-5.6s6.7 2 7.4 5.6"/></svg><span>我的</span></div>
      </nav>

      <!-- 浮层 -->
      <div class="mask" id="mask">
        <div class="dialog" id="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgT">
          <div class="ip" id="dlgIp"></div>
          <div class="t" id="dlgT">匹配通讯录好友</div>
          <div class="d" id="dlgD">允许 KIKI 匹配通讯录里的朋友<br>不允许也完全不影响使用，随时可在设置里更改</div>
          <div class="btns">
            <button class="no" id="dlgNo">不 允 许</button>
            <button class="yes" id="dlgYes">允 许</button>
          </div>
        </div>
      </div>

    </div><!-- /bezel -->
  </div><!-- /phone -->

  <div class="caption" id="caption">01 · 开屏页</div>
</div>

<div class="toast" id="toast" role="status"></div>

<script src="./js/bootstrap.js" defer></script>
</body>
</html>
````

## discover.html

````html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>KIKI · 发现</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link media="print" onload="this.media='all'" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Caveat:wght@500;600;700&family=Quicksand:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="./css/layout.css">
<link rel="stylesheet" href="./css/app.css">
</head>
<body data-entry-screen="home">
<div class="stage">

  <div class="stage-top">
    <div class="mk">Kiki</div>
    <div>
      <div class="tt">穿搭灵感与衣橱助手</div>
      <div class="sl">Choose your style, be your voice.</div>
    </div>
  </div>

  <div class="phone">
    <div class="bezel">
      <div class="island"></div>

      <!-- 状态栏：仅信号格 + 电量 -->
      <div class="statusbar" id="statusbar">
        <span id="clock">9:41</span>
        <span class="sb-right">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/>
            <rect x="4.6" y="5.6" width="3" height="6.4" rx="1" fill="currentColor"/>
            <rect x="9.2" y="3.2" width="3" height="8.8" rx="1" fill="currentColor"/>
            <rect x="13.8" y="0.8" width="3" height="11.2" rx="1" fill="currentColor"/>
          </svg>
          <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
            <rect x="0.8" y="0.9" width="21" height="11.2" rx="3.4" stroke="currentColor" stroke-width="1.1" opacity=".5"/>
            <rect x="2.6" y="2.7" width="15.4" height="7.6" rx="2.2" fill="currentColor"/>
            <path d="M24 4.4v4.2c1.1-.4 1.6-1.1 1.6-2.1s-.5-1.7-1.6-2.1Z" fill="currentColor" opacity=".5"/>
          </svg>
        </span>
      </div>

      <div class="viewport">

        <!-- ============ 1. 开屏页 ============ -->
        <section id="s-home" class="screen on">
          <div class="pg pb-tab">
            <div class="topbar">
              <div class="logo">Kiki</div>
              <div class="icon-btn" id="homeBell"><svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg></div>
            </div>
            <div class="search" id="homeSearch"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg><input id="feedQuery" type="search" aria-label="搜索穿搭灵感" placeholder="搜风格、场景或单品"></div>
            <div class="cat-pick" id="homeChips" style="margin-top:12px;">
              <span class="on">为你推荐</span><span>千禧风</span><span>韩式简约</span><span>美式休闲</span><span>港式轻熟</span><span>新中式</span><span>通勤</span><span>约会</span><span>旅行</span>
            </div>

            <div class="sec-h"><div class="l">今日风格</div><div class="r">浏览五种风格</div></div>
            <div class="carousel" id="carousel2" style="height:262px;"></div>
            <div class="quick" id="quickRow">
              <div class="q" data-q="wardrobe"><svg viewBox="0 0 24 24"><path d="M12 6.5a2 2 0 1 1 1.7-1.1"/><path d="M12 6.5 3.5 13.2c-.5.4-.2 1.3.5 1.3h16c.7 0 1-.9.5-1.3L12 6.5Z"/></svg><div class="t">我的衣橱</div></div>
              <div class="q" data-q="outfit"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><div class="t">创建搭配</div></div>
              <div class="q" data-q="records"><svg viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/></svg><div class="t">穿搭记录</div></div>
            </div>

            <div class="sec-h"><div class="l">穿搭灵感</div><div class="r">为你挑选</div></div>
            <div class="feed" id="feed"></div>

            <div class="sec-h"><div class="l">KIKI 灵感好物</div><div class="r">Kiki’s Pick</div></div>
            <div class="goods" id="goods"></div>
            <div class="note">查看原型中的好物选品</div>
          </div>
        </section>
      </div><!-- /viewport -->

      <!-- 底部 TabBar -->
      <nav class="tabbar show" id="tabbar">
        <div class="tb on" data-tab="home"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5Z"/></svg><span>发现</span></div>
        <div class="tb" data-tab="wardrobe"><svg viewBox="0 0 24 24"><path d="M12 6.5a2 2 0 1 1 1.7-1.1"/><path d="M12 6.5 3.5 13.2c-.5.4-.2 1.3.5 1.3h16c.7 0 1-.9.5-1.3L12 6.5Z"/></svg><span>衣橱</span></div>
        <div class="tb" data-tab="community"><svg viewBox="0 0 24 24"><path d="M8 16.5H5.5a1.5 1.5 0 0 1-1.5-1.5V6.5A1.5 1.5 0 0 1 5.5 5h9A1.5 1.5 0 0 1 16 6.5v2"/><path d="M12 11h6.5A1.5 1.5 0 0 1 20 12.5v6A1.5 1.5 0 0 1 18.5 20H18l-1.6 1.6V20H12a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 12 11Z"/></svg><span>社区</span></div>
        <div class="tb" data-tab="me"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.6 19.5c.7-3.6 3.7-5.6 7.4-5.6s6.7 2 7.4 5.6"/></svg><span>我的</span></div>
      </nav>

      <!-- 浮层 -->
      <div class="mask" id="mask">
        <div class="dialog" id="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgT">
          <div class="ip" id="dlgIp"></div>
          <div class="t" id="dlgT">匹配通讯录好友</div>
          <div class="d" id="dlgD">允许 KIKI 匹配通讯录里的朋友<br>不允许也完全不影响使用，随时可在设置里更改</div>
          <div class="btns">
            <button class="no" id="dlgNo">不 允 许</button>
            <button class="yes" id="dlgYes">允 许</button>
          </div>
        </div>
      </div>

    </div><!-- /bezel -->
  </div><!-- /phone -->

  <div class="caption" id="caption">01 · 开屏页</div>
</div>

<div class="toast" id="toast" role="status"></div>

<script src="./js/bootstrap.js" defer></script>
</body>
</html>
````

## entry.html

````html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>KIKI · 录入单品</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link media="print" onload="this.media='all'" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Caveat:wght@500;600;700&family=Quicksand:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="./css/layout.css">
<link rel="stylesheet" href="./css/app.css">
</head>
<body data-entry-screen="entry">
<div class="stage">

  <div class="stage-top">
    <div class="mk">Kiki</div>
    <div>
      <div class="tt">穿搭灵感与衣橱助手</div>
      <div class="sl">Choose your style, be your voice.</div>
    </div>
  </div>

  <div class="phone">
    <div class="bezel">
      <div class="island"></div>

      <!-- 状态栏：仅信号格 + 电量 -->
      <div class="statusbar" id="statusbar">
        <span id="clock">9:41</span>
        <span class="sb-right">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/>
            <rect x="4.6" y="5.6" width="3" height="6.4" rx="1" fill="currentColor"/>
            <rect x="9.2" y="3.2" width="3" height="8.8" rx="1" fill="currentColor"/>
            <rect x="13.8" y="0.8" width="3" height="11.2" rx="1" fill="currentColor"/>
          </svg>
          <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
            <rect x="0.8" y="0.9" width="21" height="11.2" rx="3.4" stroke="currentColor" stroke-width="1.1" opacity=".5"/>
            <rect x="2.6" y="2.7" width="15.4" height="7.6" rx="2.2" fill="currentColor"/>
            <path d="M24 4.4v4.2c1.1-.4 1.6-1.1 1.6-2.1s-.5-1.7-1.6-2.1Z" fill="currentColor" opacity=".5"/>
          </svg>
        </span>
      </div>

      <div class="viewport">

        <!-- ============ 1. 开屏页 ============ -->
        <section id="s-entry" class="screen on">
          <div class="entry-body pg">
            <div class="topbar" style="margin-bottom:10px;">
              <div class="hand" style="font-size:24px;color:var(--ink);">录入单品</div>
              <div class="icon-btn" id="entryCancel" style="width:auto;padding:0 15px;border-radius:999px;font-size:12px;font-weight:700;color:var(--ink-2);">取消</div>
            </div>
            <div id="entryForm"></div>
            <button class="btn ready" id="entrySave">保 存 到 我 的 衣 橱</button>
          </div>
        </section>
      </div><!-- /viewport -->

      <!-- 底部 TabBar -->
      <nav class="tabbar show" id="tabbar">
        <div class="tb on" data-tab="home"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5Z"/></svg><span>发现</span></div>
        <div class="tb" data-tab="wardrobe"><svg viewBox="0 0 24 24"><path d="M12 6.5a2 2 0 1 1 1.7-1.1"/><path d="M12 6.5 3.5 13.2c-.5.4-.2 1.3.5 1.3h16c.7 0 1-.9.5-1.3L12 6.5Z"/></svg><span>衣橱</span></div>
        <div class="tb" data-tab="community"><svg viewBox="0 0 24 24"><path d="M8 16.5H5.5a1.5 1.5 0 0 1-1.5-1.5V6.5A1.5 1.5 0 0 1 5.5 5h9A1.5 1.5 0 0 1 16 6.5v2"/><path d="M12 11h6.5A1.5 1.5 0 0 1 20 12.5v6A1.5 1.5 0 0 1 18.5 20H18l-1.6 1.6V20H12a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 12 11Z"/></svg><span>社区</span></div>
        <div class="tb" data-tab="me"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.6 19.5c.7-3.6 3.7-5.6 7.4-5.6s6.7 2 7.4 5.6"/></svg><span>我的</span></div>
      </nav>

      <!-- 浮层 -->
      <div class="mask" id="mask">
        <div class="dialog" id="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgT">
          <div class="ip" id="dlgIp"></div>
          <div class="t" id="dlgT">匹配通讯录好友</div>
          <div class="d" id="dlgD">允许 KIKI 匹配通讯录里的朋友<br>不允许也完全不影响使用，随时可在设置里更改</div>
          <div class="btns">
            <button class="no" id="dlgNo">不 允 许</button>
            <button class="yes" id="dlgYes">允 许</button>
          </div>
        </div>
      </div>

    </div><!-- /bezel -->
  </div><!-- /phone -->

  <div class="caption" id="caption">01 · 开屏页</div>
</div>

<div class="toast" id="toast" role="status"></div>

<script src="./js/bootstrap.js" defer></script>
</body>
</html>
````

## login.html

````html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>KIKI · 本机档案</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link media="print" onload="this.media='all'" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Caveat:wght@500;600;700&family=Quicksand:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="./css/layout.css">
<link rel="stylesheet" href="./css/app.css">
</head>
<body data-entry-screen="login">
<div class="stage">

  <div class="stage-top">
    <div class="mk">Kiki</div>
    <div>
      <div class="tt">穿搭灵感与衣橱助手</div>
      <div class="sl">Choose your style, be your voice.</div>
    </div>
  </div>

  <div class="phone">
    <div class="bezel">
      <div class="island"></div>

      <!-- 状态栏：仅信号格 + 电量 -->
      <div class="statusbar" id="statusbar">
        <span id="clock">9:41</span>
        <span class="sb-right">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/>
            <rect x="4.6" y="5.6" width="3" height="6.4" rx="1" fill="currentColor"/>
            <rect x="9.2" y="3.2" width="3" height="8.8" rx="1" fill="currentColor"/>
            <rect x="13.8" y="0.8" width="3" height="11.2" rx="1" fill="currentColor"/>
          </svg>
          <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
            <rect x="0.8" y="0.9" width="21" height="11.2" rx="3.4" stroke="currentColor" stroke-width="1.1" opacity=".5"/>
            <rect x="2.6" y="2.7" width="15.4" height="7.6" rx="2.2" fill="currentColor"/>
            <path d="M24 4.4v4.2c1.1-.4 1.6-1.1 1.6-2.1s-.5-1.7-1.6-2.1Z" fill="currentColor" opacity=".5"/>
          </svg>
        </span>
      </div>

      <div class="viewport">

        <!-- ============ 1. 开屏页 ============ -->
        <section id="s-login" class="screen on">
          <div class="login-wrap">
            <div class="topbar" style="width:100%;margin-bottom:0;">
              <div class="icon-btn" id="loginBack"><svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg></div>
              <div class="logo" style="margin-left:8px;">Kiki</div>
            </div>
            <div class="login-mid">
              <div class="login-title">Choose your<br>login method</div>
              <div class="login-sub">保存灵感 · 上传衣物 · 发布穿搭时需要</div>
              <div class="login-list">
                <div class="login-item we" data-login="wechat">
                  <span class="ic"><svg viewBox="0 0 24 24"><path d="M9 4C5.1 4 2 6.6 2 9.8c0 1.9 1.1 3.6 2.8 4.7l-.7 2.1 2.4-1.2c.8.2 1.6.3 2.5.3"/><path d="M15 8c-3.3 0-6 2.2-6 4.9 0 1.6.9 3 2.4 4l-.6 1.8 2-1c.7.2 1.4.3 2.2.3 3.3 0 6-2.2 6-4.9S18.3 8 15 8Z"/></svg></span>
                  <span>微信登录</span><span class="go">›</span>
                </div>
                <div class="login-item" data-login="qq">
                  <span class="ic"><svg viewBox="0 0 24 24"><path d="M12 3c3 0 5 2.4 5 5.4 0 .9.2 1.5.6 2.2.5.9 1.2 1.6 1.2 2.6 0 .8-.6 1.3-1.3 1.3"/><path d="M12 3C9 3 7 5.4 7 8.4c0 .9-.2 1.5-.6 2.2-.5.9-1.2 1.6-1.2 2.6 0 .8.6 1.3 1.3 1.3"/><path d="M8.5 16.5c-.6 1.6-.9 2.7-.9 3.2 0 .8 2 1.3 4.4 1.3s4.4-.5 4.4-1.3c0-.5-.3-1.6-.9-3.2"/></svg></span>
                  <span>QQ 登录</span><span class="go">›</span>
                </div>
                <div class="login-item" data-login="phone">
                  <span class="ic"><svg viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="3"/><line x1="10.5" y1="18.4" x2="13.5" y2="18.4"/></svg></span>
                  <span>手机号登录</span><span class="go">›</span>
                </div>
              </div>
              <div class="agree">登录即代表同意 <b>《用户协议》</b> 与 <b>《隐私政策》</b><br>我们会温柔保护你的每一份穿搭灵感</div>
            </div>
          </div>
        </section>
      </div><!-- /viewport -->

      <!-- 底部 TabBar -->
      <nav class="tabbar show" id="tabbar">
        <div class="tb on" data-tab="home"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5Z"/></svg><span>发现</span></div>
        <div class="tb" data-tab="wardrobe"><svg viewBox="0 0 24 24"><path d="M12 6.5a2 2 0 1 1 1.7-1.1"/><path d="M12 6.5 3.5 13.2c-.5.4-.2 1.3.5 1.3h16c.7 0 1-.9.5-1.3L12 6.5Z"/></svg><span>衣橱</span></div>
        <div class="tb" data-tab="community"><svg viewBox="0 0 24 24"><path d="M8 16.5H5.5a1.5 1.5 0 0 1-1.5-1.5V6.5A1.5 1.5 0 0 1 5.5 5h9A1.5 1.5 0 0 1 16 6.5v2"/><path d="M12 11h6.5A1.5 1.5 0 0 1 20 12.5v6A1.5 1.5 0 0 1 18.5 20H18l-1.6 1.6V20H12a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 12 11Z"/></svg><span>社区</span></div>
        <div class="tb" data-tab="me"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.6 19.5c.7-3.6 3.7-5.6 7.4-5.6s6.7 2 7.4 5.6"/></svg><span>我的</span></div>
      </nav>

      <!-- 浮层 -->
      <div class="mask" id="mask">
        <div class="dialog" id="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgT">
          <div class="ip" id="dlgIp"></div>
          <div class="t" id="dlgT">匹配通讯录好友</div>
          <div class="d" id="dlgD">允许 KIKI 匹配通讯录里的朋友<br>不允许也完全不影响使用，随时可在设置里更改</div>
          <div class="btns">
            <button class="no" id="dlgNo">不 允 许</button>
            <button class="yes" id="dlgYes">允 许</button>
          </div>
        </div>
      </div>

    </div><!-- /bezel -->
  </div><!-- /phone -->

  <div class="caption" id="caption">01 · 开屏页</div>
</div>

<div class="toast" id="toast" role="status"></div>

<script src="./js/bootstrap.js" defer></script>
</body>
</html>
````

## outfit.html

````html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>KIKI · 创建搭配</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link media="print" onload="this.media='all'" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Caveat:wght@500;600;700&family=Quicksand:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="./css/layout.css">
<link rel="stylesheet" href="./css/app.css">
</head>
<body data-entry-screen="outfit">
<div class="stage">

  <div class="stage-top">
    <div class="mk">Kiki</div>
    <div>
      <div class="tt">穿搭灵感与衣橱助手</div>
      <div class="sl">Choose your style, be your voice.</div>
    </div>
  </div>

  <div class="phone">
    <div class="bezel">
      <div class="island"></div>

      <!-- 状态栏：仅信号格 + 电量 -->
      <div class="statusbar" id="statusbar">
        <span id="clock">9:41</span>
        <span class="sb-right">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/>
            <rect x="4.6" y="5.6" width="3" height="6.4" rx="1" fill="currentColor"/>
            <rect x="9.2" y="3.2" width="3" height="8.8" rx="1" fill="currentColor"/>
            <rect x="13.8" y="0.8" width="3" height="11.2" rx="1" fill="currentColor"/>
          </svg>
          <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
            <rect x="0.8" y="0.9" width="21" height="11.2" rx="3.4" stroke="currentColor" stroke-width="1.1" opacity=".5"/>
            <rect x="2.6" y="2.7" width="15.4" height="7.6" rx="2.2" fill="currentColor"/>
            <path d="M24 4.4v4.2c1.1-.4 1.6-1.1 1.6-2.1s-.5-1.7-1.6-2.1Z" fill="currentColor" opacity=".5"/>
          </svg>
        </span>
      </div>

      <div class="viewport">

        <!-- ============ 1. 开屏页 ============ -->
        <section id="s-outfit" class="screen on">
          <div class="pg">
            <div class="topbar">
              <div class="icon-btn" id="ofBack"><svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg></div>
              <div class="hand" style="font-size:23px;color:var(--ink);">create an outfit</div>
              <div style="width:38px;flex:0 0 auto;"></div>
            </div>
            <div class="h-title" style="font-size:32px;">今天的搭配</div>
            <div class="h-sub">从你自己的衣橱里挑 · 把灵感变成你的穿搭</div>
            <div class="sec-h" style="margin-top:18px;"><div class="l">今天想穿去哪？</div></div>
            <div class="cat-pick" id="scenePick">
              <span class="on">日常出行</span><span>上课</span><span>通勤</span><span>约会</span><span>聚会</span><span>面试</span><span>旅行</span>
            </div>
            <div class="sec-h"><div class="l">挑选单品</div><div class="r">按分类选择单品</div></div>
            <div class="slot-grid" id="slotGrid"></div><div id="outfitFields"></div>
            <div class="note" style="margin-top:16px;">保存前可以查看所选单品与穿搭日期</div>
          </div>
          <div style="padding:0 22px 26px;">
            <button class="btn" id="outfitSave">保存这套搭配</button>
          </div>
        </section>
      </div><!-- /viewport -->

      <!-- 底部 TabBar -->
      <nav class="tabbar show" id="tabbar">
        <div class="tb on" data-tab="home"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5Z"/></svg><span>发现</span></div>
        <div class="tb" data-tab="wardrobe"><svg viewBox="0 0 24 24"><path d="M12 6.5a2 2 0 1 1 1.7-1.1"/><path d="M12 6.5 3.5 13.2c-.5.4-.2 1.3.5 1.3h16c.7 0 1-.9.5-1.3L12 6.5Z"/></svg><span>衣橱</span></div>
        <div class="tb" data-tab="community"><svg viewBox="0 0 24 24"><path d="M8 16.5H5.5a1.5 1.5 0 0 1-1.5-1.5V6.5A1.5 1.5 0 0 1 5.5 5h9A1.5 1.5 0 0 1 16 6.5v2"/><path d="M12 11h6.5A1.5 1.5 0 0 1 20 12.5v6A1.5 1.5 0 0 1 18.5 20H18l-1.6 1.6V20H12a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 12 11Z"/></svg><span>社区</span></div>
        <div class="tb" data-tab="me"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.6 19.5c.7-3.6 3.7-5.6 7.4-5.6s6.7 2 7.4 5.6"/></svg><span>我的</span></div>
      </nav>

      <!-- 浮层 -->
      <div class="mask" id="mask">
        <div class="dialog" id="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgT">
          <div class="ip" id="dlgIp"></div>
          <div class="t" id="dlgT">匹配通讯录好友</div>
          <div class="d" id="dlgD">允许 KIKI 匹配通讯录里的朋友<br>不允许也完全不影响使用，随时可在设置里更改</div>
          <div class="btns">
            <button class="no" id="dlgNo">不 允 许</button>
            <button class="yes" id="dlgYes">允 许</button>
          </div>
        </div>
      </div>

    </div><!-- /bezel -->
  </div><!-- /phone -->

  <div class="caption" id="caption">01 · 开屏页</div>
</div>

<div class="toast" id="toast" role="status"></div>

<script src="./js/bootstrap.js" defer></script>
</body>
</html>
````

## profile.html

````html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>KIKI · 我的</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link media="print" onload="this.media='all'" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Caveat:wght@500;600;700&family=Quicksand:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="./css/layout.css">
<link rel="stylesheet" href="./css/app.css">
</head>
<body data-entry-screen="me">
<div class="stage">

  <div class="stage-top">
    <div class="mk">Kiki</div>
    <div>
      <div class="tt">穿搭灵感与衣橱助手</div>
      <div class="sl">Choose your style, be your voice.</div>
    </div>
  </div>

  <div class="phone">
    <div class="bezel">
      <div class="island"></div>

      <!-- 状态栏：仅信号格 + 电量 -->
      <div class="statusbar" id="statusbar">
        <span id="clock">9:41</span>
        <span class="sb-right">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/>
            <rect x="4.6" y="5.6" width="3" height="6.4" rx="1" fill="currentColor"/>
            <rect x="9.2" y="3.2" width="3" height="8.8" rx="1" fill="currentColor"/>
            <rect x="13.8" y="0.8" width="3" height="11.2" rx="1" fill="currentColor"/>
          </svg>
          <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
            <rect x="0.8" y="0.9" width="21" height="11.2" rx="3.4" stroke="currentColor" stroke-width="1.1" opacity=".5"/>
            <rect x="2.6" y="2.7" width="15.4" height="7.6" rx="2.2" fill="currentColor"/>
            <path d="M24 4.4v4.2c1.1-.4 1.6-1.1 1.6-2.1s-.5-1.7-1.6-2.1Z" fill="currentColor" opacity=".5"/>
          </svg>
        </span>
      </div>

      <div class="viewport">

        <!-- ============ 1. 开屏页 ============ -->
        <section id="s-me" class="screen on">
          <div class="pg pb-tab">
            <div class="topbar">
              <div class="logo">Kiki</div>
              <div class="icon-btn" id="meSetting"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1Z"/></svg></div>
            </div>
            <div class="profile">
              <div class="ava"><div class="in">K</div></div>
              <div>
                <div class="nm">Kiki_girl</div>
                <div class="sg">Choose your style, be your voice.</div>
              </div>
            </div>

            <div class="card-info">
              <div class="r"><span class="k">MBTI</span><span class="v">INFP · 慢热的浪漫派</span></div>
              <div class="r"><span class="k">身高</span><span class="v">163 cm</span></div>
              <div class="r"><span class="k">国家 / 地区</span><span class="v">中国 · 杭州</span></div>
              <div class="r"><span class="k">穿搭风格</span>
                <span class="v"><span class="chips"><span>韩式简约</span><span>新中式</span><span>港式轻熟</span></span></span></div>
            </div>

            <div class="sec-h"><div class="l">My Outfits</div><div class="r">已保存的搭配</div></div>
            <div class="outfits" id="outfits"></div>

            <div class="sec-h"><div class="l">我的</div><div class="r">轻记录</div></div>
            <div class="entries">
              <div class="entry" data-entry="records">
                <span class="ic"><svg viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="12" cy="12" r="3.2"/><path d="M8 4.5 9 3h6l1 1.5"/></svg></span>
                <span class="tt">我的穿搭记录</span><span class="ar"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></span>
              </div>
              <div class="entry" data-entry="likes">
                <span class="ic"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-9.3A4 4 0 0 1 12 8a4 4 0 0 1 7 2.7C19 15.6 12 20 12 20Z"/></svg></span>
                <span class="tt">我的收藏</span><span class="ar"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></span>
              </div>
              <div class="entry" data-entry="pref">
                <span class="ic"><svg viewBox="0 0 24 24"><line x1="4" y1="7" x2="20" y2="7"/><circle cx="14" cy="7" r="2.4"/><line x1="4" y1="16" x2="20" y2="16"/><circle cx="8" cy="16" r="2.4"/></svg></span>
                <span class="tt">我的风格偏好</span><span class="ar"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></span>
              </div>
              <div class="entry" data-entry="wardrobe">
                <span class="ic"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1 11.5a1.5 1.5 0 0 1-1.5 1.4h-9A1.5 1.5 0 0 1 6 19.5L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg></span>
                <span class="tt">我的衣橱</span><span class="ar"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></span>
              </div>
            </div>
          </div>
          <div class="ip-companion" id="ipCompanion"></div>
        </section>
      </div><!-- /viewport -->

      <!-- 底部 TabBar -->
      <nav class="tabbar show" id="tabbar">
        <div class="tb on" data-tab="home"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5Z"/></svg><span>发现</span></div>
        <div class="tb" data-tab="wardrobe"><svg viewBox="0 0 24 24"><path d="M12 6.5a2 2 0 1 1 1.7-1.1"/><path d="M12 6.5 3.5 13.2c-.5.4-.2 1.3.5 1.3h16c.7 0 1-.9.5-1.3L12 6.5Z"/></svg><span>衣橱</span></div>
        <div class="tb" data-tab="community"><svg viewBox="0 0 24 24"><path d="M8 16.5H5.5a1.5 1.5 0 0 1-1.5-1.5V6.5A1.5 1.5 0 0 1 5.5 5h9A1.5 1.5 0 0 1 16 6.5v2"/><path d="M12 11h6.5A1.5 1.5 0 0 1 20 12.5v6A1.5 1.5 0 0 1 18.5 20H18l-1.6 1.6V20H12a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 12 11Z"/></svg><span>社区</span></div>
        <div class="tb" data-tab="me"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.6 19.5c.7-3.6 3.7-5.6 7.4-5.6s6.7 2 7.4 5.6"/></svg><span>我的</span></div>
      </nav>

      <!-- 浮层 -->
      <div class="mask" id="mask">
        <div class="dialog" id="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgT">
          <div class="ip" id="dlgIp"></div>
          <div class="t" id="dlgT">匹配通讯录好友</div>
          <div class="d" id="dlgD">允许 KIKI 匹配通讯录里的朋友<br>不允许也完全不影响使用，随时可在设置里更改</div>
          <div class="btns">
            <button class="no" id="dlgNo">不 允 许</button>
            <button class="yes" id="dlgYes">允 许</button>
          </div>
        </div>
      </div>

    </div><!-- /bezel -->
  </div><!-- /phone -->

  <div class="caption" id="caption">01 · 开屏页</div>
</div>

<div class="toast" id="toast" role="status"></div>

<script src="./js/bootstrap.js" defer></script>
</body>
</html>
````

## records.html

````html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>KIKI · 穿搭记录</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link media="print" onload="this.media='all'" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Caveat:wght@500;600;700&family=Quicksand:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="./css/layout.css">
<link rel="stylesheet" href="./css/app.css">
</head>
<body data-entry-screen="records">
<div class="stage">

  <div class="stage-top">
    <div class="mk">Kiki</div>
    <div>
      <div class="tt">穿搭灵感与衣橱助手</div>
      <div class="sl">Choose your style, be your voice.</div>
    </div>
  </div>

  <div class="phone">
    <div class="bezel">
      <div class="island"></div>

      <!-- 状态栏：仅信号格 + 电量 -->
      <div class="statusbar" id="statusbar">
        <span id="clock">9:41</span>
        <span class="sb-right">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/>
            <rect x="4.6" y="5.6" width="3" height="6.4" rx="1" fill="currentColor"/>
            <rect x="9.2" y="3.2" width="3" height="8.8" rx="1" fill="currentColor"/>
            <rect x="13.8" y="0.8" width="3" height="11.2" rx="1" fill="currentColor"/>
          </svg>
          <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
            <rect x="0.8" y="0.9" width="21" height="11.2" rx="3.4" stroke="currentColor" stroke-width="1.1" opacity=".5"/>
            <rect x="2.6" y="2.7" width="15.4" height="7.6" rx="2.2" fill="currentColor"/>
            <path d="M24 4.4v4.2c1.1-.4 1.6-1.1 1.6-2.1s-.5-1.7-1.6-2.1Z" fill="currentColor" opacity=".5"/>
          </svg>
        </span>
      </div>

      <div class="viewport">

        <!-- ============ 1. 开屏页 ============ -->
        <section id="s-records" class="screen on">
          <div class="pg">
            <div class="topbar">
              <div class="icon-btn" id="rcBack"><svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg></div>
              <div class="hand" style="font-size:23px;color:var(--ink);">outfit records</div>
              <div style="width:38px;flex:0 0 auto;"></div>
            </div>
            <div class="h-title" style="font-size:32px;">穿搭记录</div>
            <div class="h-sub">每一次认真出门，都值得记下来</div>
            <div id="recList" style="margin-top:16px;"></div>
          </div>
        </section>
      </div><!-- /viewport -->

      <!-- 底部 TabBar -->
      <nav class="tabbar show" id="tabbar">
        <div class="tb on" data-tab="home"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5Z"/></svg><span>发现</span></div>
        <div class="tb" data-tab="wardrobe"><svg viewBox="0 0 24 24"><path d="M12 6.5a2 2 0 1 1 1.7-1.1"/><path d="M12 6.5 3.5 13.2c-.5.4-.2 1.3.5 1.3h16c.7 0 1-.9.5-1.3L12 6.5Z"/></svg><span>衣橱</span></div>
        <div class="tb" data-tab="community"><svg viewBox="0 0 24 24"><path d="M8 16.5H5.5a1.5 1.5 0 0 1-1.5-1.5V6.5A1.5 1.5 0 0 1 5.5 5h9A1.5 1.5 0 0 1 16 6.5v2"/><path d="M12 11h6.5A1.5 1.5 0 0 1 20 12.5v6A1.5 1.5 0 0 1 18.5 20H18l-1.6 1.6V20H12a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 12 11Z"/></svg><span>社区</span></div>
        <div class="tb" data-tab="me"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.6 19.5c.7-3.6 3.7-5.6 7.4-5.6s6.7 2 7.4 5.6"/></svg><span>我的</span></div>
      </nav>

      <!-- 浮层 -->
      <div class="mask" id="mask">
        <div class="dialog" id="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgT">
          <div class="ip" id="dlgIp"></div>
          <div class="t" id="dlgT">匹配通讯录好友</div>
          <div class="d" id="dlgD">允许 KIKI 匹配通讯录里的朋友<br>不允许也完全不影响使用，随时可在设置里更改</div>
          <div class="btns">
            <button class="no" id="dlgNo">不 允 许</button>
            <button class="yes" id="dlgYes">允 许</button>
          </div>
        </div>
      </div>

    </div><!-- /bezel -->
  </div><!-- /phone -->

  <div class="caption" id="caption">01 · 开屏页</div>
</div>

<div class="toast" id="toast" role="status"></div>

<script src="./js/bootstrap.js" defer></script>
</body>
</html>
````

## style.html

````html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>KIKI · 风格偏好</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link media="print" onload="this.media='all'" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Caveat:wght@500;600;700&family=Quicksand:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="./css/layout.css">
<link rel="stylesheet" href="./css/app.css">
</head>
<body data-entry-screen="style">
<div class="stage">

  <div class="stage-top">
    <div class="mk">Kiki</div>
    <div>
      <div class="tt">穿搭灵感与衣橱助手</div>
      <div class="sl">Choose your style, be your voice.</div>
    </div>
  </div>

  <div class="phone">
    <div class="bezel">
      <div class="island"></div>

      <!-- 状态栏：仅信号格 + 电量 -->
      <div class="statusbar" id="statusbar">
        <span id="clock">9:41</span>
        <span class="sb-right">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/>
            <rect x="4.6" y="5.6" width="3" height="6.4" rx="1" fill="currentColor"/>
            <rect x="9.2" y="3.2" width="3" height="8.8" rx="1" fill="currentColor"/>
            <rect x="13.8" y="0.8" width="3" height="11.2" rx="1" fill="currentColor"/>
          </svg>
          <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
            <rect x="0.8" y="0.9" width="21" height="11.2" rx="3.4" stroke="currentColor" stroke-width="1.1" opacity=".5"/>
            <rect x="2.6" y="2.7" width="15.4" height="7.6" rx="2.2" fill="currentColor"/>
            <path d="M24 4.4v4.2c1.1-.4 1.6-1.1 1.6-2.1s-.5-1.7-1.6-2.1Z" fill="currentColor" opacity=".5"/>
          </svg>
        </span>
      </div>

      <div class="viewport">

        <!-- ============ 1. 开屏页 ============ -->
        <section id="s-style" class="screen on">
          <div class="pg">
            <div class="topbar">
              <div class="logo">Kiki</div>
            </div>
            <div class="h-title">choose your style</div>

            <div class="carousel" id="carousel">
              <div id="slides"></div>
              <button class="nav-arrow l" id="prevS"><svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg></button>
              <button class="nav-arrow r" id="nextS"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></button>
              <div class="dots" id="dots"></div>
            </div>

            <div class="helper">五种风格全屏大图，自动轮播 · 也可左右手动切换 · 每种风格都配了一首穿搭灵感曲</div>

            <div class="sec-h"><div class="l">pick your styles</div><div class="r">可多选</div></div>
            <div class="style-grid" id="styleGrid"></div>
          </div>
          <div style="padding:0 22px 26px;">
            <button class="btn" id="styleNext">下 &nbsp;一 &nbsp;步</button>
            <div class="skip-link" id="styleSkip">先随便逛逛，稍后再选 ›</div>
          </div>
        </section>
      </div><!-- /viewport -->

      <!-- 底部 TabBar -->
      <nav class="tabbar show" id="tabbar">
        <div class="tb on" data-tab="home"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5Z"/></svg><span>发现</span></div>
        <div class="tb" data-tab="wardrobe"><svg viewBox="0 0 24 24"><path d="M12 6.5a2 2 0 1 1 1.7-1.1"/><path d="M12 6.5 3.5 13.2c-.5.4-.2 1.3.5 1.3h16c.7 0 1-.9.5-1.3L12 6.5Z"/></svg><span>衣橱</span></div>
        <div class="tb" data-tab="community"><svg viewBox="0 0 24 24"><path d="M8 16.5H5.5a1.5 1.5 0 0 1-1.5-1.5V6.5A1.5 1.5 0 0 1 5.5 5h9A1.5 1.5 0 0 1 16 6.5v2"/><path d="M12 11h6.5A1.5 1.5 0 0 1 20 12.5v6A1.5 1.5 0 0 1 18.5 20H18l-1.6 1.6V20H12a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 12 11Z"/></svg><span>社区</span></div>
        <div class="tb" data-tab="me"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.6 19.5c.7-3.6 3.7-5.6 7.4-5.6s6.7 2 7.4 5.6"/></svg><span>我的</span></div>
      </nav>

      <!-- 浮层 -->
      <div class="mask" id="mask">
        <div class="dialog" id="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgT">
          <div class="ip" id="dlgIp"></div>
          <div class="t" id="dlgT">匹配通讯录好友</div>
          <div class="d" id="dlgD">允许 KIKI 匹配通讯录里的朋友<br>不允许也完全不影响使用，随时可在设置里更改</div>
          <div class="btns">
            <button class="no" id="dlgNo">不 允 许</button>
            <button class="yes" id="dlgYes">允 许</button>
          </div>
        </div>
      </div>

    </div><!-- /bezel -->
  </div><!-- /phone -->

  <div class="caption" id="caption">01 · 开屏页</div>
</div>

<div class="toast" id="toast" role="status"></div>

<script src="./js/bootstrap.js" defer></script>
</body>
</html>
````

## wardrobe.html

````html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>KIKI · 我的衣橱</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link media="print" onload="this.media='all'" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Caveat:wght@500;600;700&family=Quicksand:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="./css/layout.css">
<link rel="stylesheet" href="./css/app.css">
</head>
<body data-entry-screen="wardrobe">
<div class="stage">

  <div class="stage-top">
    <div class="mk">Kiki</div>
    <div>
      <div class="tt">穿搭灵感与衣橱助手</div>
      <div class="sl">Choose your style, be your voice.</div>
    </div>
  </div>

  <div class="phone">
    <div class="bezel">
      <div class="island"></div>

      <!-- 状态栏：仅信号格 + 电量 -->
      <div class="statusbar" id="statusbar">
        <span id="clock">9:41</span>
        <span class="sb-right">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/>
            <rect x="4.6" y="5.6" width="3" height="6.4" rx="1" fill="currentColor"/>
            <rect x="9.2" y="3.2" width="3" height="8.8" rx="1" fill="currentColor"/>
            <rect x="13.8" y="0.8" width="3" height="11.2" rx="1" fill="currentColor"/>
          </svg>
          <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
            <rect x="0.8" y="0.9" width="21" height="11.2" rx="3.4" stroke="currentColor" stroke-width="1.1" opacity=".5"/>
            <rect x="2.6" y="2.7" width="15.4" height="7.6" rx="2.2" fill="currentColor"/>
            <path d="M24 4.4v4.2c1.1-.4 1.6-1.1 1.6-2.1s-.5-1.7-1.6-2.1Z" fill="currentColor" opacity=".5"/>
          </svg>
        </span>
      </div>

      <div class="viewport">

        <!-- ============ 1. 开屏页 ============ -->
        <section id="s-wardrobe" class="screen on">
          <div class="pg pb-tab">
            <div class="topbar">
              <div class="logo">Kiki</div>
              <div class="icon-btn solid" id="addCloth"><svg viewBox="0 0 24 24"><path d="M4 8.5h3.2l2-2h5.6l2 2H20a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13.5" r="3.4"/></svg></div>
            </div>
            <div class="h-title cn-title">我的衣橱</div>
            <div class="h-sub">挖掘衣橱里的新搭配 · 自主创作你的风格</div>
            <div id="closetFilters"></div><div class="cats" id="cats"></div>
            <div class="cat-pick" id="seasonChips" style="margin-top:8px;">
              <span class="on">全部季节</span><span>春秋</span><span>夏</span><span>冬</span>
            </div>
            <button class="wd-btn" id="makeOutfit"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>用我的衣物创建一套搭配</button>
            <div class="closet" id="closet"></div>
          </div>
        </section>
      </div><!-- /viewport -->

      <!-- 底部 TabBar -->
      <nav class="tabbar show" id="tabbar">
        <div class="tb on" data-tab="home"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5Z"/></svg><span>发现</span></div>
        <div class="tb" data-tab="wardrobe"><svg viewBox="0 0 24 24"><path d="M12 6.5a2 2 0 1 1 1.7-1.1"/><path d="M12 6.5 3.5 13.2c-.5.4-.2 1.3.5 1.3h16c.7 0 1-.9.5-1.3L12 6.5Z"/></svg><span>衣橱</span></div>
        <div class="tb" data-tab="community"><svg viewBox="0 0 24 24"><path d="M8 16.5H5.5a1.5 1.5 0 0 1-1.5-1.5V6.5A1.5 1.5 0 0 1 5.5 5h9A1.5 1.5 0 0 1 16 6.5v2"/><path d="M12 11h6.5A1.5 1.5 0 0 1 20 12.5v6A1.5 1.5 0 0 1 18.5 20H18l-1.6 1.6V20H12a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 12 11Z"/></svg><span>社区</span></div>
        <div class="tb" data-tab="me"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.6 19.5c.7-3.6 3.7-5.6 7.4-5.6s6.7 2 7.4 5.6"/></svg><span>我的</span></div>
      </nav>

      <!-- 浮层 -->
      <div class="mask" id="mask">
        <div class="dialog" id="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgT">
          <div class="ip" id="dlgIp"></div>
          <div class="t" id="dlgT">匹配通讯录好友</div>
          <div class="d" id="dlgD">允许 KIKI 匹配通讯录里的朋友<br>不允许也完全不影响使用，随时可在设置里更改</div>
          <div class="btns">
            <button class="no" id="dlgNo">不 允 许</button>
            <button class="yes" id="dlgYes">允 许</button>
          </div>
        </div>
      </div>

    </div><!-- /bezel -->
  </div><!-- /phone -->

  <div class="caption" id="caption">01 · 开屏页</div>
</div>

<div class="toast" id="toast" role="status"></div>

<script src="./js/bootstrap.js" defer></script>
</body>
</html>
````

## workspace.html

````html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>KIKI · 穿搭工作台</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link media="print" onload="this.media='all'" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Caveat:wght@500;600;700&family=Quicksand:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="./css/layout.css">
<link rel="stylesheet" href="./css/app.css">
</head>
<body data-entry-screen="panel">
<div class="stage">

  <div class="stage-top">
    <div class="mk">Kiki</div>
    <div>
      <div class="tt">穿搭灵感与衣橱助手</div>
      <div class="sl">Choose your style, be your voice.</div>
    </div>
  </div>

  <div class="phone">
    <div class="bezel">
      <div class="island"></div>

      <!-- 状态栏：仅信号格 + 电量 -->
      <div class="statusbar" id="statusbar">
        <span id="clock">9:41</span>
        <span class="sb-right">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/>
            <rect x="4.6" y="5.6" width="3" height="6.4" rx="1" fill="currentColor"/>
            <rect x="9.2" y="3.2" width="3" height="8.8" rx="1" fill="currentColor"/>
            <rect x="13.8" y="0.8" width="3" height="11.2" rx="1" fill="currentColor"/>
          </svg>
          <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
            <rect x="0.8" y="0.9" width="21" height="11.2" rx="3.4" stroke="currentColor" stroke-width="1.1" opacity=".5"/>
            <rect x="2.6" y="2.7" width="15.4" height="7.6" rx="2.2" fill="currentColor"/>
            <path d="M24 4.4v4.2c1.1-.4 1.6-1.1 1.6-2.1s-.5-1.7-1.6-2.1Z" fill="currentColor" opacity=".5"/>
          </svg>
        </span>
      </div>

      <div class="viewport">

        <!-- ============ 1. 开屏页 ============ -->
        <section id="s-panel" class="screen on"><div class="pg"><div class="topbar"><button class="icon-btn" id="panelBack" aria-label="返回">‹</button><div class="logo">Kiki</div></div><h1 class="h-title" id="panelTitle"></h1><div id="panelContent"></div></div></section>
      </div><!-- /viewport -->

      <!-- 底部 TabBar -->
      <nav class="tabbar show" id="tabbar">
        <div class="tb on" data-tab="home"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5Z"/></svg><span>发现</span></div>
        <div class="tb" data-tab="wardrobe"><svg viewBox="0 0 24 24"><path d="M12 6.5a2 2 0 1 1 1.7-1.1"/><path d="M12 6.5 3.5 13.2c-.5.4-.2 1.3.5 1.3h16c.7 0 1-.9.5-1.3L12 6.5Z"/></svg><span>衣橱</span></div>
        <div class="tb" data-tab="community"><svg viewBox="0 0 24 24"><path d="M8 16.5H5.5a1.5 1.5 0 0 1-1.5-1.5V6.5A1.5 1.5 0 0 1 5.5 5h9A1.5 1.5 0 0 1 16 6.5v2"/><path d="M12 11h6.5A1.5 1.5 0 0 1 20 12.5v6A1.5 1.5 0 0 1 18.5 20H18l-1.6 1.6V20H12a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 12 11Z"/></svg><span>社区</span></div>
        <div class="tb" data-tab="me"><svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.6 19.5c.7-3.6 3.7-5.6 7.4-5.6s6.7 2 7.4 5.6"/></svg><span>我的</span></div>
      </nav>

      <!-- 浮层 -->
      <div class="mask" id="mask">
        <div class="dialog" id="dialog" role="dialog" aria-modal="true" aria-labelledby="dlgT">
          <div class="ip" id="dlgIp"></div>
          <div class="t" id="dlgT">匹配通讯录好友</div>
          <div class="d" id="dlgD">允许 KIKI 匹配通讯录里的朋友<br>不允许也完全不影响使用，随时可在设置里更改</div>
          <div class="btns">
            <button class="no" id="dlgNo">不 允 许</button>
            <button class="yes" id="dlgYes">允 许</button>
          </div>
        </div>
      </div>

    </div><!-- /bezel -->
  </div><!-- /phone -->

  <div class="caption" id="caption">01 · 开屏页</div>
</div>

<div class="toast" id="toast" role="status"></div>

<script src="./js/bootstrap.js" defer></script>
</body>
</html>
````

## css/app.css

````css
button {font-family:inherit;cursor:pointer}
button:disabled {opacity:.55;cursor:default}
button:focus-visible, [role=button]:focus-visible, input:focus-visible, select:focus-visible {
  outline: 2px solid #246a56; outline-offset: 2px;
}
button.style-card, button.body-card, button.good, button.cat, button.cloth, button.slot, button.ph, button.dt-sim {
  color:inherit;font:inherit;
}
button.style-card {padding:0}
button.ph {border:0;display:block;width:100%;padding:0;text-align:left;position:relative;overflow:hidden;background:#dbeee5}
button.ph img {width:100%;height:100%;display:block;object-fit:cover}
button.dt-sim {display:flex;align-items:flex-end;text-align:left;padding:8px;color:white;border:0}
.search input {color:var(--ink);background:transparent;border:0;min-width:0;flex:1;font:inherit}
.search input::placeholder {color:#517269}
#closetFilters {margin:12px 0}
#closetFilters .note {padding:6px 0}
.form-row {display:flex;gap:8px;margin:8px 0}
.form-row > * {flex:1;width:0;min-width:0}
.box {width:100%;min-height:42px;color:var(--ink);font:inherit}
.field {display:block;margin:12px 0}
.field .k {display:block;margin-bottom:5px;font-size:13px;color:#36584b}
.mini-btn,.collection-row,.title-link {border:0;color:#215a49;background:#e8f5ef;min-height:36px;padding:7px 11px;border-radius:10px;font-weight:650}
.mini-btn[aria-pressed=true] {background:#d2ede0}
.collection-row {display:block;width:100%;text-align:left;margin:8px 0;overflow-wrap:anywhere}
.title-link {background:transparent;text-align:left;padding-left:0}
.empty .mini-btn, #panelContent > .mini-btn {margin-top:9px}
.post .mt {flex-wrap:wrap;gap:6px}
#feed,#communityBody {display:grid;gap:14px}
#panelContent {padding:12px 0 32px;overflow-wrap:anywhere}
#panelContent > .btn {margin-top:10px}
.large-photo,#panelContent > div > .item-image {width:100%;max-height:270px;object-fit:contain;border-radius:16px}
.piece-art {color:#4b8b75;background:#eaf7f0;border-radius:14px;display:grid;place-items:center;min-height:58px}
.piece-art svg {width:44px;max-height:58px;fill:none;stroke:currentColor;stroke-width:1.6}
.closet.no-results {display:block}
.item-card {min-width:0;overflow:hidden;padding:5px;text-align:center;min-height:95px;background:#f0faf5;border:1px solid #d7ede3;border-radius:14px}
.cloth.item-card {display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch;aspect-ratio:auto}
.item-card .lbl {position:static;line-height:1.2;padding:4px 0;overflow-wrap:anywhere}
.item-image {display:block;width:100%;height:76px;object-fit:cover;border-radius:9px}
.cloth.selected {border:2px solid #2b8065;background:#dcf3e7}
.record-thumb {width:58px;flex:0 0 58px}
.record-thumb .item-image {height:58px}
.outfit-preview {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:14px 0}
.outfit-preview .empty {grid-column:1/-1}
#outfits {display:block}
#entryForm .upload {margin:0 0 12px;min-height:94px}
.editor-card {padding:12px;background:#eff8f3;border:1px solid #dbede4;border-radius:14px;margin-bottom:12px}
.editor-card .item-image {height:126px;object-fit:contain}
.sr-only {position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
#s-entry .entry-body {overflow-y:auto}
#ipCompanion {pointer-events:none}
[hidden] {display:none!important}
@media (max-width:460px) {
  .stage {padding:0}
  .phone {width:100%;max-width:none;height:100dvh;aspect-ratio:auto;padding:0;border-radius:0}
  .phone .bezel {border-radius:0}
  .caption {display:none}
}
button.cat {background:transparent;border:0;font-size:13px;color:#426356}
button.cat.on {color:#205d49}
button.good {text-align:left}
.item-card .lbl {color:#234f41}
#s-detail #dtItems .nm {flex:1}
#s-panel h1 {font-size:32px}
.btn.ready {color:#173d31}
@media (max-width:460px) {
  body {padding:0}
  .stage-top {display:none}
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {animation-duration:.01ms!important;transition-duration:.01ms!important}
}
````

## css/layout.css

````css
:root{
  /* —— 低饱和薄荷绿 + 纯白 —— */
  --mint-1:#F1FAF6;
  --mint-2:#DFF3EA;
  --mint-3:#B8E6D6;
  --mint-4:#93D8BF;
  --mint-5:#6FC7A8;
  --mint-deep:#3E9E82;
  --mint-ink:#2E7F68;
  --white:#FFFFFF;
  --paper:#FCFEFD;
  --ink:#33413C;
  --ink-2:#5C6E67;
  --ink-3:#8FA39B;
  --ink-4:#B9C9C2;
  --line:#E7F1EC;
  --line-2:#D8E9E1;
  --shadow-soft:0 14px 34px rgba(89,150,127,.16);
  --shadow-card:0 8px 22px rgba(89,150,127,.12);
  --font-sans:'Quicksand','Noto Sans SC','PingFang SC',-apple-system,sans-serif;
  --font-hand:'Caveat','Noto Sans SC',cursive;
  --font-script:'Great Vibes',cursive;
}
*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent;}
html,body{height:100%;}
body{
  font-family:var(--font-sans); color:var(--ink);
  background:
    radial-gradient(900px 600px at 12% -6%, #E4F6EF 0%, transparent 60%),
    radial-gradient(800px 600px at 92% 4%, #EDF9F4 0%, transparent 60%),
    radial-gradient(900px 700px at 50% 116%, #DCF2E9 0%, transparent 62%),
    #F7FCFA;
  -webkit-font-smoothing:antialiased;
  min-height:100%;
  display:flex;flex-direction:column;align-items:center;
  padding:34px 16px 60px;
}
.stage{width:100%;max-width:1180px;display:flex;flex-direction:column;align-items:center;}

.stage-top{display:flex;align-items:center;gap:18px;margin-bottom:22px;flex-wrap:wrap;justify-content:center;}
.stage-top .mk{font-family:var(--font-script);font-size:46px;line-height:1;color:var(--mint-deep);}
.stage-top .tt{font-size:13px;letter-spacing:3px;color:var(--ink-3);font-weight:600;text-transform:uppercase;}
.stage-top .sl{font-family:var(--font-hand);font-size:19px;color:var(--ink-2);}

/* ===== 手机外壳 ===== */
.phone{
  position:relative;width:392px;height:812px;border-radius:52px;
  background:linear-gradient(160deg,#20262A,#0C1012 55%,#232A2E);
  padding:11px;box-shadow:0 40px 90px rgba(46,88,74,.28),0 8px 26px rgba(0,0,0,.2);
}
.bezel{position:relative;width:100%;height:100%;border-radius:42px;background:#fff;overflow:hidden;}
.viewport{position:absolute;inset:0;overflow:hidden;background:var(--paper);}
.screen{position:absolute;inset:0;display:none;flex-direction:column;background:var(--paper);}
.screen.on{display:flex;animation:scr-in .42s cubic-bezier(.22,.9,.28,1);}
@keyframes scr-in{from{opacity:0;transform:translateY(10px) scale(.995);}to{opacity:1;transform:none;}}

/* ===== 状态栏 ===== */
.statusbar{position:absolute;top:0;left:0;right:0;height:46px;z-index:60;display:flex;align-items:center;
  justify-content:space-between;padding:0 26px 0 30px;font-size:14px;font-weight:700;color:var(--ink);
  pointer-events:none;}
.statusbar.light{color:#fff;}
.statusbar .sb-right{display:flex;align-items:center;gap:6px;}
.island{position:absolute;top:11px;left:50%;transform:translateX(-50%);width:109px;height:31px;border-radius:20px;
  background:#080A0B;z-index:70;pointer-events:none;}

/* ===== 页面通用容器 ===== */
.pg{flex:1;overflow-y:auto;overflow-x:hidden;padding:56px 22px 26px;scrollbar-width:none;}
.pg::-webkit-scrollbar{display:none;}
.pg.pb-tab{padding-bottom:96px;}

.topbar{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;}
.logo{font-family:var(--font-script);font-size:31px;line-height:1;color:var(--mint-deep);letter-spacing:.5px;}
.logo.bl{color:#fff;}
.hand{font-family:var(--font-hand);}
.h-title{font-family:var(--font-script);font-size:40px;line-height:1.05;color:var(--ink);font-weight:400;}
.h-title.cn-title{font-family:'Noto Sans SC','PingFang SC',sans-serif;font-size:32px;line-height:1.25;font-weight:500;letter-spacing:1px;}
.h-sub{font-size:12px;color:var(--ink-3);letter-spacing:.6px;margin-top:6px;font-weight:500;}
.icon-btn{width:38px;height:38px;border-radius:50%;border:1.4px solid var(--line-2);background:#fff;
  display:flex;align-items:center;justify-content:center;cursor:pointer;transition:.2s;flex:0 0 auto;}
.icon-btn:active{transform:scale(.92);}
.icon-btn svg{width:19px;height:19px;stroke:var(--ink-2);fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;}
.icon-btn.solid{background:var(--mint-5);border-color:var(--mint-5);}
.icon-btn.solid svg{stroke:#fff;}

/* ===== 手绘按钮 ===== */
.btn{width:100%;height:54px;border:none;border-radius:18px;background:var(--mint-2);color:var(--ink-3);
  font-family:var(--font-sans);font-size:15.5px;font-weight:700;letter-spacing:1.5px;cursor:pointer;transition:.25s;}
.btn.ready{background:var(--mint-5);color:#fff;box-shadow:0 12px 26px rgba(111,199,168,.4);}
.btn:active{transform:scale(.98);}

/* ===== 开屏页（颗粒喷射薄荷绿 Logo，手写体 + 颗粒感） ===== */
#s-splash{background:
   radial-gradient(120% 90% at 50% 8%, #EAFBF4 0%, #D6F2E6 42%, #C4EBDC 100%);}
/* 颗粒噪点层（明显一些） */
#s-splash .grain{position:absolute;inset:0;opacity:.75;mix-blend-mode:multiply;pointer-events:none;z-index:5;
  background-image:url("../assets/texture-7f36c53a.svg");}
#splashCanvas{position:absolute;inset:0;width:100%;height:100%;z-index:3;}
.splash-skip{position:absolute;top:60px;right:22px;z-index:12;font-size:12.5px;font-weight:600;color:var(--mint-ink);
  padding:8px 16px;border-radius:999px;background:rgba(255,255,255,.72);border:1.3px solid rgba(111,199,168,.4);
  cursor:pointer;letter-spacing:1px;backdrop-filter:blur(6px);transition:.2s;}
.splash-skip:active{transform:scale(.94);}
.splash-copy{position:absolute;left:0;right:0;bottom:118px;text-align:center;z-index:11;opacity:0;transition:opacity .9s ease .3s;}
.splash-copy.show{opacity:1;}
.splash-copy p{font-family:var(--font-script);color:var(--mint-deep);line-height:1.12;
  text-shadow:0 2px 14px rgba(255,255,255,.8);}
.splash-copy .welcome-line{display:flex;align-items:baseline;justify-content:center;gap:8px;margin:0;white-space:nowrap;}
.splash-copy .welcome-line{display:flex;align-items:baseline;justify-content:center;gap:8px;margin:0;white-space:nowrap;}
.splash-copy .l1{font-size:27px;opacity:.9;}
.splash-copy .l2{font-size:46px;}
.splash-copy .l3{font-size:27px;opacity:.9;}
.splash-copy .cn{margin-top:12px;font-size:11.5px;letter-spacing:5px;color:var(--mint-ink);font-weight:600;}

/* ===== 风格选择页 ===== */
.carousel{position:relative;width:100%;height:330px;border-radius:26px;overflow:hidden;background:#EAF6F1;
  box-shadow:var(--shadow-card);}
.slide{position:absolute;inset:0;opacity:0;transition:opacity .7s ease;background-size:cover;background-position:center;}
.slide.on{opacity:1;}
.slide .veil{position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,40,34,.16),rgba(20,40,34,.02) 38%,rgba(20,40,34,.62));}
.slide .cap{position:absolute;left:18px;bottom:16px;color:#fff;}
.slide .cap .en{font-size:11px;letter-spacing:2.4px;opacity:.85;font-weight:600;text-transform:uppercase;}
.slide .cap .cn{font-family:var(--font-hand);font-size:29px;line-height:1;}
.dots{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);display:flex;gap:6px;z-index:4;}
.dots i{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.55);transition:.3s;cursor:pointer;}
.dots i.on{width:18px;border-radius:4px;background:#fff;}
.nav-arrow{position:absolute;top:50%;transform:translateY(-50%);width:32px;height:32px;border-radius:50%;
  background:rgba(255,255,255,.78);border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:5;}
.nav-arrow svg{width:16px;height:16px;stroke:var(--mint-ink);fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;}
.nav-arrow.l{left:10px;} .nav-arrow.r{right:10px;}

.style-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:18px;}
.style-card{position:relative;border-radius:20px;overflow:hidden;border:1.6px solid var(--line-2);cursor:pointer;
  transition:.24s;height:112px;background:#fff;}
.style-card img{width:100%;height:100%;object-fit:cover;opacity:.92;}
.style-card .lb{position:absolute;left:0;right:0;bottom:0;padding:9px 11px 8px;
  background:linear-gradient(180deg,transparent,rgba(20,46,38,.66));color:#fff;}
.style-card .lb .cn{font-family:var(--font-hand);font-size:21px;line-height:1;}
.style-card .lb .en{font-size:9px;letter-spacing:1.4px;opacity:.8;text-transform:uppercase;}
.style-card.on{border-color:var(--mint-5);box-shadow:0 0 0 3px rgba(111,199,168,.22),var(--shadow-card);}
.style-card.on::after{content:"";position:absolute;top:9px;right:9px;width:22px;height:22px;border-radius:50%;
  background:var(--mint-5) url("../assets/texture-7d233b33.svg") center/13px no-repeat;}
.helper{font-size:11.5px;color:var(--ink-3);letter-spacing:.4px;margin:16px 2px 0;line-height:1.7;}

/* ===== 身材选择页（照片版） ===== */
.body-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:6px;}
.body-card{position:relative;background:#fff;border:1.6px solid var(--line-2);border-radius:24px;padding:14px 12px 15px;
  text-align:center;cursor:pointer;transition:.24s;overflow:hidden;}
.body-card:active{transform:scale(.97);}
.body-card .fruit{width:100%;height:118px;border-radius:16px;overflow:hidden;background:#FBFDFC;
  display:flex;align-items:center;justify-content:center;}
.body-card .fruit img{width:100%;height:100%;object-fit:cover;transition:.24s;}
.body-card .nm{font-family:var(--font-hand);font-size:24px;line-height:1;margin-top:11px;color:var(--ink);}
.body-card .ds{font-size:10.5px;color:var(--ink-3);margin-top:4px;letter-spacing:.3px;line-height:1.5;}
.body-card.on{border-color:var(--mint-5);background:linear-gradient(180deg,#F5FCF9,#fff);
  box-shadow:0 0 0 3px rgba(111,199,168,.2),var(--shadow-card);}
.body-card.on .nm{color:var(--mint-ink);}
.body-card.on::after{content:"";position:absolute;top:9px;right:9px;width:22px;height:22px;border-radius:50%;
  background:var(--mint-5) url("../assets/texture-7d233b33.svg") center/13px no-repeat;}

/* ===== 登录页 ===== */
#s-login{background:#fff;}
.login-wrap{flex:1;display:flex;flex-direction:column;align-items:center;padding:64px 30px 30px;}
.login-mid{flex:1;display:flex;flex-direction:column;justify-content:center;width:100%;}
.login-title{font-family:var(--font-script);font-size:44px;line-height:1.12;text-align:center;color:var(--ink);margin-bottom:8px;font-weight:400;}
.login-sub{text-align:center;font-size:11.5px;letter-spacing:2.6px;color:var(--ink-3);text-transform:uppercase;margin-bottom:34px;}
.login-list{display:flex;flex-direction:column;gap:14px;}
.login-item{display:flex;align-items:center;gap:14px;height:58px;padding:0 20px;border-radius:20px;
  border:1.5px solid var(--line-2);background:#fff;cursor:pointer;transition:.22s;font-size:15px;font-weight:600;color:var(--ink);}
.login-item:active{transform:scale(.985);}
.login-item.we{background:#F6FCF9;}
.login-item .ic{width:26px;height:26px;flex:0 0 auto;display:flex;align-items:center;justify-content:center;}
.login-item .ic svg{width:24px;height:24px;stroke:var(--ink-2);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}
.login-item .go{margin-left:auto;font-size:11px;color:var(--ink-4);}
.agree{font-size:9.5px;color:var(--ink-4);text-align:center;line-height:1.8;margin-top:26px;letter-spacing:.2px;}
.agree b{color:var(--ink-3);}

/* ===== 底部 TabBar ===== */
.tabbar{position:absolute;left:0;right:0;bottom:0;height:78px;z-index:55;display:none;
  padding:8px 16px 12px;background:rgba(255,255,255,.94);backdrop-filter:blur(14px);
  border-top:1px solid var(--line);}
.tabbar.show{display:flex;}
.tabbar .tb{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;position:relative;}
.tabbar .tb svg{width:23px;height:23px;stroke:var(--ink-4);fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;transition:.22s;}
.tabbar .tb span{font-size:10px;color:var(--ink-4);font-weight:600;letter-spacing:.4px;transition:.22s;}
.tabbar .tb.on svg{stroke:var(--mint-5);}
.tabbar .tb.on span{color:var(--mint-ink);}
.tabbar .tb.on::after{content:"";position:absolute;top:-2px;width:26px;height:19px;border-radius:50%;
  background:radial-gradient(closest-side,rgba(111,199,168,.22),transparent);}

/* ===== 通用小卡 / 分区标题 ===== */
.sec-h{display:flex;align-items:baseline;justify-content:space-between;margin:22px 2px 12px;}
.sec-h .l{font-family:var(--font-hand);font-size:26px;line-height:1;color:var(--ink);}
.sec-h .r{font-size:10.5px;color:var(--ink-3);letter-spacing:.4px;}
.search{display:flex;align-items:center;gap:9px;height:44px;border-radius:15px;background:var(--mint-1);
  border:1.3px solid var(--line-2);padding:0 14px;color:var(--ink-3);font-size:13px;cursor:text;}
.search svg{width:17px;height:17px;stroke:var(--ink-3);fill:none;stroke-width:1.8;stroke-linecap:round;}

/* 发现页卡片流 */
.feed{display:flex;flex-direction:column;gap:16px;}
.post{background:#fff;border:1.4px solid var(--line);border-radius:24px;overflow:hidden;box-shadow:var(--shadow-card);}
.post .ph{position:relative;height:232px;background-size:cover;background-position:center;cursor:pointer;}
.post .ph .tag{position:absolute;top:12px;left:12px;font-size:10.5px;font-weight:600;color:#fff;
  background:rgba(46,127,104,.72);padding:5px 11px;border-radius:999px;backdrop-filter:blur(4px);}
.post .ph .wm{position:absolute;right:10px;bottom:8px;width:40px;height:40px;opacity:.5;}
.post .ph .wm svg{width:100%;height:100%;fill:none;stroke:#fff;stroke-width:2;}
.post .mt{display:flex;align-items:center;gap:10px;padding:12px 14px 14px;}
.post .av{width:34px;height:34px;border-radius:50%;background:var(--mint-2);border:1.4px solid var(--mint-3);
  display:flex;align-items:center;justify-content:center;font-family:var(--font-hand);font-size:18px;color:var(--mint-ink);}
.post .who{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;}
.post .who .n{font-family:var(--font-hand);font-size:20px;line-height:1.05;color:var(--ink);cursor:pointer;}
.post .who .d{font-size:10px;color:var(--ink-3);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.post .acts{display:flex;align-items:center;gap:14px;}
.act{display:flex;align-items:center;gap:5px;font-size:11px;color:var(--ink-3);cursor:pointer;font-weight:600;}
.act svg{width:19px;height:19px;stroke:var(--ink-3);fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;transition:.2s;}
.act.liked svg{stroke:#F58AA8;fill:#FBD0DC;}
.act.liked{color:#E8749A;}
.act.pop svg{animation:pop .45s cubic-bezier(.2,1.5,.4,1);}
@keyframes pop{0%{transform:scale(1)}40%{transform:scale(1.4)}100%{transform:scale(1)}}

/* KIKI 灵感好物 */
.goods{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.good{background:#fff;border:1.4px solid var(--line);border-radius:20px;overflow:hidden;cursor:pointer;transition:.22s;}
.good:active{transform:scale(.98);}
.good .th{height:128px;display:flex;align-items:center;justify-content:center;background:linear-gradient(160deg,#F0FAF5,#E3F5ED);overflow:hidden;}
.good .th img{width:100%;height:100%;object-fit:cover;}
.good .th svg{width:64px;height:64px;fill:none;stroke:var(--mint-4);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;}
.good .tx{padding:10px 12px 12px;}
.good .tx .n{font-size:12.5px;font-weight:700;color:var(--ink);}
.good .tx .s{font-size:9.5px;color:var(--ink-3);margin-top:3px;line-height:1.5;}
.good .tx .p{margin-top:7px;font-size:11px;font-weight:700;color:var(--mint-ink);}
.good .tx .p em{font-style:normal;font-size:9px;color:var(--ink-4);font-weight:600;margin-left:5px;
  border:1px solid var(--line-2);border-radius:999px;padding:2px 6px;}

/* ===== 衣橱页 ===== */
.cats{display:flex;gap:4px;overflow-x:auto;padding:8px 2px 0;scrollbar-width:none;}
.cats::-webkit-scrollbar{display:none;}
.cat{position:relative;flex:0 0 auto;padding:7px 12px 12px;font-size:12.5px;color:var(--ink-3);font-weight:600;cursor:pointer;white-space:nowrap;}
.cat.on{color:var(--mint-ink);}
.cat.on::after{content:"";position:absolute;left:8px;right:8px;bottom:4px;height:6px;
  background:url("../assets/texture-b2f28251.svg") repeat-x center/40px 6px;}
.closet{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:14px;}
.cloth{position:relative;background:#fff;border:1.5px solid var(--line-2);border-radius:18px;height:124px;
  overflow:hidden;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:.22s;}
.cloth:active{transform:scale(.97);}
.cloth .wm{position:absolute;right:-6px;bottom:-6px;width:56px;height:56px;opacity:.18;}
.cloth .wm svg{width:100%;height:100%;fill:none;stroke:var(--mint-5);stroke-width:2.4;}
.cloth .garment{width:60px;height:60px;}
.cloth .garment svg{width:100%;height:100%;fill:none;stroke:var(--ink-2);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;}
.cloth .lbl{position:absolute;left:8px;bottom:7px;font-family:var(--font-hand);font-size:16px;color:var(--ink-2);}
.empty{background:#fff;border:1.6px dashed var(--line-2);border-radius:24px;padding:28px 22px;text-align:center;margin-top:16px;}
.empty .ip{width:92px;height:92px;margin:0 auto 10px;}
.empty .ip svg{width:100%;height:100%;fill:none;stroke:var(--mint-4);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;}
.empty .t{font-family:var(--font-hand);font-size:24px;color:var(--ink);}
.empty .d{font-size:11.5px;color:var(--ink-3);margin-top:6px;line-height:1.8;}

/* ===== 社区页 ===== */
.seg{display:flex;background:var(--mint-1);border:1.3px solid var(--line-2);border-radius:16px;padding:4px;margin-bottom:4px;}
.seg .s{flex:1;text-align:center;padding:9px 0;font-size:12.5px;font-weight:700;color:var(--ink-3);border-radius:12px;cursor:pointer;transition:.22s;}
.seg .s.on{background:#fff;color:var(--mint-ink);box-shadow:0 4px 12px rgba(89,150,127,.14);}
.friend-row{display:flex;align-items:center;gap:11px;background:#fff;border:1.4px solid var(--line);border-radius:20px;padding:12px 14px;margin-bottom:11px;box-shadow:var(--shadow-card);}
.friend-row .av{width:46px;height:46px;border-radius:50%;background:var(--mint-2);border:1.3px solid var(--mint-3);display:flex;align-items:center;justify-content:center;font-family:var(--font-hand);font-size:22px;color:var(--mint-ink);}
.friend-row .in{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;}
.friend-row .in .n{font-family:var(--font-hand);font-size:21px;line-height:1.05;color:var(--ink);}
.friend-row .in .d{font-size:10.5px;color:var(--ink-3);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.mini-btn{font-size:11px;font-weight:700;color:var(--mint-ink);border:1.4px solid var(--mint-3);background:#F5FCF9;border-radius:999px;padding:7px 13px;cursor:pointer;flex:0 0 auto;}
.note{font-size:11px;color:var(--ink-3);text-align:center;line-height:1.7;background:var(--mint-1);
  border-radius:14px;padding:10px 14px;margin:14px 0 2px;}

/* ===== 我的页 ===== */
.profile{display:flex;align-items:center;gap:15px;margin-top:6px;}
.profile .ava{width:82px;height:82px;border-radius:50%;border:2.2px solid var(--mint-5);padding:4px;background:#fff;flex:0 0 auto;}
.profile .ava .in{width:100%;height:100%;border-radius:50%;background:linear-gradient(160deg,#EAF8F2,#D6F0E5);display:flex;align-items:center;justify-content:center;font-family:var(--font-hand);font-size:36px;color:var(--mint-ink);}
.profile .nm{font-family:var(--font-hand);font-size:32px;line-height:1;color:var(--ink);}
.profile .sg{font-size:10.5px;color:var(--ink-3);margin-top:6px;letter-spacing:.3px;}
.card-info{background:#fff;border:1.5px solid var(--line-2);border-radius:22px;padding:16px;margin-top:16px;}
.card-info .r{display:flex;padding:9px 4px;border-bottom:1px dashed var(--line);}
.card-info .r:last-child{border-bottom:none;}
.card-info .r .k{width:92px;font-size:11.5px;color:var(--ink-3);flex:0 0 auto;}
.card-info .r .v{font-size:12.5px;color:var(--ink);font-weight:600;flex:1;}
.chips{display:flex;gap:6px;flex-wrap:wrap;}
.chips span{font-size:10px;color:var(--mint-ink);background:var(--mint-1);border:1px solid var(--mint-3);border-radius:999px;padding:3px 9px;font-weight:600;}
.outfits{display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-top:12px;}
.outfits .o{position:relative;height:138px;border-radius:18px;overflow:hidden;border:1.4px solid var(--line-2);
  background-size:cover;background-position:center;cursor:pointer;}
.outfits .o .wm{position:absolute;right:6px;bottom:6px;width:34px;height:34px;opacity:.55;}
.outfits .o .wm svg{width:100%;height:100%;fill:none;stroke:#fff;stroke-width:2;}
.entries{display:flex;flex-direction:column;gap:10px;margin-top:12px;}
.entry{display:flex;align-items:center;gap:12px;background:#fff;border:1.4px solid var(--line);border-radius:18px;padding:14px 16px;cursor:pointer;transition:.2s;}
.entry:active{transform:scale(.985);}
.entry .ic{width:34px;height:34px;border-radius:11px;background:var(--mint-1);display:flex;align-items:center;justify-content:center;flex:0 0 auto;}
.entry .ic svg{width:18px;height:18px;stroke:var(--mint-ink);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}
.entry .tt{flex:1;font-size:13.5px;font-weight:700;color:var(--ink);}
.entry .ar svg{width:16px;height:16px;stroke:var(--ink-4);fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;}
.ip-companion{position:absolute;right:14px;bottom:96px;width:74px;height:74px;opacity:.34;pointer-events:none;z-index:5;}
.ip-companion svg{width:100%;height:100%;fill:none;stroke:var(--mint-5);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;}

/* ===== 引导页跳过链接 ===== */
.skip-link{text-align:center;margin-top:13px;font-size:12px;color:var(--ink-3);cursor:pointer;letter-spacing:.4px;transition:.2s;}
.skip-link:active{transform:scale(.96);}

/* ===== 穿搭详情页 ===== */
.dt-hero{position:relative;height:330px;border-radius:26px;overflow:hidden;background-size:cover;background-position:center;box-shadow:var(--shadow-card);}
.dt-hero .tag{position:absolute;top:12px;left:12px;z-index:2;font-size:10.5px;font-weight:600;color:#fff;
  background:rgba(46,127,104,.72);padding:5px 11px;border-radius:999px;backdrop-filter:blur(4px);}
.dt-hero .veil2{position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(20,40,34,.45));}
.dt-meta{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-top:14px;}
.dt-meta .h-title{font-size:26px;}
.dt-meta .chips{padding-bottom:5px;}
.dt-items{display:flex;flex-direction:column;gap:10px;}
.dt-item{display:flex;align-items:center;gap:12px;background:#fff;border:1.4px solid var(--line);border-radius:18px;padding:12px 14px;}
.dt-item .ic{width:40px;height:40px;border-radius:12px;background:var(--mint-1);display:flex;align-items:center;justify-content:center;flex:0 0 auto;}
.dt-item .ic svg{width:24px;height:24px;fill:none;stroke:var(--mint-ink);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;}
.dt-item .nm{flex:1;min-width:0;}
.dt-item .nm .t1{font-size:13px;font-weight:700;color:var(--ink);}
.dt-item .nm .t2{font-size:9.5px;color:var(--ink-3);margin-top:3px;}
.dt-item .find{font-size:11px;font-weight:700;color:var(--mint-ink);border:1.3px solid var(--mint-3);background:#F5FCF9;border-radius:999px;padding:6px 12px;cursor:pointer;flex:0 0 auto;}
.dt-item .find:active{transform:scale(.94);}
.dt-sims{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.dt-sim{position:relative;height:150px;border-radius:18px;overflow:hidden;background-size:cover;background-position:center;
  border:1.4px solid var(--line-2);cursor:pointer;transition:.2s;}
.dt-sim:active{transform:scale(.97);}
.dt-sim .cn{position:absolute;left:0;right:0;bottom:0;padding:22px 11px 9px;color:#fff;font-size:11px;font-weight:600;
  background:linear-gradient(180deg,transparent,rgba(20,46,38,.66));}

/* ===== 创建搭配页 ===== */
.slot-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.slot{background:#fff;border:1.5px solid var(--line-2);border-radius:20px;padding:14px 12px 12px;text-align:center;cursor:pointer;transition:.22s;}
.slot:active{transform:scale(.97);}
.slot.on,.slot.filled{border-color:var(--mint-4);box-shadow:0 0 0 3px rgba(111,199,168,.14);}
.slot .gi{width:56px;height:56px;margin:0 auto;display:flex;align-items:center;justify-content:center;}
.slot .gi svg{width:100%;height:100%;fill:none;stroke:var(--ink-4);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;}
.slot.filled .gi svg{stroke:var(--mint-ink);}
.slot .k{font-size:10px;color:var(--ink-3);letter-spacing:1px;margin-top:8px;font-weight:600;}
.slot .v{font-family:var(--font-hand);font-size:19px;color:var(--ink-3);margin-top:3px;min-height:23px;line-height:1.15;}
.slot.filled .v{color:var(--mint-ink);}

/* ===== 穿搭记录页 ===== */
.rec{display:flex;align-items:center;gap:13px;background:#fff;border:1.4px solid var(--line);border-radius:20px;
  padding:12px 14px;margin-bottom:12px;box-shadow:var(--shadow-card);}
.rec .th{width:64px;height:64px;border-radius:14px;background-size:cover;background-position:center;
  border:1.3px solid var(--line-2);flex:0 0 auto;}
.rec .in{flex:1;min-width:0;}
.rec .in .t1{font-family:var(--font-hand);font-size:21px;color:var(--ink);line-height:1.1;}
.rec .in .t2{font-size:10.5px;color:var(--ink-3);margin-top:5px;}
.rec .del{width:34px;height:34px;border-radius:50%;border:1.3px solid var(--line-2);background:#fff;
  display:flex;align-items:center;justify-content:center;cursor:pointer;flex:0 0 auto;transition:.2s;}
.rec .del:active{transform:scale(.9);}
.rec .del svg{width:16px;height:16px;stroke:var(--ink-3);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}

/* ===== 发现页快捷入口 ===== */
.quick{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:14px;}
.quick .q{background:#fff;border:1.4px solid var(--line);border-radius:18px;padding:12px 8px 11px;text-align:center;cursor:pointer;transition:.2s;}
.quick .q:active{transform:scale(.95);}
.quick .q svg{width:22px;height:22px;fill:none;stroke:var(--mint-ink);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}
.quick .q .t{font-size:10.5px;font-weight:700;color:var(--ink-2);margin-top:6px;letter-spacing:.4px;}
.wd-btn{margin-top:14px;height:50px;border-radius:16px;border:1.6px solid var(--mint-3);
  background:linear-gradient(90deg,#F2FBF7,#E7F6EF);color:var(--mint-ink);font-family:var(--font-sans);
  font-size:13.5px;font-weight:700;letter-spacing:.5px;cursor:pointer;display:flex;align-items:center;
  justify-content:center;gap:8px;width:100%;transition:.2s;}
.wd-btn:active{transform:scale(.98);}
.wd-btn svg{width:18px;height:18px;fill:none;stroke:var(--mint-ink);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;}
input.box{width:100%;font-family:var(--font-sans);border:1.4px solid var(--line-2);outline:none;color:var(--ink);background:#fff;}
input.box::placeholder{color:var(--ink-4);}

/* ===== 单品录入页 ===== */
#s-entry{background:#fff;}
.entry-body{flex:1;display:flex;flex-direction:column;padding:56px 24px 24px;}
.upload{height:212px;border-radius:24px;border:1.7px dashed var(--mint-3);background:linear-gradient(180deg,#F6FDFA,#EDF8F3);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;cursor:pointer;}
.upload svg{width:40px;height:40px;stroke:var(--mint-5);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}
.upload .t{font-family:var(--font-hand);font-size:24px;color:var(--mint-ink);}
.upload .d{font-size:11px;color:var(--ink-3);}
.field{margin-top:16px;}
.field .k{font-size:11.5px;color:var(--ink-3);margin-bottom:7px;letter-spacing:.3px;}
.field .box{display:flex;align-items:center;height:46px;border-radius:14px;border:1.4px solid var(--line-2);background:#fff;padding:0 14px;font-size:13px;color:var(--ink);}
.cat-pick{display:flex;gap:8px;flex-wrap:wrap;}
.cat-pick span{font-size:11.5px;color:var(--ink-3);border:1.3px solid var(--line-2);border-radius:999px;padding:7px 14px;cursor:pointer;font-weight:600;}
.cat-pick span.on{background:var(--mint-5);border-color:var(--mint-5);color:#fff;}

/* ===== 浮层：Toast / Dialog ===== */
.toast{position:fixed;left:50%;bottom:46px;transform:translate(-50%,20px);z-index:900;opacity:0;pointer-events:none;
  background:rgba(46,127,104,.94);color:#fff;font-size:12.5px;font-weight:600;padding:11px 20px;border-radius:999px;
  letter-spacing:.4px;box-shadow:0 10px 26px rgba(46,127,104,.35);transition:.3s;max-width:340px;text-align:center;}
.toast.show{opacity:1;transform:translate(-50%,0);}
.mask{position:absolute;inset:0;z-index:80;background:rgba(30,58,48,.34);backdrop-filter:blur(3px);display:none;
  align-items:center;justify-content:center;padding:26px;}
.mask.show{display:flex;animation:fade .25s ease;}
@keyframes fade{from{opacity:0}to{opacity:1}}
.dialog{width:100%;background:#fff;border-radius:26px;padding:26px 22px 20px;text-align:center;
  animation:pop-in .32s cubic-bezier(.2,1.2,.3,1);}
@keyframes pop-in{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}
.dialog .ip{width:76px;height:76px;margin:0 auto 12px;}
.dialog .ip svg{width:100%;height:100%;fill:none;stroke:var(--mint-4);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;}
.dialog .t{font-family:var(--font-hand);font-size:27px;color:var(--ink);}
.dialog .d{font-size:11.5px;color:var(--ink-3);line-height:1.8;margin-top:9px;}
.dialog .btns{display:flex;gap:10px;margin-top:20px;}
.dialog .btns button{flex:1;height:46px;border-radius:15px;border:none;font-size:13px;font-weight:700;cursor:pointer;letter-spacing:.5px;}
.dialog .btns .no{background:var(--mint-1);color:var(--ink-2);}
.dialog .btns .yes{background:var(--mint-5);color:#fff;box-shadow:0 8px 20px rgba(111,199,168,.35);}

.caption{margin-top:20px;font-size:12px;letter-spacing:2.4px;color:var(--ink-3);font-weight:600;text-transform:uppercase;}
@media(max-width:460px){
  body{padding:16px 8px 40px;}
  .phone{width:100%;max-width:392px;height:auto;aspect-ratio:392/812;border-radius:44px;padding:9px;}
}
````

## js/app.js

````js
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
````

## js/bootstrap.js

````js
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
````

## js/core.js

````js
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
````

## js/start.js

````js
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
````

## assets/texture-7d233b33.svg

````svg
<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><polyline points='20 6 9 17 4 12'/></svg>
````

## assets/texture-7f36c53a.svg

````svg
<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='160' height='160' filter='url(#n)' opacity='.4'/></svg>
````

## assets/texture-b2f28251.svg

````svg
<svg xmlns='http://www.w3.org/2000/svg' width='40' height='6' viewBox='0 0 40 6'><path d='M0 3 q5 -3 10 0 t10 0 t10 0 t10 0' fill='none' stroke='#6FC7A8' stroke-width='2' stroke-linecap='round'/></svg>
````
