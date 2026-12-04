/* Aurora V14: presentation only; retain lesson, lab, quiz and AI engines. */
(()=>{
'use strict';
const prev=route;
const en=()=>!!window.sftEnglish;
const tr14=(si,eng)=>en()?eng:si;
const artwork='<svg viewBox="0 0 500 280" role="img" aria-label="Scientific atom and molecular model"><defs><radialGradient id="a14core"><stop stop-color="#b7f9ff"/><stop offset=".5" stop-color="#39c7e8"/><stop offset="1" stop-color="#146d9c"/></radialGradient><linearGradient id="a14orb"><stop stop-color="#62e5f1"/><stop offset="1" stop-color="#9181fc"/></linearGradient><pattern id="a14grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="#7ac5eb" stroke-opacity=".1"/></pattern></defs><rect width="500" height="280" fill="url(#a14grid)"/><circle cx="250" cy="140" r="112" fill="none" stroke="#5cb3d6" stroke-opacity=".15" stroke-dasharray="3 8"/><circle cx="250" cy="140" r="90" fill="none" stroke="#5cb3d6" stroke-opacity=".12"/><g class="aurora-spin" fill="none" stroke="url(#a14orb)" stroke-width="1.8"><ellipse cx="250" cy="140" rx="113" ry="42"/><ellipse cx="250" cy="140" rx="113" ry="42" transform="rotate(60 250 140)"/><ellipse cx="250" cy="140" rx="113" ry="42" transform="rotate(120 250 140)"/><circle cx="363" cy="140" r="5" fill="#a5f5ff" stroke="none"/><circle cx="194" cy="42" r="5" fill="#a8a1fa" stroke="none"/><circle cx="194" cy="238" r="5" fill="#77e6f5" stroke="none"/></g><circle class="aurora-pulse" cx="250" cy="140" r="28" fill="#4ad5f2" opacity=".16"/><g fill="url(#a14core)" stroke="#96edff" stroke-opacity=".45"><circle cx="245" cy="134" r="12"/><circle cx="258" cy="143" r="12"/><circle cx="239" cy="148" r="10"/><circle cx="257" cy="128" r="9"/></g><g fill="#a1bed2" font-family="system-ui,sans-serif" font-size="11" letter-spacing="1"><text x="25" y="244">F = ma</text><text x="396" y="71">E = mc²</text><text x="384" y="230">V = IR</text></g><g stroke="#75cce9" stroke-opacity=".6" fill="none"><path d="M32 101l16-23 27 0 13 23-13 23-27 0Z"/><path d="M410 160l18-16 22 12-2 27-27 5Z"/></g><g fill="#73d9ea"><circle cx="32" cy="101" r="3"/><circle cx="75" cy="78" r="3"/><circle cx="88" cy="101" r="3"/><circle cx="410" cy="160" r="3"/><circle cx="450" cy="156" r="3"/></g></svg>';
function decorate(){
 const hero=document.querySelector('#main .portal-hero');
 if(hero&&!hero.classList.contains('aurora-hero')){
  hero.classList.add('aurora-hero');
  const inner=hero.querySelector('.portal-hero-inner');
  const intro=inner?.firstElementChild;
  if(inner&&intro){
   const kicker=intro.querySelector('.portal-kicker');
   if(kicker)kicker.textContent='A/L SFT  ·  GRADE 12 & 13';
   const h=intro.querySelector('h1');
   if(h)h.innerHTML=en()?'Learn Science.<br><span>Build Confidence.</span>':'විද්‍යාව ඉගෙන ගනිමු.<br><span>Build Confidence.</span>';
   const p=intro.querySelector('p');
   if(p)p.textContent=tr14('තාක්ෂණවේදය සඳහා විද්‍යාව — Short Notes, සූත්‍ර, Virtual Lab සහ AI අධ්‍යයන සහාය එකම තැනක.','Master Science for Technology with revision notes, formulas, interactive experiments and your AI study companion.');
   const links=intro.querySelectorAll('.portal-actions a');
   if(links[0])links[0].innerHTML=tr14('ඉගෙනීම අරඹන්න','Start learning')+' →';
   if(links[1])links[1].innerHTML=tr14('සියලු පාඩම්','Browse lessons')+' ↗';
   const tags=document.createElement('div');tags.className='aurora-tags';tags.innerHTML='<span>Sinhala + English</span><span>Interactive Labs</span><span>Exam Practice</span><span>AI Tutor</span>';intro.append(tags);
   const metrics=intro.querySelector('.portal-metrics');if(metrics)inner.append(metrics);
   if(metrics){let labels=metrics.querySelectorAll('small');['Lessons · පාඩම්','Virtual Labs','Practice MCQs','Study progress'].forEach((s,i)=>{if(labels[i])labels[i].textContent=en()?s.split(' · ')[0]:s})}
   const old=inner.querySelector('.portal-hero-art');
   const feature=document.createElement('article');feature.className='aurora-feature';
   feature.innerHTML='<div class="aurora-art"><span class="aurora-art-label">SFT / EXPLORE</span>'+artwork+'</div><div class="aurora-feature-copy"><small>FEATURED STUDY SPACE</small><h2>Virtual Science Laboratory</h2><p>'+tr14('අත්හදා බලන්න · ගණනය කරන්න · ඉගෙන ගන්න','Experiment · calculate · discover')+'</p></div><div class="aurora-feature-actions"><a class="aurora-primary" href="#labs">'+tr14('විද්‍යාගාරය විවෘත කරන්න','Explore the lab')+' →</a><a class="aurora-secondary" href="#tutor">AI Tutor</a></div>';
   if(old)old.replaceWith(feature);else inner.insertBefore(feature,metrics||null);
  }
 }
 document.querySelectorAll('#main .portal-section').forEach((s,i)=>{if(!s.querySelector('.aurora-section-kicker')){const k=document.createElement('span');k.className='aurora-section-kicker';k.textContent=String(i+1).padStart(2,'0')+'  /  '+(['LESSONS','STUDY TOOLS','RESOURCES'][i]||'EXPLORE');s.prepend(k)}});
 const hash=location.hash||'#dash';
 const help=document.querySelector('.aurora-help');
 if(hash==='#tutor'){help?.remove()}else if(!help){const a=document.createElement('a');a.className='aurora-help';a.href='#tutor';a.setAttribute('aria-label','Open AI study tutor');a.textContent='✦  Scholar AI';document.body.append(a)}
 const title=document.querySelector('.ss-brand h1');if(title)title.textContent='Scholar Aurora';
 const eyebrow=document.querySelector('.ss-brand .ws-eyebrow');if(eyebrow)eyebrow.textContent='SFT LEARNING LAB / V14';
 document.querySelectorAll('footer').forEach(f=>{for(const n of f.childNodes){if(n.nodeType===3)n.textContent=n.textContent.replace(/V\d+\s*[–-]\s*[^·]+/,'V14 – Aurora')}});
}
removeEventListener('hashchange',prev);
route=function(){prev();decorate()};
addEventListener('hashchange',route);decorate();
})();
