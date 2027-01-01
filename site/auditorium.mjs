export function mountAuditorium(getMotion){
 const root=document.createElement('dialog');
 root.className='screening-room';
 root.setAttribute('aria-labelledby','screening-title');
 root.innerHTML='<div class="screening-stage"><canvas width="960" height="540"></canvas><video playsinline preload="none" hidden></video></div><button type="button" class="screening-back" aria-label="Back to seats">←</button><footer><div class="seat-switch"><button type="button" aria-label="Previous seat">←</button><small aria-live="polite"></small><select class="film-picker" aria-label="Choose film" hidden></select><button type="button" aria-label="Next seat">→</button></div><h2><button id="screening-title" type="button"></button></h2><div class="screening-actions"><button type="button" class="screening-film" hidden>Watch film</button><button type="button" class="screening-gallery" hidden>View photos</button><button type="button" class="screening-details">Project details</button></div></footer>';
 document.body.append(root);
const c=root.querySelector('canvas'),ctx=c.getContext('2d'),stage=document.createElement('canvas');stage.width=1008;stage.height=567;
const scene=stage.getContext('2d'),base=new Image(),chair=new Image(),video=root.querySelector('video');
stage.setAttribute('aria-hidden','true');stage.style.cssText='position:absolute;top:0;left:0;width:1008px;height:567px;transform-origin:0 0;pointer-events:none';
c.before(stage);c.style.cssText='position:relative;background:transparent;pointer-events:none';
let embedded;let poster;let composed=false;
let viewSeat=2,viewColumn=2,anim=0,standing=0,lean=0,screenScale=1;
const outline=new Path2D('M11 143 C10 103 4 66 14 41 C24 10 52 3 113 4 C174 3 214 7 230 32 C242 50 245 96 251 143 Z');
let arrivalLean=1,arrivalHeight=0;function draw(){
 if(!base.naturalWidth)return;
 const row=viewSeat/6-viewColumn/6,col=viewColumn,offset=(col-2.5)/2.5;
 if(!composed){scene.drawImage(base,0,0,1008,567);scene.fillStyle='#0c1723';scene.fillRect(280,84,441,195);scene.fillStyle='#d9e4ec';scene.font='22px Georgia';scene.textAlign='center';scene.fillText(current?.title||'',500,189,400);composed=true;}
 const eyeX=col-2.5,wallDepth=8.4+row*.85;
 const yaw=Math.atan2(-eyeX,wallDepth),cs=Math.cos(yaw),sn=Math.sin(yaw);
 const focal=(675+row*27)*(1-.055*(1-arrivalLean)),horizon=253;
 function project(x,belowEye,forward){
   const dx=x-eyeX,z=dx*sn+forward*cs;
   return [480+focal*(dx*cs-forward*sn)/z,horizon+focal*(belowEye+.35*arrivalHeight)/z];
 }
 ctx.clearRect(0,0,960,540);
 function screenPoint(s,t){return project((s-504)*.015,(t-250)*.015,wallDepth)}
 const [lx,ly]=screenPoint(280,84),[rx,ry]=screenPoint(721,84);
 const leftScale=(screenPoint(280,279)[1]-ly)/195;
 const rightScale=(screenPoint(721,279)[1]-ry)/195;
 const q=leftScale/rightScale,g=(q-1)/441,k=screenScale;
 video.style.transform='matrix3d('+[(rx*q-lx)/441*k,(ry*q-ly)/441*k,0,g,0,leftScale*k,0,0,0,0,1,0,lx*k,ly*k,0,1].join(',')+')';
 if(embedded)embedded.style.transform=video.style.transform;
 if(poster)poster.style.transform=video.style.transform;
 stage.style.transform=video.style.transform+' translate(-280px,-84px)';
 if(chair.naturalWidth)for(let r=0;r<row;r++){
   const distance=2.35+(row-r-1)*1.03;
   for(let j=0;j<6;j++){
     const x=j-2.5,below=.46+(row-r-1)*.055;
     const a=project(x-.46,below,distance),b=project(x+.46,below,distance),foot=project(x,below+.60,distance);
     const height=foot[1]-(a[1]+b[1])/2;
     ctx.save();ctx.transform((b[0]-a[0])/252,(b[1]-a[1])/252,0,height/143,a[0],a[1]);
     ctx.clip(outline);ctx.drawImage(chair,0,0);const velvet=ctx.createLinearGradient(0,75,0,143);velvet.addColorStop(0,'transparent');velvet.addColorStop(1,'#060a10');ctx.fillStyle=velvet;ctx.fillRect(0,75,252,68);ctx.restore()}}
}
function transition(n){
   screenScale=c.clientWidth/960;
   let start;
   const reduce=!getMotion();
   cancelAnimationFrame(anim);viewSeat=n;viewColumn=n%6;standing=reduce?0:1;lean=0;
   function frame(now){
     if(!base.naturalWidth)return;
     start??=now;
     const t=reduce?1:Math.min(1,(now-start)/690);
     const smooth=v=>{const x=Math.max(0,Math.min(1,v));return x*x*(3-2*x)};
     // Look at the screen from the chosen aisle position, then lower the hips.
     // A small cushion compression is followed by a single release.
     const advance=smooth(t/.44),land=smooth((t-.30)/.70);
     lean=advance;standing=1-land;arrivalLean=lean;arrivalHeight=standing;
     viewSeat=n;viewColumn=n%6;
     draw();if(t<1)anim=requestAnimationFrame(frame);
   }
   anim=requestAnimationFrame(frame);
 }
  let current,trigger,revision=0;
 const watch=root.querySelector('.screening-film');
 const back=root.querySelector('.screening-back');
 watch.onclick=()=>{if(!video.paused){video.pause();return}if(!video.getAttribute('src'))video.src=current.film;video.play().catch(()=>{if(root.open)watch.textContent='Retry film'})};
 video.onplaying=()=>{video.hidden=false;watch.textContent='Pause film';draw()};
 video.onended=video.onpause=()=>watch.textContent='Watch film';
 video.onerror=()=>{if(root.open&&video.getAttribute('src')){video.hidden=true;watch.textContent='Retry film'}};
 back.onclick=()=>root.close();
 root.addEventListener('close',()=>{revision++;embedded?.remove();embedded=null;cancelAnimationFrame(anim);video.pause();video.removeAttribute('src');video.load();video.hidden=true;document.body.classList.remove('cinema-in-seat');trigger?.focus({preventScroll:true})});
 window.addEventListener('resize',()=>{if(root.open){screenScale=c.clientWidth/960;draw()}});
 base.onload=()=>{if(root.open)transition(current.index)};
 chair.onload=()=>{if(root.open)draw()};
 const seatMap=document.getElementById('cinema-map');
 if(seatMap){
   const warmup=new IntersectionObserver(entries=>{
     if(!entries.some(entry=>entry.isIntersecting))return;
     if(!base.src){base.src='auditorium-stage.jpg';chair.src='velvet-back.png'}
     warmup.disconnect();
   },{rootMargin:'400px'});
   warmup.observe(seatMap);
 }
 return function open(item,seatButton){
   const switching=root.open;
   if(switching){embedded?.remove();embedded=null;video.pause();video.removeAttribute('src');video.load()}
   const [prev,next]=root.querySelectorAll('.seat-switch button');
   prev.hidden=next.hidden=!item.previous&&!item.next;
   prev.setAttribute('aria-label',item.filmList?'Previous film':'Previous seat');next.setAttribute('aria-label',item.filmList?'Next film':'Next seat');
   prev.disabled=!item.previous;next.disabled=!item.next;
   prev.onclick=()=>item.onMove(item.previous);next.onclick=()=>item.onMove(item.next);
   current=item;trigger=seatButton;const id=++revision;
   poster?.remove();poster=new Image();poster.className='seated-poster';poster.hidden=true;poster.alt=item.title;c.before(poster);composed=false;video.hidden=true;ctx.clearRect(0,0,960,540);
   const seatLabel=root.querySelector('small'),picker=root.querySelector('.film-picker');
   seatLabel.textContent='Seat '+seatButton.dataset.seat;
   seatLabel.hidden=Boolean(item.filmList);picker.hidden=!item.filmList;
   picker.replaceChildren();
   if(item.filmList){
     item.filmList.forEach((film,i)=>picker.add(new Option((i+1)+' / '+item.filmList.length+' · '+film.title,film.id)));
     picker.value=item.projectId;picker.onchange=()=>item.onMove(picker.value)
   }
   root.querySelector('#screening-title').textContent=item.title;root.querySelector('#screening-title').setAttribute('aria-label','View project: '+item.title);root.querySelector('#screening-title').onclick=()=>{root.close();item.onProject()};
   const details=root.querySelector('.screening-details');
   details.onclick=()=>{root.close();item.onProject()};
   const gallery=root.querySelector('.screening-gallery');
   gallery.hidden=!item.photoCount;
   gallery.textContent=item.photoCount===1?'View photo':'View photos ('+item.photoCount+')';
   gallery.onclick=()=>{video.pause();if(embedded)embedded.src='about:blank';if(embedded)root.close();item.onGallery(()=>{if(root.open)root.close();item.onProject()})};
   watch.hidden=!item.film||Boolean(item.youtubeId);watch.textContent='Watch film';
   if(!switching)root.showModal();document.body.classList.add('cinema-in-seat');
   if(!base.src){base.src='auditorium-stage.jpg';chair.src='velvet-back.png'}
   transition(item.index);
   const image=poster,sources=item.photos.values();
   function nextPhoto(){if(id!==revision)return;const candidate=sources.next();if(!candidate.done)image.src=candidate.value}
   image.onload=()=>{if(id===revision){image.hidden=false;draw()}};
   image.onerror=nextPhoto;nextPhoto();
   if(item.youtubeId){
     embedded=document.createElement('iframe');embedded.className='screening-embed';embedded.title=item.title;
     embedded.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';embedded.allowFullscreen=true;embedded.referrerPolicy='strict-origin-when-cross-origin';
     embedded.src='https://www.youtube-nocookie.com/embed/'+item.youtubeId+'?playsinline=1&autoplay=1&mute=1';
     video.after(embedded);draw()
   }else if(item.film){video.muted=true;video.controls=true;video.src=item.film;video.play().catch(()=>{if(id===revision)watch.textContent='Watch film'})}
   if(!switching)back.focus({preventScroll:true});
 };
}
