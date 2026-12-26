'use strict';
(() => {
const q=(sel,from=document)=>from.querySelector(sel);
const all=(sel,from=document)=>Array.from(from.querySelectorAll(sel));
const menu=q('.menu'), nav=q('#nav');
function showMenu(open){
 nav.classList.toggle('show',open);
 menu.setAttribute('aria-expanded',String(open));
 menu.setAttribute('aria-label',open?'Close menu':'Open menu');
}
menu.onclick=event=>{
 const open=!nav.classList.contains('show');
 showMenu(open);
 if(open && event.detail===0)q('a',nav).focus();
};
document.addEventListener('click',e=>{if(!menu.contains(e.target))showMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('show')){showMenu(false);menu.focus()}});
document.addEventListener('focusin',e=>{if(!q('header').contains(e.target))showMenu(false)});
const email=(window.HOP_LAGOON_EMAIL||'').trim();
const publisher=(window.HOP_LAGOON_PUBLISHER||'').trim();if(publisher)all('[data-publisher]').forEach(el=>el.textContent=', '+publisher+',');
if(/^[^\s@?&#<>]+@[^\s@?&#<>]+\.[a-z]{2,}$/i.test(email)){
 all('[data-email]').forEach(a=>{a.href='mailto:'+email;a.textContent=email});
 all('.with-contact').forEach(el=>el.hidden=false);
 all('.no-contact').forEach(el=>el.hidden=true);
}
if(q('#issue')){
 const game=q('#game');
 const appNames = {'hop-lagoon':'Hop Lagoon','flag-quest':'FlagQuest',znam:'Znam!',packmate:'PackMate'};
 const preselect=()=>{
  const selected = appNames[location.hash.slice(1)] || appNames[new URLSearchParams(location.search).get('app')];
  if(selected) game.value=selected;
 };
 preselect();window.addEventListener('hashchange',()=>{preselect();refresh()});
 const detail=q('#detail'),topic=q('#topic'),result=q('#result'),status=q('#draft-status'),field=q('#draft');
 function refresh(){
  result.hidden=true;status.textContent='';
 }
 q('#issue').oninput=refresh;
 q('#issue').addEventListener('submit',e=>{
  e.preventDefault();
  const desc=detail.value.trim();
  if(!desc){detail.focus();return}
  const subject=q('#game').value+' – '+topic.value;
  field.value=subject+'\n\n'+desc+(q('#device').value.trim()?'\n\nDevice and version – '+q('#device').value.trim():'');
  if(email) q('#send').href='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(field.value);
  result.hidden=false;field.focus();
 });
 q('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(field.value);status.textContent='Copied. Paste your message into your feedback.'}
  catch{field.focus();field.select();field.setSelectionRange(0,field.value.length);status.textContent='Your message is selected. Choose Copy on your device.'}
 };
 q('#clear').onclick=()=>{q('#issue').reset();preselect();field.value='';q('#send').removeAttribute('href');refresh();topic.focus()};
}
if(!q('#movie'))return;
const navItems=all('[data-section]');
function highlight(){
 const active=navItems.filter(el=>document.getElementById(el.dataset.section).getBoundingClientRect().top<=Math.max(100,innerHeight*.28)).pop();
 navItems.forEach(el=>{if(el===active)el.setAttribute('aria-current','location');else el.removeAttribute('aria-current')});
}
window.addEventListener('scroll',highlight,{passive:true});window.addEventListener('resize',highlight);highlight();
const looks=all('.look'), doll=q('#model');
looks.forEach(btn=>btn.onclick=()=>{
 const name=btn.getAttribute('aria-label'), price=Number(btn.dataset.price);
 looks.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 doll.src=q('img',btn).src;doll.alt=name+' otter';
 q('#outfit').textContent=name;q('#cost').textContent=price?price.toLocaleString('en-US')+' coins':'Starter';
 if(doll.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)doll.animate([{transform:'scale(.88) rotate(-4deg)'},{transform:'scale(1.03)'},{transform:'scale(1)'}],{duration:270});
});
const items=all('.piece'), spots=items.map(b=>b.style.cssText);
let first;
function clearPick(txt){
 items.forEach(item=>item.setAttribute('aria-pressed','false'));first=null;q('#swap').textContent=txt;
}
const itemName=item=>item.getAttribute('aria-label');
items.forEach(item=>item.onclick=()=>{
 if(!first){first=item;first.setAttribute('aria-pressed','true');q('#swap').textContent=itemName(first)+' selected. Choose another item.';return}
 if(first===item){clearPick('Selection cleared.');return}
 const original=first.style.cssText;first.style.cssText=item.style.cssText;item.style.cssText=original;
 clearPick(itemName(first)+' and '+itemName(item)+' swapped.');
});
q('#reset').onclick=()=>{items.forEach((item,n)=>item.style.cssText=spots[n]);clearPick('Original layout restored.')};
const dialog=q('#movie'),video=q('video'),still=q('.still'),play=q('.play-here'),chapters=all('.chapters button');
const times=[0,6.5,11],slugs=['hop','wave','boss'];
const labels=['An otter leaps toward the green ring to escape a shark.','The pirate otter races the rising wave.','The neon otter dodges King Ink’s beam.'];
let chapter=0;
function select(n){chapter=n;chapters.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)))}
function scene(n){
 video.pause();video.hidden=true;still.hidden=play.hidden=false;select(n);
 still.src='../assets/scene-'+slugs[n]+'.webp';still.alt=labels[n];
}
function watch(n){
 still.hidden=play.hidden=true;video.hidden=false;select(n);
 video.currentTime=times[n];video.play().catch(err=>{if(err.name!=='AbortError')q('#video-fallback').hidden=false});
}
function start(e){
 if(!dialog.showModal)return;
 e.preventDefault();
 dialog.showModal();
 if(e.currentTarget.hasAttribute('data-video'))watch(0);
 else scene(Number(e.currentTarget.dataset.scene));
}
all('[data-video],[data-scene]').forEach(a=>a.onclick=start);
chapters.forEach((b,n)=>b.onclick=()=>{if(video.hidden)scene(n);else watch(n)});
video.ontimeupdate=()=>{if(!video.hidden)select(video.currentTime>=11?2:video.currentTime>=6.5?1:0)};
play.onclick=()=>watch(chapter);
video.onended=()=>scene(0);
q('.close').onclick=()=>dialog.close();
dialog.onclose=()=>{video.pause();q('#video-fallback').hidden=true};
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
})();
