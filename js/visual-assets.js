/* V17: replace presentation artwork only; retain instrument diagrams for teaching. */
(()=>{
'use strict';
const directory='assets/images/lesson-art/';
const imagePath=n=>directory+'lesson-'+String(n).padStart(2,'0')+'.webp';
const available=new Map();
function hasImage(src){if(!available.has(src))available.set(src,new Promise(resolve=>{const im=new Image();im.onload=()=>resolve(true);im.onerror=()=>resolve(false);im.src=src}));return available.get(src)}
function insert(target,n){if(!target||target.dataset.v17Checked)return;target.dataset.v17Checked='1';if(n<1||n>7)return;const src=imagePath(n);hasImage(src).then(ok=>{if(!ok||!target.isConnected)return;let im=document.createElement('img');im.src=src;im.alt=(lessons[n-1]?.en||'Science')+' — illustrative lesson cover';im.className='v17-cover';im.decoding='async';target.classList.add('v17-has-cover');target.append(im)})}
function refresh(){
 document.querySelectorAll('.portal-course').forEach(a=>insert(a.querySelector('.portal-course-art'),Number(a.hash.split('/')[1])));
 const motionMap=[1,2,4,5,9,12,7];document.querySelectorAll('.motion-card').forEach(a=>insert(a.querySelector('.motion-card-art'),motionMap[Number(a.dataset.index)]||0));
 const h=document.querySelector('.lhero');if(h&&current>=1&&current<=7&&!h.querySelector('.v17-preview')){const src=imagePath(current);hasImage(src).then(ok=>{if(!ok||!h.isConnected||h.querySelector('.v17-preview'))return;let a=document.createElement('a');a.href=src;a.target='_blank';a.rel='noopener';a.className='v17-preview';a.textContent='View illustrated cover ↗';h.firstElementChild.append(a)})}
 document.querySelectorAll('.portal-brand,.side .brand').forEach(a=>{if(a.dataset.v17Checked)return;a.dataset.v17Checked='1';hasImage(directory+'logo.webp').then(ok=>{if(!ok||!a.isConnected)return;let im=document.createElement('img');im.src=directory+'logo.webp';im.alt='SFT Learning Lab — Science for Technology';im.className='v17-brand';a.classList.add('v17-has-brand');a.append(im)})});
}
const root=document.getElementById('main');let pending=false;new MutationObserver(()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;refresh()})}).observe(root,{childList:true,subtree:true});
refresh();
})();
