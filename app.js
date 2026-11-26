const area=document.getElementById('window-area');
const start=document.getElementById('start-menu');
const startBtn=document.getElementById('start-button');
const filesKey='cloudwin-files-v1';
const initialFiles=[
 {name:'المستندات',kind:'folder',items:[]},
 {name:'الصور',kind:'folder',items:[]},
 {name:'ملاحظاتي.txt',kind:'file',content:'مرحباً بك في CloudWin 11.'},
 {name:'معلومات النظام.txt',kind:'file',content:'هذه نسخة واجهة تجريبية تعمل محلياً على جهازك.'}
];
function getFiles(){try{return JSON.parse(localStorage.getItem(filesKey))||initialFiles}catch{return initialFiles}}
function saveFiles(v){localStorage.setItem(filesKey,JSON.stringify(v))}
function openWindow(title,body){
 area.innerHTML=`<article class="win"><header class="win-head"><span>${title}</span><button id="close-win" aria-label="إغلاق">✕</button></header><div class="win-body">${body}</div></article>`;
 document.getElementById('close-win').onclick=()=>area.innerHTML='';
 start.classList.add('hidden');
}
function openApp(app){
 if(app==='files'){
  const rows=getFiles().map((f,i)=>`<div class="file-row"><span>${f.kind==='folder'?'📁':'📄'}</span><span>${escapeHtml(f.name)}</span><button data-file="${i}">فتح</button></div>`).join('');
  openWindow('📁 مستكشف الملفات',`<p class="muted">هذا تخزين محلي تجريبي داخل المتصفح، وليس ملفات Windows حقيقية.</p><div>${rows}</div><button class="primary" id="new-note">＋ إنشاء ملف نصي</button>`);
  document.querySelectorAll('[data-file]').forEach(b=>b.onclick=()=>{const f=getFiles()[+b.dataset.file];openWindow('📄 '+escapeHtml(f.name),`<p>${escapeHtml(f.content||'مجلد تجريبي فارغ')}</p><button class="primary" id="back-files">رجوع</button>`);document.getElementById('back-files').onclick=()=>openApp('files')});
  document.getElementById('new-note').onclick=()=>{const n=prompt('اسم الملف؟','ملف جديد.txt');if(n){const fs=getFiles();fs.push({name:n,kind:'file',content:'ملف جديد'});saveFiles(fs);openApp('files')}};
 } else if(app==='browser'){
  openWindow('🌐 المتصفح',`<div class="browser-bar"><input id="url" class="browser-input" value="https://www.google.com" inputmode="url"><button class="primary" id="go">انتقال</button></div><p class="muted">افتح المواقع في تبويب Safari جديد. بعض المواقع تمنع العرض داخل التطبيقات.</p><div class="quick-grid"><button class="tile" data-url="https://www.google.com">🔎 <b>Google</b><span>بحث الويب</span></button><button class="tile" data-url="https://www.youtube.com">▶️ <b>YouTube</b><span>الفيديو</span></button><button class="tile" data-url="https://store.steampowered.com">🎮 <b>Steam</b><span>متجر الألعاب</span></button><button class="tile" data-url="https://www.wikipedia.org">📚 <b>Wikipedia</b><span>المعرفة</span></button></div>`);
  const go=()=>{let v=document.getElementById('url').value.trim();if(!/^https?:\/\//i.test(v))v='https://'+v;window.open(v,'_blank','noopener')};
  document.getElementById('go').onclick=go;document.getElementById('url').addEventListener('keydown',e=>{if(e.key==='Enter')go()});
  document.querySelectorAll('[data-url]').forEach(b=>b.onclick=()=>window.open(b.dataset.url,'_blank','noopener'));
 } else if(app==='store'){
  openWindow('🛍️ التطبيقات',`<p class="muted">كتالوج أولي للاختصارات. تثبيت برامج Windows غير متاح من هذه الواجهة وحدها.</p><div class="quick-grid"><button class="tile" data-url="https://www.microsoft.com/store"><b>🪟 Microsoft Store</b><span>متجر Microsoft</span></button><button class="tile" data-url="https://store.steampowered.com"><b>🎮 Steam</b><span>ألعاب الكمبيوتر</span></button><button class="tile" data-url="https://www.mozilla.org/firefox/"><b>🦊 Firefox</b><span>متصفح</span></button><button class="tile" data-url="https://www.vscode.dev"><b>⌨️ VS Code Web</b><span>محرر برمجة عبر الويب</span></button></div>`);
  document.querySelectorAll('[data-url]').forEach(b=>b.onclick=()=>window.open(b.dataset.url,'_blank','noopener'));
 } else if(app==='settings'){
  openWindow('⚙️ الإعدادات',`<div class="quick-grid"><div class="tile"><b>🌐 اللغة</b><span>العربية</span></div><div class="tile"><b>🎨 المظهر</b><span>واجهة فاتحة</span></div><div class="tile"><b>📱 الجهاز</b><span>${escapeHtml(navigator.userAgent.slice(0,75))}</span></div><div class="tile"><b>💾 التخزين</b><span>${(new Blob([localStorage.getItem(filesKey)||'']).size/1024).toFixed(1)} KB مستخدمة</span></div></div><p class="muted">الإعدادات هنا تخص واجهة CloudWin فقط.</p>`);
 } else {
  openWindow('🖥️ حول CloudWin 11',`<h2>CloudWin 11</h2><p>واجهة تجريبية مستوحاة من Windows 11 ومهيأة لشاشة iPhone.</p><div class="notice"><b>حالة الإصدار:</b> الواجهة تعمل محلياً. لم يتم ربط خادم Windows سحابي بعد؛ لذلك لا يمكن حالياً تشغيل ملفات EXE أو ألعاب PC من هذه النسخة.</div><p class="muted">الإصدار 0.1.0 · PWA · iOS Safari</p>`);
 }
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openApp(b.dataset.open)));
startBtn.onclick=()=>start.classList.toggle('hidden');
document.getElementById('task-search').onclick=()=>{start.classList.remove('hidden');document.getElementById('app-search').focus()};
document.getElementById('app-search').addEventListener('input',e=>{const q=e.target.value.trim();document.querySelectorAll('.pinned button').forEach(b=>b.style.display=b.textContent.includes(q)?'block':'none')});
document.getElementById('power-button').onclick=()=>{start.classList.add('hidden');area.innerHTML='';};
function tick(){document.getElementById('clock').textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit'}).format(new Date())}
tick();setInterval(tick,15000);
if('serviceWorker' in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./service-worker.js').catch(()=>{});
