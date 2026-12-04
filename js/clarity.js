/* V15 — English interface, original Sinhala learning content. */
(()=>{
'use strict';
const shortTitles=['Area & Volume','Measurements','Pythagoras','Cell Organization','Force','Work & Energy','Trigonometry','Circular Motion','Electricity','Heat','Thermochemistry','Chemical Kinetics','Organic Chemistry','Polymers','Material Properties','Fluids','Chemical Industries','Natural Products','Coordinate Geometry','Statistics','Computer Systems','Operating Systems','Applications','Internet','Environment'];
const links={dash:'Home',all:'All Lessons',tutor:'AI Tutor',labs:'Virtual Lab',formulas:'Formula Library',mcq:'MCQ Practice',progress:'Study Progress',settings:'Settings',chemistry:'Chemistry',videos:'Videos',exam:'Exam Centre',calculator:'Scientific Calculator',planner:'Study Planner',notes:'My Notes',bookmarks:'Bookmarks'};
const topNames={dash:'Home',all:'Lessons',labs:'Laboratory',formulas:'Formulas',videos:'Videos',tutor:'AI Tutor'};
const words=new Map(Object.entries(uiWords).map(([a,b])=>[b,a]));
Object.entries({'කෙටි සටහන්':'Notes','සූත්‍ර':'Formulas','ප්‍රායෝගික ක්‍රියාකාරකම්':'Practicals','බහුවරණ ප්‍රශ්න':'MCQ Practice','පාඩම අවසන් ලෙස සලකුණු කරන්න':'Mark Complete','අවසන් කර ඇත (වෙනස් කරන්න)':'Completed · Undo','සියලු සූත්‍ර':'All Formulas','ප්‍රධාන සූත්‍ර':'Key Formulas','පාඩම් පරීක්ෂණය':'Lesson Quiz','← සියලු පාඩම්':'← All Lessons','වෙනත් පාඩමක්:':'Choose lesson:','සූත්‍ර එකතුව':'Formula Library','විද්‍යාගාරය':'Laboratory','පෙර පාඩම':'Previous Lesson','ඊළඟ පාඩම':'Next Lesson','පාඩම් එකතුව':'Explore Lessons','අධ්‍යයන මෙවලම්':'Study Tools','අධ්‍යයන සම්පත්':'Learning Resources','පාඩම කියවන්න →':'Open Lesson →','නැවත කියවන්න →':'Review Lesson →','නිරීක්ෂණය සටහන් කරන්න':'Record Observation','නැවත අරඹන්න':'Reset','අනුකරණය ධාවනය':'Play Simulation','නවත්වන්න':'Pause','මුලට':'Reset','සියලු සූත්‍ර':'All Formulas','සියලු පාඩම් 25':'All 25 Lessons','12 ශ්‍රේණිය · 13 පාඩම්':'Grade 12 · 13 Lessons','13 ශ්‍රේණිය · 12 පාඩම්':'Grade 13 · 12 Lessons','නිල සම්පත්':'Official Resources','AI Chat · ප්‍රශ්න':'AI Chat','Short Notes · සටහන්':'Short Notes','Practice Test · විභාග':'Practice Tests','Answer Marking · ලකුණු':'Answer Marking','Send · අහන්න ↑':'Send ↑','සටහන් සාදන්න ↑':'Create Notes ↑','ඇගයීම ↑':'Mark Answer ↑','＋ Photo එකතු කරන්න':'＋ Attach Photo','අලුත් සංවාදය':'New Chat','ප්‍රශ්න සාදන්න':'Generate Test','ලකුණු ලබාගන්න':'Submit & Mark'}).forEach(([a,b])=>words.set(a,b));
const put=(el,t)=>{if(el&&el.textContent!==t)el.textContent=t};
function chrome(){
 document.querySelectorAll('aside.side a.ni').forEach(a=>{const hash=a.getAttribute('href')||'',key=hash.slice(1),lbl=a.querySelector('.lbl');if(key.startsWith('lesson/')){const n=Number(key.split('/')[1]),l=lessons[n-1];if(l){put(lbl,shortTitles[n-1]||l.en);a.title=l.en+' · '+l.t}}else if(links[key])put(lbl,links[key])});
 document.querySelectorAll('.portal-toplinks a').forEach(a=>put(a,topNames[(a.getAttribute('href')||'').slice(1)]||a.textContent));
 document.querySelectorAll('aside.side .st').forEach((e,i)=>put(e,['LESSONS','STUDY TOOLS','EXTRA RESOURCES','PERSONAL WORKSPACE'][i]||e.textContent));
 const search=document.getElementById('search');if(search)search.placeholder='Search lessons…';
 const progress=document.getElementById('progress');if(progress)put(progress,completed.length+' / '+lessons.length+' lessons complete');
 document.querySelectorAll('.brand small,.portal-brand small').forEach(e=>put(e,'SCIENCE FOR TECHNOLOGY'));
 put(langButton,window.sftEnglish?'SI Notes':'EN Notes');langButton.title=window.sftEnglish?'Return to Sinhala notes':'Show English revision notes';
 langButton.setAttribute('aria-label',langButton.title);
}
function translate(){
 chrome();
 const root=document.getElementById('main');if(!root)return;
 const hero=root.querySelector('.aurora-hero');
 if(hero){
  const a=hero.querySelectorAll('.portal-actions a');put(a[0],'Start Learning →');put(a[1],'Browse Lessons ↗');put(hero.querySelector('.aurora-feature .aurora-primary'),'Explore Lab →');
  hero.querySelectorAll('.portal-metrics small').forEach((el,i)=>put(el,['Lessons','Virtual Labs','Practice MCQs','Study Progress'][i]||el.textContent));
 }
 root.querySelectorAll('.portal-course').forEach(a=>{const n=Number(a.hash.split('/')[1]),l=lessons[n-1];if(!l)return;put(a.querySelector('.portal-course-art>span'),'LESSON '+String(n).padStart(2,'0'));put(a.querySelector('.portal-course-body small'),l.sections.length+' topics · '+l.labs.length+' labs · '+l.q.length+' questions');put(a.querySelector('.portal-link'),completed.includes(n)?'Review Lesson →':'Open Lesson →');let body=a.querySelector('.portal-course-body'),title=body?.querySelector('h3');if(body&&title&&!body.querySelector('.v15-course-en')){let sub=document.createElement('div');sub.className='v15-course-en';sub.textContent=window.sftEnglish?l.t:l.en;title.after(sub)}});
 root.querySelectorAll('.portal-tool').forEach(a=>put(a.querySelector('b'),links[a.hash.slice(1)]||a.querySelector('b')?.textContent||''));
 root.querySelectorAll('.tabs button').forEach(b=>{const call=b.getAttribute('onclick')||'';let match=call.match(/setTab\('([^']+)'\)/);if(match){put(b,({notes:'Notes',formula:'Formulas',lab:'Practicals',quiz:'MCQ Practice'})[match[1]]||b.textContent);b.setAttribute('aria-pressed',String(b.classList.contains('on')))}else if(!call){put(b,window.sftEnglish?'Sinhala Notes':'English Revision')}});
 const lhero=root.querySelector('.lhero');
 if(lhero&&current&&lessons[current-1]){
  const l=lessons[current-1],n=l.n;
  put(lhero.querySelector('.crumb a'),'Home');let crumb=lhero.querySelector('.crumb');if(crumb){for(let node of crumb.childNodes)if(node.nodeType===3&&node.textContent!==' / Lesson '+String(n).padStart(2,'0'))node.textContent=' / Lesson '+String(n).padStart(2,'0')}
  put(lhero.querySelector('p.mut'),l.en+' · '+l.sections.length+' Notes · '+l.f.length+' Formulas · '+l.labs.length+' Practicals · '+l.q.length+' MCQs');
  let title=lhero.querySelector('h1');if(title&&!lhero.querySelector('.v15-lesson-subtitle')){const sub=document.createElement('div');sub.className='v15-lesson-subtitle';sub.textContent=window.sftEnglish?l.t:l.en;title.after(sub)}
  let actions=lhero.querySelector('.row');if(actions&&!actions.querySelector('.v15-lab-link')){let b=document.createElement('button');b.className='btn v15-lab-link';b.type='button';b.textContent='Open Lab →';b.onclick=()=>setTab('lab');actions.append(b)}
  let markBtn=lhero.querySelector('button[onclick="mark()"]');if(markBtn){let t=completed.includes(n)?'Completed · Undo':'Mark Complete';for(const node of markBtn.childNodes)if(node.nodeType===3&&node.textContent.trim()!==t)node.textContent=' '+t}
  root.querySelectorAll('#portalLessonSelect option').forEach(o=>{let x=lessons[Number(o.value)-1];if(x)put(o,String(x.n).padStart(2,'0')+' · '+(shortTitles[x.n-1]||x.en))});
  put(root.querySelector('.toc>b'),'On this page');
 }
 // Translate controls only, never lesson paragraphs, quiz options, student text or generated replies.
 root.querySelectorAll('.portal-section>h2,.grade-select button,.portal-lesson-links a,.portal-lesson-links label,.pn small,.lhero button,.toc>b,.lab .btn,.lab .tag,.lab th,.ss-tab>span:last-child,.ss-tools button,.ss-assess>label,.ss-assess .ss-tools button,.ss-assess .ss-fields label,#ss-grade,.card>h2,.card>h3').forEach(el=>{if(el.closest('.ss-msg,.acc,.english-notes,.ss-q'))return;for(const node of el.childNodes){if(node.nodeType!==3)continue;const s=node.textContent.trim(),t=words.get(s);if(t&&t!==s)node.textContent=node.textContent.replace(s,t)}});
 const name=root.querySelector('.ss-brand h1');if(name)put(name,'Scholar Aurora');put(root.querySelector('.ws-eyebrow'),'SFT LEARNING LAB / V15');
 const btn=root.querySelector('#ss-stop');if(btn)put(btn,'Stop');
 const float=document.querySelector('.aurora-help');if(float)put(float,'✦ AI Tutor');
}
const previousNav=nav;nav=function(){previousNav();chrome()};
const previousLesson=lessonView;lessonView=function(keep){previousLesson(keep);translate()};
const previousRoute=route;removeEventListener('hashchange',previousRoute);route=function(){previousRoute();document.body.classList.toggle('portal-home',['#dash','#all',''].includes(location.hash));translate()};
addEventListener('hashchange',route);
// Chat tabs and practical controls are re-rendered independently of routing.
let queued=false;const root=document.getElementById('main');if(root)new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;translate()})}).observe(root,{childList:true,subtree:true});
translate();
})();
