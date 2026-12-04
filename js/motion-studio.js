/* V16 Motion Studio: native, accessible motion and original scientific vector illustrations. */
(()=>{
'use strict';
const prior=route;
const featured=[
 {n:1,title:'Area & Volume',subject:'MATHEMATICS',color:'#23569b',paper:'#e7f0fc',kind:'geometry'},
 {n:2,title:'Measurements',subject:'PHYSICS',color:'#a84f78',paper:'#fbe8ef',kind:'measure'},
 {n:4,title:'Cell Biology',subject:'BIOLOGY',color:'#087e65',paper:'#e4f4ed',kind:'cell'},
 {n:5,title:'Force & Motion',subject:'PHYSICS',color:'#b84919',paper:'#fcebdc',kind:'force'},
 {n:9,title:'Electricity',subject:'PHYSICS',color:'#35549b',paper:'#e9ecfc',kind:'circuit'},
 {n:12,title:'Chemical Kinetics',subject:'CHEMISTRY',color:'#087b88',paper:'#e2f4f5',kind:'chem'},
 {n:7,title:'Trigonometry',subject:'MATHEMATICS',color:'#7352a1',paper:'#f0eafb',kind:'triangle'}
];
const palette=[['#23569b','#e7f0fc'],['#a84f78','#fbe8ef'],['#087e65','#e4f4ed'],['#b84919','#fcebdc'],['#35549b','#e9ecfc'],['#087b88','#e2f4f5'],['#7352a1','#f0eafb']];
const items=lessons.map(l=>{const f=featured.find(x=>x.n===l.n);const [color,paper]=palette[(l.n-1)%palette.length];return f||{n:l.n,title:l.en,subject:'SCIENCE FOR TECHNOLOGY',color,paper,kind:null}});
let selected=Math.max(0,items.findIndex(x=>x.n===4)),timer=null;
const svg=(label,content)=>'<svg viewBox="0 0 280 170" role="img" aria-label="'+label+'" xmlns="http://www.w3.org/2000/svg">'+content+'</svg>';
function art(k){
 const grid='<g stroke="#476585" opacity=".1"><path d="M0 42H280M0 84H280M0 126H280M70 0V170M140 0V170M210 0V170"/></g>';
 const ink='stroke="#183b59" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
 const images={
 geometry:['Cuboid and cylinder schematic', '<g '+ink+'><path d="M25 64L64 36H147L109 64Z" fill="#93bce9"/><path d="M25 64H109V132H25Z" fill="#bfd9fa"/><path d="M109 64L147 36V104L109 132Z" fill="#699bda"/><path d="M175 54V117C175 139 252 139 252 117V54" fill="#83c6b9"/><ellipse cx="213.5" cy="54" rx="38.5" ry="16" fill="#c0eadd"/><path d="M175 117C175 139 252 139 252 117" fill="none"/></g><g fill="#244a70" font-size="12" font-weight="700"><text x="43" y="151">l × w × h</text><text x="194" y="151">πr²h</text></g>'],
 measure:['Vernier caliper schematic','<g '+ink+'><path d="M25 55V20H43V55H255V84H43V121H25V84H16V55Z" fill="#c2cddd"/><path d="M72 45H130V94H94V137H80V94H72Z" fill="#8da6c3"/><rect x="78" y="57" width="45" height="25" rx="3" fill="#f7fbff"/></g><g stroke="#254866">'+Array.from({length:20},(_,i)=>'<path d="M'+(50+i*10)+' 57v'+(i%5===0?14:8)+'"/>').join('')+'</g><path d="M45 112H79" stroke="#b84919" stroke-width="2" stroke-dasharray="3 3"/><text x="140" y="115" fill="#23415d" font-size="11">Main scale / Vernier</text>'],
 cell:['Plant cell, simplified schematic','<rect x="34" y="24" width="212" height="124" rx="26" fill="#b7e7c5" stroke="#287b5a" stroke-width="5"/><rect x="40" y="30" width="200" height="112" rx="21" fill="#dff3d8" stroke="#61a97d" stroke-width="2"/><rect x="104" y="48" width="103" height="76" rx="20" fill="#9fdbe7" stroke="#528ca2" stroke-width="2"/><circle cx="75" cy="81" r="22" fill="#bb9bdf" stroke="#7856a5" stroke-width="2"/><circle cx="76" cy="81" r="7" fill="#8866b1"/><g fill="#52a66f" stroke="#27714a">'+[[69,41],[132,37],[215,40],[61,120],[218,127],[147,132]].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="13" ry="5"/>').join('')+'</g><g fill="#184b46" font-size="10" font-weight="700"><text x="52" y="84">Nucleus</text><text x="132" y="88">Vacuole</text><text x="103" y="16">Cell wall</text></g>'],
 force:['Horizontal force diagram','<path d="M15 130H265" stroke="#a88b6b" stroke-width="3"/><g '+ink+'><rect x="94" y="69" width="83" height="60" rx="6" fill="#e9b678"/><path d="M136 69V20m-7 11 7-11 7 11M136 129v25m-7-10 7 10 7-10M177 99h70m-11-7 11 7-11 7M94 99H36m11-7-11 7 11 7" fill="none" stroke-width="3"/></g><g font-size="12" font-weight="700" fill="#9b4a21"><text x="147" y="29">N</text><text x="148" y="155">mg</text><text x="226" y="89">F</text><text x="37" y="90">f</text><text x="117" y="105">m</text></g>'],
 circuit:['Simple resistor circuit schematic','<g '+ink+' fill="none"><path d="M52 76V31H119M161 31H230V137H52V94M119 31v-12m42 12V19"/><path d="M119 31h42"/><rect x="122" y="21" width="36" height="20" rx="3" fill="#e5ad68"/><path d="M35 76H69M43 94H61" stroke-width="4"/><circle cx="140" cy="137" r="18" fill="#fafcff"/><path d="M122 137H52m106 0h72"/></g><text x="133" y="142" font-size="13" font-weight="700" fill="#244966">A</text><text x="133" y="15" font-size="11" fill="#244966">R</text><text x="82" y="88" font-size="12" fill="#244966">V</text><path d="M185 22l13 9-13 9" fill="none" stroke="#087e65" stroke-width="2"/>'],
 chem:['Reaction flask and reaction-rate graph','<g '+ink+'><path d="M51 22H93M59 22V71L30 131Q24 144 39 144H105Q120 144 114 131L85 71V22" fill="#fff"/><path d="M46 106H100L114 132Q119 144 104 144H40Q27 144 32 132Z" fill="#67bfba" stroke="#16867f"/></g><g fill="#f7ffff"><circle class="motion-bubble" cx="62" cy="118" r="4"/><circle class="motion-bubble delay" cx="78" cy="130" r="3"/><circle class="motion-bubble" cx="91" cy="116" r="4"/></g><path d="M145 29V142H261" fill="none" stroke="#345a6e" stroke-width="2"/><path d="M145 142Q159 73 194 52T260 44" fill="none" stroke="#087b88" stroke-width="3"/><text x="150" y="20" font-size="10" fill="#345a6e">Product</text><text x="235" y="157" font-size="10" fill="#345a6e">Time</text>'],
 triangle:['Right triangle with side labels','<path d="M42 130V32L238 130Z" fill="#d9c7f2" stroke="#65478d" stroke-width="3"/><path d="M42 114H58V130M212 130Q212 117 216 119" fill="none" stroke="#65478d" stroke-width="2"/><g font-size="13" font-weight="700" fill="#65478d"><text x="25" y="85">a</text><text x="135" y="148">b</text><text x="143" y="72">c</text><text x="192" y="123">θ</text><text x="101" y="18">sin θ = a/c</text></g>']
 };
 return svg(images[k][0],grid+images[k][1]);
}
function stop(){if(timer!==null){clearInterval(timer);timer=null}}
function install(){
 stop();
 const old=document.querySelector('#main .aurora-hero');if(!old)return;
 const count=lessons.length,labs=Object.keys(lab).length,questions=lessons.reduce((s,l)=>s+l.q.length,0);
 const next=recent.find(n=>!completed.includes(n))||lessons.find(l=>!completed.includes(l.n))?.n||1;
 const hero=document.createElement('section');hero.className='motion-home';
 hero.innerHTML='<div class="motion-intro"><span class="motion-kicker">SFT LEARNING LAB <i></i> A/L TECHNOLOGY</span><h1>Science made <em>easier.</em><br>Learning made <em>visual.</em></h1><p>'+ (window.sftEnglish?'Explore science with illustrated lessons, interactive experiments and clear revision notes.':'සිංහල සටහන්, සූත්‍ර සහ අන්තර්ක්‍රියාකාරී පරීක්ෂණ සමඟ විද්‍යාව පහසුවෙන් ඉගෙන ගන්න.')+'</p><div class="motion-cta"><a href="#lesson/'+next+'" class="motion-primary">Start Learning <span>↗</span></a><a href="#all" class="motion-secondary">Browse Lessons</a></div></div><section class="motion-gallery" aria-label="Explore featured lessons"><div class="motion-gallery-head"><span>EXPLORE THE SUBJECTS</span><span>01 — '+String(items.length).padStart(2,'0')+'</span></div><div class="motion-stage" id="motion-stage">'+items.map((it,i)=>'<button class="motion-card" data-index="'+i+'" data-lesson="'+it.n+'" style="--tone:'+it.color+';--paper:'+it.paper+'" type="button"><span class="motion-card-name">'+it.title+'</span><span class="motion-card-art">'+(it.kind?art(it.kind):diagram(lessons[it.n-1].labs[0],dd(lessons[it.n-1])))+'</span><span class="motion-card-foot">'+it.subject+' <span>↗</span></span></button>').join('')+'<button class="motion-arrow motion-prev" aria-label="Previous lesson" type="button">‹</button><button class="motion-arrow motion-next" aria-label="Next lesson" type="button">›</button></div><div class="motion-controls"><div class="motion-dots" aria-label="Choose lesson">'+items.map((it,i)=>'<button type="button" data-dot="'+i+'" aria-label="'+it.title+'"></button>').join('')+'</div><a class="motion-open" href="#lesson/4">Open Lesson ↗</a><button class="motion-play" type="button" aria-pressed="false">Play preview</button></div><p class="motion-active" aria-live="polite"></p></section><div class="motion-stats"><div><strong>'+count+'</strong><span>Lessons</span></div><div><strong>'+labs+'</strong><span>Virtual Practicals</span></div><div><strong>'+questions+'</strong><span>Practice MCQs</span></div><div><strong>'+Math.round(completed.length/count*100)+'%</strong><span>Your Progress</span></div></div>';
 old.replaceWith(hero);
 const stage=hero.querySelector('.motion-stage'),cards=[...hero.querySelectorAll('.motion-card')],dots=[...hero.querySelectorAll('[data-dot]')],play=hero.querySelector('.motion-play');
 function paint(){const it=items[selected];cards.forEach((card,i)=>{let d=(i-selected+items.length)%items.length;if(d>Math.floor(items.length/2))d-=items.length;card.style.setProperty('--pos',d);card.style.setProperty('--depth',Math.abs(d));card.style.zIndex=String(10-Math.abs(d));card.classList.toggle('active',d===0);card.setAttribute('aria-pressed',String(d===0));card.tabIndex=Math.abs(d)>2?-1:0;card.style.visibility=Math.abs(d)>3?'hidden':'visible'});dots.forEach((d,i)=>d.setAttribute('aria-pressed',String(i===selected)));hero.querySelector('.motion-open').href='#lesson/'+it.n;hero.querySelector('.motion-active').textContent=String(selected+1).padStart(2,'0')+' / '+String(items.length).padStart(2,'0')+' · '+it.title}
 function go(i){selected=(i+items.length)%items.length;paint()}
 function pause(){stop();play.textContent='Play preview';play.setAttribute('aria-pressed','false')}
 cards.forEach((c,i)=>c.onclick=()=>{pause();if(i===selected)location.hash='#lesson/'+items[i].n;else go(i)});
 dots.forEach((d,i)=>d.onclick=()=>{pause();go(i)});
 hero.querySelector('.motion-prev').onclick=()=>{pause();go(selected-1)};hero.querySelector('.motion-next').onclick=()=>{pause();go(selected+1)};
 play.onclick=()=>{if(timer!==null){pause();return}play.textContent='Pause preview';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{if(!hero.isConnected){stop();return}go(selected+1)},3200)};
 stage.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();pause();go(selected+(e.key==='ArrowLeft'?-1:1))}});
 let x=null;stage.addEventListener('touchstart',e=>{x=e.changedTouches[0].clientX},{passive:true});stage.addEventListener('touchend',e=>{if(x!==null){let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>45){pause();go(selected+(dx<0?1:-1))}}x=null},{passive:true});
 paint();
}
removeEventListener('hashchange',prior);
route=function(){prior();install()};
addEventListener('hashchange',route);install();
})();
