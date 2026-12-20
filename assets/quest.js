'use strict';
(() => {
 const byId=id=>document.getElementById(id);
 const dialog=byId('trailer'),video=dialog.querySelector('video');
 byId('watch').addEventListener('click',event=>{
   if(!dialog.showModal)return;
   event.preventDefault();
   dialog.showModal();
   video.currentTime=0;
   video.play().catch(err=>{if(err.name!=='AbortError')dialog.querySelector('.fallback').hidden=false});
 });
 dialog.querySelector('.close').onclick=()=>dialog.close();
 dialog.onclose=()=>video.pause();
 dialog.addEventListener('click',e=>{
   const r=dialog.getBoundingClientRect();
   if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
 });
 const places=[
  ['Eiffel Tower','Paris, France'],['Colosseum','Rome, Italy'],['Great Pyramid of Giza','Giza, Egypt'],
  ['Taj Mahal','Agra, India'],['Statue of Liberty','New York, United States'],['Sydney Opera House','Sydney, Australia']
 ];
 const gallery=byId('scenes');
 const position=i=>i%3*50+'% '+Math.floor(i/3)*100+'%';
 places.forEach(([name,place],i)=>{
  const button=document.createElement('button');
  button.type='button';
  button.style.backgroundPosition=position(i);
  button.setAttribute('aria-pressed',String(i===0));
  button.setAttribute('aria-label',name);
  button.onclick=()=>{
    for(const element of gallery.children)element.setAttribute('aria-pressed',String(button===element));
    byId('landmark-name').textContent=name;
    byId('landmark-place').textContent=place;
  };
  gallery.append(button);
 });
 const wardrobe=['Safari Explorer','Arctic Explorer','Island Explorer','Mountain Explorer','Adventure Pilot','Space Explorer'];
 let outfit=0;
 function change(delta){
  outfit=(outfit+wardrobe.length+delta)%wardrobe.length;
  const target=document.querySelector('.costume');
  target.style.backgroundPosition=position(outfit);
  target.setAttribute('aria-label',wardrobe[outfit]);
  byId('look-name').textContent=wardrobe[outfit];
 }
 byId('prev-look').onclick=()=>change(-1);
 byId('next-look').onclick=()=>change(1);
 const data=[
  ['HR','Croatia','Zagreb','Red, white and blue stripes with a checkered shield'],
  ['IT','Italy','Rome','Green, white and red vertical stripes'],
  ['JP','Japan','Tokyo','A red circle on a white field'],
  ['FR','France','Paris','Blue, white and red vertical stripes'],
  ['PT','Portugal','Lisbon','A coat of arms across green and red fields'],
  ['CA','Canada','Ottawa','A red maple leaf between two red bars'],
  ['BR','Brazil','Brasília','Green with a yellow diamond and a blue globe'],
  ['AU','Australia','Canberra','A dark blue field with white stars and a Union Jack'],
  ['US','United States','Washington, D.C.','White stars on blue with red and white stripes'],
  ['DE','Germany','Berlin','Black, red and gold horizontal stripes'],
  ['DK','Denmark','Copenhagen','A white cross on red'],
  ['SE','Sweden','Stockholm','A yellow cross on blue']
 ];
 function shuffle(items){
  const copy=[...items];
  for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
  return copy;
 }
 let questions=[data[0],...shuffle(data.slice(1)).slice(0,4)],idx=0,score=0;
 const options=byId('options'),next=byId('next'),feedback=byId('feedback');
 function ask(){
  const item=questions[idx];
  byId('counter').textContent='Flag '+(idx+1)+' of 5';
  byId('score').textContent='Score '+score+'/5';
  byId('flag').src='../assets/flags/'+item[0]+'.png';
  byId('flag').alt=item[3];
  options.replaceChildren();
  feedback.textContent='';
  next.hidden=true;
  const choices=shuffle([item,...shuffle(data.filter(c=>c!==item)).slice(0,3)]);
  for(const choice of choices){
    const button=document.createElement('button');
    button.type='button';button.textContent=choice[1];
    button.onclick=()=>{
      if(!next.hidden)return;
      const correct=choice===item;
      if(correct)score++;
      [...options.children].forEach((b,i)=>{
        b.disabled=true;
        if(choices[i]===item)b.classList.add('right');
        else if(b===button)b.classList.add('wrong');
      });
      byId('score').textContent='Score '+score+'/5';
      feedback.textContent=(correct?'Correct! ':'That’s '+item[1]+'. ')+item[2]+' is the capital of '+(item[0]==='US'?'the ':'')+item[1]+'.'+(idx===4?' You got '+score+' out of 5.':'');
      next.textContent=idx===4?'Play again':'Next flag →';next.hidden=false;
      next.focus({preventScroll:true});
    };
    options.append(button);
  }
 }
 next.onclick=()=>{
   idx++;
   if(idx===5){questions=shuffle(data).slice(0,5);score=0;idx=0}
   ask();byId('prompt').focus({preventScroll:true});
 };
 ask();
})();
