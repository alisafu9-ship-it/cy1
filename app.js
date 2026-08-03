const topics = window.CYBER_TOPICS || [];
const glossary = window.CYBER_GLOSSARY || [];
const content = document.getElementById('content');
const globalSearch = document.getElementById('globalSearch');
const searchResults = document.getElementById('searchResults');
const quickModal = document.getElementById('quickModal');
const state = {
  view: 'dashboard', category: 'all',
  favorites: JSON.parse(localStorage.getItem('cyber-favorites') || '[]'),
  progress: JSON.parse(localStorage.getItem('cyber-progress') || '{}'),
  notes: JSON.parse(localStorage.getItem('cyber-notes') || '{}')
};
const statusLabels = {not_started:'لم أبدأ',read:'قرأت الدرس',understood:'فهمت الأساس',lab:'طبّقت مختبراً',review:'يحتاج مراجعة',mastered:'تم إتقانه'};

function saveState(){
  localStorage.setItem('cyber-favorites', JSON.stringify(state.favorites));
  localStorage.setItem('cyber-progress', JSON.stringify(state.progress));
  localStorage.setItem('cyber-notes', JSON.stringify(state.notes));
}
function esc(s=''){return String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));}
function normalize(s=''){return s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^a-z0-9\u0600-\u06ff]+/g,' ').trim();}
function topicText(t){return normalize([t.title,t.titleAr,t.category,t.categoryAr,t.summary,t.tags.join(' '),t.terms.flat().join(' '),t.tools.map(x=>x.name).join(' ')].join(' '));}
function getProgressPercent(){
  const weights={not_started:0,read:25,understood:50,lab:75,review:55,mastered:100};
  if(!topics.length)return 0;
  return Math.round(topics.reduce((s,t)=>s+(weights[state.progress[t.id]||'not_started']),0)/topics.length);
}
function setActiveNav(view){document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===view));}
function renderCategoryNav(){
  const counts={}; topics.forEach(t=>counts[t.categoryAr]=(counts[t.categoryAr]||0)+1);
  const wrap=document.getElementById('categoryNav');
  wrap.innerHTML=`<button class="category-btn ${state.category==='all'?'active':''}" data-category="all"><span>الكل</span><small>${topics.length}</small></button>`+
    Object.entries(counts).map(([c,n])=>`<button class="category-btn ${state.category===c?'active':''}" data-category="${esc(c)}"><span>${esc(c)}</span><small>${n}</small></button>`).join('');
}
function card(t){
  const fav=state.favorites.includes(t.id), st=state.progress[t.id]||'not_started';
  return `<article class="topic-card" data-topic="${t.id}">
    <div class="cat">${esc(t.categoryAr)}</div><h4>${esc(t.titleAr)}</h4><div class="en">${esc(t.title)}</div>
    <p>${esc(t.quick.definition.slice(0,125))}${t.quick.definition.length>125?'…':''}</p>
    <div class="card-footer"><span class="level">${esc(t.level)} · ${esc(statusLabels[st])}</span><button class="favorite-btn ${fav?'on':''}" data-favorite="${t.id}" aria-label="المفضلة">★</button></div>
  </article>`;
}
function renderDashboard(){
  state.view='dashboard'; setActiveNav('dashboard');
  const pct=getProgressPercent(), mastered=topics.filter(t=>state.progress[t.id]==='mastered').length;
  content.innerHTML=`
    <section class="hero"><div><span class="eyebrow">WEB1 KNOWLEDGE BASE</span><h2>كل ما درسته بمكان واحد، مرتب وسهل البحث</h2><p>شرح عربي مبسط، المصطلح الإنجليزي بجانبه، معلومة سريعة، المصادر، الأدوات، الملاحظات والتقدم.</p><div class="hero-actions"><button class="btn primary" data-go="topics">ابدأ المراجعة</button><button class="btn" data-go="quick">افتح معلومة سريعة</button></div></div>
      <div class="hero-panel"><div>نسبة التقدم العامة</div><div class="progress-ring" style="--progress:${pct}%"><span>${pct}%</span></div><small>تتغير النسبة حسب حالة كل موضوع.</small></div></section>
    <section class="stats-grid"><div class="stat-card"><b>${topics.length}</b><span>موضوع مرتب</span></div><div class="stat-card"><b>${mastered}</b><span>موضوع متقن</span></div><div class="stat-card"><b>${state.favorites.length}</b><span>في المفضلة</span></div><div class="stat-card"><b>${topics.reduce((s,t)=>s+t.tools.length,0)}</b><span>بطاقة أداة</span></div></section>
    <section class="quick-box"><div class="section-head"><div><h3>⚡ معلومة سريعة</h3><p>محرك مختصر مستقل عن البحث الأساسي</p></div></div><div class="quick-search"><input id="dashboardQuickInput" placeholder="مثلاً: XSS، IDOR، JWT، CORS..."><button class="btn primary" id="dashboardQuickBtn">ابحث</button></div><div id="dashboardQuickOutput" class="quick-output"></div></section>
    <div class="section-head"><div><h3>تابع من مواضيع Web1</h3><p>المواضيع الأولى حسب الترتيب</p></div><button class="btn" data-go="topics">عرض الكل</button></div><section class="cards-grid">${topics.slice(0,6).map(card).join('')}</section>`;
  bindCommon();
  const qBtn=document.getElementById('dashboardQuickBtn'); if(qBtn)qBtn.onclick=()=>renderQuickResult(document.getElementById('dashboardQuickInput').value,'dashboardQuickOutput');
  document.getElementById('dashboardQuickInput')?.addEventListener('keydown',e=>{if(e.key==='Enter')qBtn.click()});
}
function renderTopics(filter=''){
  state.view='topics'; setActiveNav('topics');
  let arr=topics.filter(t=>state.category==='all'||t.categoryAr===state.category);
  if(filter){const q=normalize(filter);arr=arr.filter(t=>topicText(t).includes(q));}
  const cats=['all',...new Set(topics.map(t=>t.categoryAr))];
  content.innerHTML=`<div class="page-title"><h2>كل مواضيع Web1</h2><p>افتح أي موضوع لتشاهد الشرح الكامل والمصطلحات والمصادر والأدوات في آخر الصفحة.</p></div>
  <div class="filter-bar">${cats.map(c=>`<button class="filter-chip ${state.category===c?'active':''}" data-filter-cat="${esc(c)}">${c==='all'?'الكل':esc(c)}</button>`).join('')}</div>
  ${arr.length?`<section class="cards-grid">${arr.sort((a,b)=>a.order-b.order).map(card).join('')}</section>`:'<div class="empty-state">ما لقيت نتائج مطابقة.</div>'}`;
  bindCommon(); document.querySelectorAll('[data-filter-cat]').forEach(b=>b.onclick=()=>{state.category=b.dataset.filterCat;renderCategoryNav();renderTopics(filter)});
}
function renderQuick(){
  state.view='quick';setActiveNav('quick');
  content.innerHTML=`<div class="page-title"><h2>⚡ معلومة سريعة</h2><p>اكتب اسم الثغرة بالعربي أو الإنجليزي أو الاختصار لتحصل على خلاصة مباشرة.</p></div>
  <section class="quick-box"><div class="quick-search"><input id="quickInput" autofocus placeholder="SQLi، حقن SQL، XSS، SSRF، جلسة..."><button id="quickBtn" class="btn primary">اعرض الملخص</button></div><div id="quickOutput" class="quick-output"></div></section>
  <div class="section-head"><div><h3>أمثلة جاهزة</h3><p>اضغط على أي بطاقة</p></div></div><section class="cards-grid">${topics.slice().sort(()=>.5-Math.random()).slice(0,6).map(card).join('')}</section>`;
  bindCommon(); const b=document.getElementById('quickBtn');b.onclick=()=>renderQuickResult(document.getElementById('quickInput').value,'quickOutput');document.getElementById('quickInput').onkeydown=e=>{if(e.key==='Enter')b.click()};
}
function findTopic(query){
  const q=normalize(query); if(!q)return null;
  const aliases={sqli:'sqli','sql injection':'sqli','حقن sql':'sqli',xss:'xss',idor:'access-control',bola:'access-control',jwt:'api-security',cors:'misconfig',cmdi:'command-injection',xxe:'xxe',lfi:'file-inclusion',rfi:'file-inclusion',ssrf:'api-security',http:'http-basics',https:'http-basics',recon:'recon',ffuf:'endpoint-discovery'};
  if(aliases[q])return topics.find(t=>t.id===aliases[q]);
  return topics.map(t=>({t,score:(topicText(t).includes(q)?10:0)+(normalize(t.title).includes(q)||normalize(t.titleAr).includes(q)?20:0)+t.tags.filter(x=>normalize(x).includes(q)).length*5})).sort((a,b)=>b.score-a.score)[0]?.score?topics.map(t=>({t,score:(topicText(t).includes(q)?10:0)+(normalize(t.title).includes(q)||normalize(t.titleAr).includes(q)?20:0)+t.tags.filter(x=>normalize(x).includes(q)).length*5})).sort((a,b)=>b.score-a.score)[0].t:null;
}
function quickHtml(t){return `<div class="quick-card"><div class="cat">${esc(t.categoryAr)}</div><h4>${esc(t.titleAr)} <small>— ${esc(t.title)}</small></h4><div class="quick-row"><b>التعريف</b><span>${esc(t.quick.definition)}</span></div><div class="quick-row"><b>الخطر</b><span>${esc(t.quick.risk)}</span></div><div class="quick-row"><b>للحفظ</b><span>${esc(t.quick.remember)}</span></div><button class="btn primary" data-topic="${t.id}">افتح الشرح الكامل</button></div>`;}
function renderQuickResult(query,targetId){const target=document.getElementById(targetId),t=findTopic(query);target.innerHTML=t?quickHtml(t):'<div class="empty-state">ما لقيت الموضوع. جرّب الاسم أو الاختصار بالإنجليزي.</div>';bindCommon();}
function renderGlossary(){
  state.view='glossary';setActiveNav('glossary');
  content.innerHTML=`<div class="page-title"><h2>قاموس المصطلحات</h2><p>المصطلح بالإنجليزي ومعناه العملي بالعربي.</p></div><div class="quick-search"><input id="glossarySearch" placeholder="ابحث داخل المصطلحات..."></div><section id="glossaryGrid" class="glossary-grid" style="margin-top:15px">${glossary.map(g=>`<div class="glossary-item"><b>${esc(g[0])}</b><span>${esc(g[1])}</span></div>`).join('')}</section>`;
  document.getElementById('glossarySearch').oninput=e=>{const q=normalize(e.target.value);document.getElementById('glossaryGrid').innerHTML=glossary.filter(g=>normalize(g.join(' ')).includes(q)).map(g=>`<div class="glossary-item"><b>${esc(g[0])}</b><span>${esc(g[1])}</span></div>`).join('')||'<div class="empty-state">لا توجد نتيجة.</div>'};
}
function renderFavorites(){state.view='favorites';setActiveNav('favorites');const arr=topics.filter(t=>state.favorites.includes(t.id));content.innerHTML=`<div class="page-title"><h2>المفضلة</h2><p>المواضيع التي تريد الرجوع إليها بسرعة.</p></div>${arr.length?`<section class="cards-grid">${arr.map(card).join('')}</section>`:'<div class="empty-state">ما أضفت أي موضوع للمفضلة بعد.</div>'}`;bindCommon();}
function renderReview(){
  state.view='review';setActiveNav('review');
  content.innerHTML=`<div class="page-title"><h2>المراجعة والتقدم</h2><p>حدد حالة كل موضوع، والموقع يحسب تقدمك ويحفظه على جهازك.</p></div><div class="stat-card" style="margin-bottom:15px"><b>${getProgressPercent()}%</b><span>التقدم العام</span></div><div class="article-section"><table class="progress-table"><thead><tr><th>الموضوع</th><th>التصنيف</th><th>الحالة</th><th></th></tr></thead><tbody>${topics.map(t=>`<tr><td>${esc(t.titleAr)}</td><td>${esc(t.categoryAr)}</td><td>${statusSelect(t.id)}</td><td><button class="btn" data-topic="${t.id}">فتح</button></td></tr>`).join('')}</tbody></table></div>`;
  bindCommon();bindStatusSelects();
}
function statusSelect(id){const cur=state.progress[id]||'not_started';return `<select class="status-select" data-status-topic="${id}">${Object.entries(statusLabels).map(([v,l])=>`<option value="${v}" ${v===cur?'selected':''}>${l}</option>`).join('')}</select>`;}
function bindStatusSelects(){document.querySelectorAll('[data-status-topic]').forEach(s=>s.onchange=()=>{state.progress[s.dataset.statusTopic]=s.value;saveState();if(state.view==='review')renderReview()});}
function renderTopic(id){
  const t=topics.find(x=>x.id===id);if(!t)return;
  state.view='topic';setActiveNav('topics');
  const fav=state.favorites.includes(t.id); const qs=makeQuiz(t);
  content.innerHTML=`<article class="topic-view"><header class="topic-header"><div class="topic-meta"><span>${esc(t.categoryAr)}</span><span>•</span><span>${esc(t.level)}</span><span>•</span><span>${t.sections.length} أقسام</span></div><h2>${esc(t.titleAr)}</h2><div class="subtitle">${esc(t.title)}</div><p>${esc(t.summary)}</p><div class="topic-actions"><button class="btn ${fav?'primary':''}" data-favorite="${t.id}">★ ${fav?'محفوظ بالمفضلة':'أضف للمفضلة'}</button>${statusSelect(t.id)}<button class="btn" onclick="window.print()">طباعة / PDF</button><button class="btn" data-quick-topic="${t.id}">⚡ معلومة سريعة</button></div></header>
  <div class="topic-layout"><div class="article">
    <section class="article-section"><h3>الخلاصة</h3><p>${esc(t.quick.definition)}</p><div class="callout warning"><b>للحفظ:</b> ${esc(t.quick.remember)}</div></section>
    ${t.prerequisites.length?`<section class="article-section"><h3>المتطلبات السابقة — Prerequisites</h3>${t.prerequisites.map(pid=>{const p=topics.find(x=>x.id===pid);return p?`<button class="btn" data-topic="${p.id}">${esc(p.titleAr)}</button>`:''}).join(' ')}</section>`:''}
    ${t.sections.map((s,i)=>`<section id="sec-${i}" class="article-section"><h3>${s.heading}</h3><div>${s.body}</div></section>`).join('')}
    <section id="terms" class="article-section"><h3>المصطلحات — Terminology</h3><table class="terms-table"><tbody>${t.terms.map(x=>`<tr><td>${esc(x[0])}</td><td>${esc(x[1])}</td></tr>`).join('')}</tbody></table></section>
    <section id="resources" class="article-section"><h3>المواقع والمراجع المفيدة</h3>${t.resources.map(r=>`<div class="resource-card"><b>${esc(r.name)}</b><p>${esc(r.use)}</p><a href="${esc(r.url)}" target="_blank" rel="noopener">فتح الموقع الرسمي ↗</a></div>`).join('')}</section>
    <section id="notes" class="article-section notes-box"><h3>ملاحظاتي الشخصية</h3><textarea id="topicNotes" placeholder="اكتب ملاحظتك، الشي يلي قاله الأستاذ، الخطأ يلي واجهك بالمختبر...">${esc(state.notes[t.id]||'')}</textarea><button class="btn primary" id="saveNotes">حفظ الملاحظة</button></section>
    <section id="quiz" class="article-section quiz-section"><h3>اختبر نفسك</h3>${qs.map(q=>`<div class="quiz-question"><b>${esc(q.q)}</b><div class="quiz-answer">${esc(q.a)}</div><button class="btn quiz-toggle">إظهار الجواب</button></div>`).join('')}</section>
    <section id="tools" class="article-section"><h3>الأدوات الجاهزة المرتبطة بالموضوع</h3><div class="callout warning">افهم الطريقة اليدوية أولاً. استخدم الأدوات فقط داخل مختبر أو نظام لديك إذن صريح لاختباره.</div>${t.tools.map(x=>`<div class="tool-card"><b>${esc(x.name)}</b> <span class="tool-type">${esc(x.type)}</span><p>${esc(x.use)}</p><a href="${esc(x.url)}" target="_blank" rel="noopener">المصدر الرسمي ↗</a></div>`).join('')}</section>
    </div><aside class="toc"><b>محتويات الدرس</b>${t.sections.map((s,i)=>`<a href="#sec-${i}">${esc(s.heading)}</a>`).join('')}<a href="#terms">المصطلحات</a><a href="#resources">المراجع</a><a href="#notes">ملاحظاتي</a><a href="#quiz">الاختبار</a><a href="#tools">الأدوات</a></aside></div></article>`;
  bindCommon();bindStatusSelects();
  document.getElementById('saveNotes').onclick=()=>{state.notes[t.id]=document.getElementById('topicNotes').value;saveState();document.getElementById('saveNotes').textContent='تم الحفظ ✓';setTimeout(()=>document.getElementById('saveNotes').textContent='حفظ الملاحظة',1200)};
  document.querySelectorAll('.quiz-toggle').forEach(b=>b.onclick=()=>{b.parentElement.classList.toggle('open');b.textContent=b.parentElement.classList.contains('open')?'إخفاء الجواب':'إظهار الجواب'});
}
function makeQuiz(t){return [
  {q:`اشرح ${t.titleAr} بجملة واحدة.`,a:t.quick.definition},
  {q:'ما أهم خطر أو تأثير مرتبط بالموضوع؟',a:t.quick.risk},
  {q:'ما الجملة السريعة التي تساعدك على تذكره؟',a:t.quick.remember},
  {q:'ما أول أداة يدوية مناسبة للمراجعة؟',a:t.tools[0]?.name||'التحليل اليدوي'}
];}
function showQuickModal(id){const t=topics.find(x=>x.id===id);if(!t)return;document.getElementById('quickModalContent').innerHTML=quickHtml(t);quickModal.classList.remove('hidden');bindCommon();}
function bindCommon(){
  document.querySelectorAll('[data-topic]').forEach(el=>el.onclick=e=>{if(e.target.closest('[data-favorite]'))return;renderTopic(el.dataset.topic);window.scrollTo(0,0)});
  document.querySelectorAll('[data-favorite]').forEach(b=>b.onclick=e=>{e.stopPropagation();const id=b.dataset.favorite;state.favorites=state.favorites.includes(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id];saveState();if(state.view==='topic')renderTopic(id);else if(state.view==='favorites')renderFavorites();else if(state.view==='topics')renderTopics();else renderDashboard()});
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>navigate(b.dataset.go));
  document.querySelectorAll('[data-quick-topic]').forEach(b=>b.onclick=()=>showQuickModal(b.dataset.quickTopic));
}
function navigate(view){state.category='all';renderCategoryNav();({dashboard:renderDashboard,topics:()=>renderTopics(),quick:renderQuick,glossary:renderGlossary,favorites:renderFavorites,review:renderReview}[view]||renderDashboard)();window.scrollTo(0,0);}
function searchGlobal(q){
  const n=normalize(q);if(!n){searchResults.classList.add('hidden');return;}
  const arr=topics.filter(t=>topicText(t).includes(n)).slice(0,8);
  searchResults.innerHTML=arr.length?arr.map(t=>`<button class="search-result" data-topic="${t.id}"><b>${esc(t.titleAr)}</b><small>${esc(t.title)} · ${esc(t.categoryAr)}</small></button>`).join(''):'<div class="empty-state" style="padding:20px">لا توجد نتائج</div>';
  searchResults.classList.remove('hidden');bindCommon();
}
function exportData(){
  const blob=new Blob([JSON.stringify({version:1,exportedAt:new Date().toISOString(),favorites:state.favorites,progress:state.progress,notes:state.notes},null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='cyberstudy-backup.json';a.click();URL.revokeObjectURL(a.href);
}
function importData(file){const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);state.favorites=d.favorites||[];state.progress=d.progress||{};state.notes=d.notes||{};saveState();renderDashboard();alert('تم استيراد النسخة الاحتياطية.')}catch{alert('الملف غير صالح.')}};r.readAsText(file);}

document.querySelectorAll('.nav-item').forEach(b=>b.onclick=()=>navigate(b.dataset.view));
document.getElementById('categoryNav').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;state.category=b.dataset.category;renderCategoryNav();renderTopics();});
globalSearch.addEventListener('input',e=>searchGlobal(e.target.value));globalSearch.addEventListener('keydown',e=>{if(e.key==='Enter'){const t=findTopic(e.target.value);if(t){renderTopic(t.id);searchResults.classList.add('hidden')}}});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();globalSearch.focus()}if(e.key==='Escape'){searchResults.classList.add('hidden');quickModal.classList.add('hidden')}});
document.addEventListener('click',e=>{if(!e.target.closest('.global-search-wrap'))searchResults.classList.add('hidden');if(e.target.matches('[data-close-modal]')||e.target===quickModal)quickModal.classList.add('hidden')});
document.getElementById('randomBtn').onclick=()=>showQuickModal(topics[Math.floor(Math.random()*topics.length)].id);
document.getElementById('backupBtn').onclick=()=>{if(confirm('موافق: تنزيل نسخة احتياطية. إلغاء: استيراد نسخة موجودة.'))exportData();else document.getElementById('importInput').click()};
document.getElementById('importInput').onchange=e=>e.target.files[0]&&importData(e.target.files[0]);
const sidebar=document.getElementById('sidebar');document.getElementById('menuBtn').onclick=()=>sidebar.classList.add('open');document.getElementById('sidebarClose').onclick=()=>sidebar.classList.remove('open');
renderCategoryNav();renderDashboard();
