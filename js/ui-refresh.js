
(function(){
  const s = document.querySelector('aside.side');
  if(s && !document.querySelector('.sidebar-tip')){
    const tip = document.createElement('div');
    tip.className='sidebar-tip';
    tip.innerHTML='<b>ඉක්මන් උපදෙස්</b>පාඩමක් තෝරලා “කෙටි සටහන්”, “සූත්‍ර”, “Practical”, “Quiz” tab වලින් ඉගෙන ගන්න.';
    s.appendChild(tip);
  }
  const labels=[['a[data-h="#dash"] .lbl','මුල් පිටුව'],['a[href="#all"] .lbl','සියලු පාඩම්'],['a[data-h="#labs"] .lbl','අතථ්‍ය විද්‍යාගාරය'],['a[data-h="#formulas"] .lbl','සූත්‍ර එකතුව'],['a[data-h="#mcq"] .lbl','MCQ පුහුණුව'],['a[data-h="#progress"] .lbl','අධ්‍යයන ප්‍රගතිය'],['a[data-h="#settings"] .lbl','සැකසුම්']];
  labels.forEach(([sel,txt])=>{const el=document.querySelector(sel);if(el)el.textContent=txt});
})();

function renderLessonCard(l){
  const done = completed.includes(l.n);
  const score = scores['L'+l.n];
  return `<a class="lesson-card" href="#lesson/${l.n}">
    <div class="num-badge">${pad(l.n)}</div>
    <div class="lesson-art">${diagram(l.labs[0],dd(l))}</div>
    <h3>${l.t}</h3>
    <p>${l.sections.length} උප කොටස් · ${l.f.length} සූත්‍ර · ${l.labs.length} practicals</p>
    <div class="mini-row">
      <span>${done?'අවසන් කර ඇත':recent.includes(l.n)?'අධ්‍යයනය කරමින්':'තව අරඹා නැත'}</span>
      ${score!=null?`<span>Quiz ${score}%</span>`:''}
    </div>
    <div class="open-link">පාඩම අරින්න →</div>
  </a>`;
}

function chooseClearLab(k){activeLab=k;labsView();if(innerWidth<1000)$('lab').scrollIntoView({block:'start',behavior:'smooth'});}
function filterClearLabs(q){let count=0;document.querySelectorAll('.practical-grid .practical-card').forEach(b=>{b.hidden=!b.textContent.toLowerCase().includes(q.toLowerCase().trim());if(!b.hidden)count++});$('emptyLabs').hidden=!!count;}
const superHome = home;
home = function(){
  current=0;
  const next = recent.find(n=>!completed.includes(n)) || ([1,2,3,4,5,6,7].find(n=>!completed.includes(n))) || 1;
  const nextLesson = lessons[next-1];
  const p = pct();
  const stat=Object.values(scores), avg=stat.length?Math.round(stat.reduce((a,b)=>a+b,0)/stat.length):0;
  const dayCount=Object.keys(records).filter(k=>records[k].length).length;
  let streak=0,d=new Date();while(days.includes(d.toLocaleDateString('en-CA'))){streak++;d.setDate(d.getDate()-1)}
  $('main').innerHTML = `
  <section class="hero clean-ui"><div class="grid-bg"></div>
    <div class="tag">SFT LEARNING LAB · CLEAR UI</div>
    <h1>තාක්ෂණවේදය සඳහා විද්‍යාව</h1>
    <p>සියලු පාඩම්, practicals, MCQ, සූත්‍ර හා videos — පාඩමෙන් පාඩමට ලේසියෙන් බලාගන්න පුළුවන් විදිහට සකස් කළ offline platform එකක්.</p>
    <div class="quick-pills"><span>සිංහල Medium</span><span>${lessons.length} පාඩම්</span><span>${Object.keys(lab).length} Practicals</span><span>${totalQ} MCQ</span></div>
    <div class="hero-actions"><a class="btn pri" href="#lesson/${next}">${ic('play',16)} ${pad(next)} · ${nextLesson.t}</a><a class="btn" href="#labs">${ic('flask',16)} practicals බලන්න</a><a class="btn" href="#videos">▷ සිංහල videos</a></div>
    <div class="hero-meta">කෙටි සටහන් කියවන්න. සූත්‍ර පුහුණු වන්න. ඔබේ ප්‍රගතිය සුරකින්න.</div>
  </section>

  <div class="workspace">
    <div class="card"><div class="tag">මුළු ප්‍රගතිය</div><div class="bigvalue">${p}%</div><small>${completed.length} / ${lessons.length} පාඩම් අවසන්</small></div>
    <div class="card"><div class="tag">Practical progress</div><div class="bigvalue">${dayCount}</div><small>සුරැකි practical observations</small></div>
    <div class="card"><div class="tag">Quiz average</div><div class="bigvalue">${avg}%</div><small>හොඳම marks සාමාන්‍යය</small></div>
    <div class="card"><div class="tag">Study streak</div><div class="bigvalue">${streak}</div><small>දින</small></div>
  </div>

  <div class="quick-grid">
    <div class="card">
      <div class="section-head"><div><h2>පාඩම් එකතුව</h2><p>කෙටි සටහන්, සූත්‍ර, practicals සහ quiz</p></div><a class="btn" href="#all">සියල්ල බලන්න</a></div>
      <div class="lesson-rail">${lessons.map(renderLessonCard).join('')}</div>
    </div>
    <div class="card">
      <div class="section-head"><div><h2>ඉක්මන් ප්‍රවේශ</h2><p>ඔයාට වැඩියෙන් ඕන tools</p></div></div>
      <div class="clean-list">
        <a href="#labs"><span class="num">01</span><span><b>අතථ්‍ය විද්‍යාගාරය</b><br><small>අගයන් වෙනස් කර ප්‍රතිඵල බලන්න</small></span></a>
        <a href="#formulas"><span class="num">02</span><span><b>සූත්‍ර එකතුව</b><br><small>පාඩම් අනුව formulas</small></span></a>
        <a href="#mcq"><span class="num">03</span><span><b>MCQ පුහුණුව</b><br><small>ඉක්මන් self test</small></span></a>
        <a href="#chemistry"><span class="num">04</span><span><b>රසායන විද්‍යාව</b><br><small>අමතර notes සහ calculators</small></span></a>
        <a href="#videos"><span class="num">05</span><span><b>සිංහල වීඩියෝ</b><br><small>කෙටි demonstration clips</small></span></a>
      </div>
    </div>
  </div>

  <div class="section-head"><div><h2>අවසාන වාරයේ බලපු පාඩම්</h2><p>නැවත ආරම්භ කරන්න</p></div></div>
  <div class="lesson-rail">
    ${(recent.length?recent:[next]).map(n=>{const l=lessons[n-1];return `<a class="lesson-card" href="#lesson/${n}"><div class="num-badge">${pad(n)}</div><h3>${l.t}</h3><p>${l.en}</p><div class="open-link">Continue →</div></a>`}).join('')}
  </div>
  ${typeof foot==='function'?foot():''}`;
  nav();
};

const prevLessonView = lessonView;
lessonView = function(keep){
  prevLessonView(keep);
  const holder = document.querySelector('.tabs');
  if(holder && !document.querySelector('.lesson-strip')){
    holder.insertAdjacentHTML('beforebegin',`<div class="lesson-strip">${lessons.map(l=>`<a href="#lesson/${l.n}" class="${current===l.n?'active':''}"><small>පාඩම ${pad(l.n)}</small><b>${l.t}</b></a>`).join('')}</div>`);
  }
  const tabs = document.querySelector('.tabs');
  if(tabs){
    [...tabs.querySelectorAll('button')].forEach(b=>{
      b.textContent = b.textContent.replace('Virtual practical','ප්‍රායෝගික ක්‍රියාකාරකම්').replace('Quiz','බහුවරණ ප්‍රශ්න');
    });
  }
  const crumb = document.querySelector('.crumb');
  if(crumb) crumb.innerHTML = `<a href="#dash">මුල් පිටුව</a> / පාඩම ${pad(current)}`;
};

function lessonNameFor(k){
  const n=lessonOf[k];
  if(n===26) return 'අමතර රසායන විද්‍යාව';
  const l=lessons[n-1];
  return l ? `පාඩම ${pad(l.n)} · ${l.t}` : 'පාඩම';
}

function practicalCard(k){
  const active = k===activeLab;
  const title=lab[k][0];
  const lessonTitle = lessonNameFor(k);
  const fieldCount = lab[k][1]?.length || 0;
  return `<button class="practical-card ${active?'on':''}" onclick="chooseClearLab('${k}')" aria-pressed="${active}">
    <div class="topline"><span class="pill">${lessonTitle}</span>${active?'<span class="pill">තෝරා ඇත</span>':''}</div>
    <h3>${title}</h3>
    <p>${fieldCount?fieldCount+' පාලක':'අන්තර්ක්‍රියාකාරී ක්‍රියාකාරකම'} · ${chemLabs && chemLabs[k] ? 'රසායන විද්‍යා' : 'SFT පරීක්ෂණය'}</p>
    <div class="open-link">අරින්න →</div>
  </button>`;
}

labsView = function(){
  if(!activeLab) activeLab = Object.keys(lab)[0];
  if(studioGroup==='0' && !window.showAllLabs) studioGroup=String(lessonOf[activeLab]||1);
  let keys = Object.keys(lab).filter(k=>studioGroup==='0' || String(lessonOf[k])===String(studioGroup));
  if(!keys.includes(activeLab)) activeLab = keys[0];
  const groups = [['0','සියලු පරීක්ෂණ'],...lessons.map(l=>[String(l.n),`${pad(l.n)} · ${l.t}`]),['26','අමතර රසායන විද්‍යාව']];
  $('main').innerHTML = `
    <section class="hero clean-ui"><div class="grid-bg"></div>
      <div class="tag">VIRTUAL LABORATORY</div>
      <h1>අතථ්‍ය විද්‍යාගාරය</h1>
      <p>පාඩම තෝරලා, ඊට අදාළ practical එක card එකෙන් තෝරන්න. අගයන් වෙනස් කර real-time ප්‍රතිඵල සහ observation notes save කරගන්න.</p>
      <div class="quick-pills"><span>${keys.length} practicals මේ filter එකේ</span><span>${Object.keys(lab).length} practicals මුළු එකතුව</span><span>Offline</span></div>
    </section>
    <div class="card filter-shell">
      <div class="section-head"><div><h2>පාඩම අනුව තෝරන්න</h2><p>ඔයාට ඕන lesson එක filter කරන්න</p></div></div>
      <div class="filter-group">${groups.map(([v,t])=>`<button class="filter-chip ${v===studioGroup?'on':''}" onclick="window.showAllLabs=true;studioPickGroup('${v}')" aria-pressed="${v===studioGroup}">${t}</button>`).join('')}</div>
    </div>
    <div class="practical-browser">
      <div class="card">
        <div class="section-head"><div><h2>පරීක්ෂණ ලැයිස්තුව</h2><p>පරීක්ෂණයක් තෝරන්න</p></div></div>
        <input class="fi lab-search" type="search" placeholder="පරීක්ෂණයක් සොයන්න…" aria-label="පරීක්ෂණ සෙවීම" oninput="filterClearLabs(this.value)"><div class="practical-grid">${keys.map(practicalCard).join('')}</div><p id="emptyLabs" hidden>ගැළපෙන පරීක්ෂණ හමු නොවීය.</p>
      </div>
      <section class="card lab" id="lab"></section>
    </div>
    ${typeof foot==='function'?foot():''}`;
  showLab();
  nav();
};

const previousStudioLabs = typeof studioLabs==='function' ? studioLabs : null;
if(previousStudioLabs){ studioLabs = labsView; }

const prevChemView = typeof chemistryView==='function' ? chemistryView : null;
if(prevChemView){
  chemistryView = function(){
    prevChemView();
    const h = document.querySelector('.hero');
    if(h) h.classList.add('clean-ui');
  }
}

const prevVideoView = typeof videosView==='function' ? videosView : null;
if(prevVideoView){
  videosView = function(){
    prevVideoView();
    const h = document.querySelector('.hero');
    if(h) h.classList.add('clean-ui');
  }
}

const oldRouteRefresh = route;
removeEventListener('hashchange', oldRouteRefresh);
route = function(){ oldRouteRefresh(); setTimeout(()=>{
  const h=document.querySelector('.hero'); if(h) h.classList.add('clean-ui');
  const firstLbl=document.querySelector('a[data-h="#dash"] .lbl'); if(firstLbl) firstLbl.textContent='මුල් පිටුව';
},0); };
addEventListener('hashchange', route);
route();

// Localized interface; preserve scientific symbols and original lesson content.
const uiWords = {'Calculate':'ගණනය කරන්න','Reset':'මුලට සකසන්න','Real-time result':'ප්‍රතිඵල','Observation':'නිරීක්ෂණය','Observation panel':'නිරීක්ෂණ සටහන්','Save observation':'නිරීක්ෂණය සුරකින්න','Download report':'වාර්තාව ලබාගන්න','Print':'මුද්‍රණය','Open practical':'පරීක්ෂණය අරින්න','Structured practice':'ව්‍යුහගත පුහුණු ප්‍රශ්න','Revision checklist':'පුනරීක්ෂණ ලැයිස්තුව','Formula sheet':'සූත්‍ර පත්‍රය','Contents':'පාඩමේ අන්තර්ගතය','Exam tip':'විභාග උපදෙස්','Inputs':'ඇතුළත් කළ අගයන්','Status':'තත්ත්වය','Copy':'පිටපත් කරන්න','★ Saved':'★ සුරැකුණි','☆ Save':'☆ සුරකින්න','Student workspace':'අධ්‍යයන මෙවලම්','Tools':'මෙවලම්','Practical progress':'ප්‍රායෝගික ප්‍රගතිය','Quiz average':'බහුවරණ සාමාන්‍යය','Study streak':'අඛණ්ඩ අධ්‍යයන දින','Continue →':'දිගටම ඉගෙන ගන්න →','Theme':'වර්ණ තේමාව','Dark':'අඳුරු','Light':'ආලෝක','About':'විස්තර','Data':'දත්ත','Reset progress':'ප්‍රගතිය මකන්න','Unit converter':'ඒකක පරිවර්තකය','Clear':'මකන්න','Start':'අරඹන්න','Pause':'විරාමය','Remove':'ඉවත් කරන්න','Download':'ලබාගන්න','Attempt history':'පරීක්ෂණ ඉතිහාසය','Export progress':'ප්‍රගති දත්ත ලබාගන්න','Formula calculators':'සූත්‍ර ගණක','All lessons':'සියලු පාඩම්'};
function localizeUI(){document.querySelectorAll('button, .tag, .st, th, h2, h3, .toc>b, .readout>span, .hero-actions a').forEach(el=>{for(const node of el.childNodes){if(node.nodeType===3){const key=node.textContent.trim();if(uiWords[key])node.textContent=node.textContent.replace(key,uiWords[key]);}}});}
const clearShow = showLab;showLab=function(){clearShow();localizeUI();document.querySelectorAll('#lab input[type=number]').forEach(n=>n.addEventListener('change',()=>{let i=n.id.slice(3),r=$('field'+i);if(r){n.value=r.value;updateLab()}}));};
const clearLesson = lessonView;lessonView=function(keep){stopDemo();if(current && !lessons[current-1].labs.includes(activeLab))activeLab=lessons[current-1].labs[0];clearLesson(keep);localizeUI();};
const clearRoute=route;removeEventListener('hashchange',clearRoute);route=function(){clearRoute();localizeUI();document.querySelectorAll('footer').forEach(el=>{el.innerHTML=el.innerHTML.replace('V3 – Ultimate Edition','V5 – Study Edition')});};addEventListener('hashchange',route);route();
