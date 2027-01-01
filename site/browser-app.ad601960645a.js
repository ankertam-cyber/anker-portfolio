// Generated from the local module graph; no external runtime dependencies.
(()=>{
"use strict";
const m1=(()=>{
const filmChannels = [
  ['odd-world', 'ODD LITTLE WORLD'],
  ['hush', 'hushandwonder']
];

function filmChannel(project) {
  if (project.filmChannel !== undefined) return project.filmChannel;
  if (project.id.startsWith('owner-hush-')) return 'hush';
  if (project.id.startsWith('owner-film-')) return 'odd-world';
  return '';
}

return {filmChannels,filmChannel};
})();
const m2=(()=>{
function frameComparison(image, frame = {}) {
 const zoom = Math.max(1, Math.min(3, Number(frame.zoom) || 1));
 const position = axis => Math.max(0, Math.min(100, Number(frame[axis] ?? 50)));
 Object.assign(image.style, {position:'absolute', inset:'0', width:'100%', height:'100%', maxWidth:'none', objectFit:'cover', objectPosition:position('x')+'% '+position('y')+'%', transformOrigin:position('x')+'% '+position('y')+'%', transform:'scale('+zoom+')', clipPath:'none'});
}

return {frameComparison};
})();
const m3=(()=>{
function mountAuditorium(getMotion){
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

return {mountAuditorium};
})();
const m4=(()=>{
function normalizeDriveVideoInput(value){
 let url;try{url=new URL(String(value).trim());}catch{throw Error('請貼上 Google Drive 影片分享網址');}
 if(url.protocol!=='https:'||url.hostname!=='drive.google.com'||url.port||url.username||url.password)throw Error('請使用 drive.google.com 影片分享網址');
 const match=url.pathname.match(/^\/file\/d\/([\w-]{10,200})(?:\/(?:view|preview|edit))?\/?$/);
 const id=match?.[1]||(/^\/(?:open|uc)$/.test(url.pathname)?url.searchParams.get('id'):null);
 if(!id||!/^[-\w]{10,200}$/.test(id))throw Error('請貼單一影片嘅分享網址，唔係資料夾網址');
 const result=new URL('https://drive.google.com/file/d/'+id+'/preview'),key=url.searchParams.get('resourcekey');
 if(key){if(!/^[-\w]{1,200}$/.test(key))throw Error('Drive 分享網址不正確');result.searchParams.set('resourcekey',key);}return result.href;
}
function isDriveVideo(src){try{normalizeDriveVideoInput(src);return true;}catch{return false;}}
function mountDriveVideo(slot,{document:doc=slot?.ownerDocument||globalThis.document}={}){
 let frame=null;
 return {
  open(src,title='Google Drive video'){
   const url=normalizeDriveVideoInput(src);this.close();if(!slot)throw Error('Missing video slot');
   frame=doc.createElement('iframe');frame.src=url;frame.title=title;frame.allow='autoplay; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='no-referrer';frame.style.cssText='width:100%;height:100%;min-height:240px;border:0';slot.hidden=false;slot.append(frame);
  },
  close(){if(frame){frame.removeAttribute('src');frame.remove();frame=null;}}
 };
}

return {normalizeDriveVideoInput,isDriveVideo,mountDriveVideo};
})();
const m8=(()=>{
const GRAPHIC_KINDS=new Set(['graphic','graphics','rendering','render','design']);
const source=item=>typeof item==='string'?item:item?.src;
function unique(items,key){const seen=new Set();return items.filter(item=>{const value=key(item);if(!value||seen.has(value))return false;seen.add(value);return true;});}
function projectMedia(project){
  const films=unique((project?.videos||[]).filter(v=>v?.src).map(v=>({...v,type:v.type==='vimeo'?'vimeo':'video',mediaKind:'video'})),v=>v.src);
  const photos=[],graphics=[];
  for(const item of project?.images||[]){const src=source(item);if(!src)continue;const info={...(project.imageInfo?.[src]||{}),...(typeof item==='object'?item:{})};const mediaKind=String(info.mediaKind||'photo').toLowerCase();const image={...info,type:'image',src,mediaKind};(GRAPHIC_KINDS.has(mediaKind)?graphics:photos).push(image);}
  for(const item of project?.graphics||[]){const src=source(item);if(!src)continue;const info={...(project.imageInfo?.[src]||{}),...(typeof item==='object'?item:{})};graphics.push({...info,type:'image',src,mediaKind:info.mediaKind||'graphic'});}
  // One shared sequence for the cinema, project dialog and fullscreen viewer.
  // Neither a legacy images-first flag nor an array length can change this order.
  return [...films,...unique([...photos,...graphics],v=>v.src)];
}

function projectImages(project){return projectMedia(project).filter(item=>item.type==='image');}

return {projectMedia,projectImages};
})();
const m7=(()=>{
const {filmChannels}=m1;

const {projectMedia}=m8;

const {isDriveVideo}=m4;

const DRAFT_KEY='anker-portfolio-owner-draft-v1';
const PROFILE_DEFAULTS=Object.freeze({...{"caseMarquee":"The Originals","caseProgramme":"Studio programme","caseSection":"Apps & studio tools","caseBack":"Back to the board","caseDownload":"Download on the App Store"},name:'Anker Tam',role:'Creative Director',location:'Hong Kong',aboutTitle:'Hello,\nI’m Anker.',aboutIntro:'I’m Anker Tam, a Hong Kong-based Creative Director and Head of Design with 15 years of experience in visual communication, brand storytelling and experiential design.',aboutBody:'My work brings together concept development, spatial design, graphics and motion. I lead creative teams from the first pitch through design development and execution — shaping how an idea becomes an experience people can step into.',email:'ankertam@gmail.com',linkedin:'https://www.linkedin.com/in/anker-tam-a733a4266/',contactTitle:'Let’s make\nthe next show.',metaDescription:'Anker Tam, a Hong Kong-based Creative Director. A portfolio of brand experiences, events and spatial design.'});
const emptyContent=()=>({version:1,profile:{},order:[],overrides:{},additions:[]});
const clone=value=>JSON.parse(JSON.stringify(value));
function canonical(value){if(Array.isArray(value))return '['+value.map(canonical).join(',')+']';if(value&&typeof value==='object')return '{'+Object.keys(value).sort().map(k=>JSON.stringify(k)+':'+canonical(value[k])).join(',')+'}';return JSON.stringify(value);}
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const badKeys=new Set(['__proto__','prototype','constructor']);
const patchKeys=new Set(['title','year','category','location','cinema','description','hidden','media','story','youtubeId','filmChannel','originalType','storeUrl']);
const storyKeys=new Set(['eyebrow','intro','challenge','approach','role','outcome','highlights','stage','spotlight']);
function normalizeStory(story){return story===null?null:Object.fromEntries(Object.entries(story||{}).filter(([k])=>storyKeys.has(k)));}
const hasEmoji=text=>/[\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u20E3]/u.test(text.replaceAll('©',''));
function record(value,label){if(!value||typeof value!=='object'||Array.isArray(value))throw Error(label+' 格式不正確');for(const k of Object.keys(value))if(badKeys.has(k))throw Error('不支援嘅欄位名稱');}
function text(value,label,max=20000){if(typeof value!=='string'||value.length>max)throw Error(label+' 文字太長或格式不正確');if(hasEmoji(value))throw Error(label+' 唔可以包含 emoji');}
function safeMediaUrl(value){
 if(typeof value!=='string'||!value||/[\u0000-\u0020\\]/u.test(value))return false;
 if(value.startsWith('assets/')){try{return !decodeURIComponent(value).split('/').includes('..')&&!value.includes('?')&&!value.includes('#');}catch{return false;}}
 try{const url=new URL(value);return url.protocol==='https:'&&!url.username&&!url.password;}catch{return false;}
}
function normalizeMedia(item){
 const media={type:item.type==='vimeo'?'vimeo':item.type==='video'?'video':'image',src:item.src,mediaKind:item.type==='video'||item.type==='vimeo'?'video':['graphic','graphics','render','rendering','design'].includes(item.mediaKind)?'graphic':'photo'};
 for(const k of ['label','contribution','poster','thumbnail','alt','width','height','animated'])if(item[k]!==undefined)media[k]=item[k];
 return media;
}
function mediaRank(m){return m.type!=='image'?0:m.mediaKind==='graphic'?2:1;}
function orderedMedia(items){return items.map(normalizeMedia).sort((a,b)=>mediaRank(a)-mediaRank(b));}
function normalizeVimeoInput(value){
 const url=new URL(value.trim());
 if(url.protocol!=='https:'||url.username||url.password)throw Error('請輸入有效嘅 HTTPS Vimeo 網址');
 if(['vimeo.com','www.vimeo.com'].includes(url.hostname)){
  const match=url.pathname.match(/^\/(\d+)(?:\/([a-zA-Z0-9]+))?\/?$/);if(!match)throw Error('請貼上個別 Vimeo 影片網址');
  url.hostname='player.vimeo.com';url.pathname='/video/'+match[1];if(match[2])url.searchParams.set('h',match[2]);
 }
 if(url.hostname!=='player.vimeo.com'||!/^\/video\/[1-9]\d*\/?$/.test(url.pathname))throw Error('Vimeo 網址格式不正確');
 return url.href;
}
function validateMedia(items){
 if(!Array.isArray(items)||items.length>2000)throw Error('素材清單格式不正確');
 const seen=new Set();let previous=-1;
 for(const item of items){record(item,'素材');if(!['image','video','vimeo'].includes(item.type)||!safeMediaUrl(item.src))throw Error('素材需要有效嘅 HTTPS 網址或現有 assets 路徑');
  if(seen.has(item.src))throw Error('同一作品唔可以重複加入相同素材');seen.add(item.src);
  const rank=mediaRank(item);if(rank<previous)throw Error('素材次序需要保持：影片、相片、設計圖');previous=rank;
  if(item.type==='vimeo'&&normalizeVimeoInput(item.src)!==item.src)throw Error('請使用 Vimeo player 網址');
  if(item.type==='video'&&!isDriveVideo(item.src)&&!/\.(mp4|webm)(?:[?#]|$)/i.test(item.src))throw Error('影片請用 MP4／WebM、Vimeo 或 Google Drive 影片分享網址');
  for(const k of ['poster','thumbnail'])if(item[k]&&!safeMediaUrl(item[k]))throw Error('封面圖片網址不正確');
  for(const k of ['label','contribution','alt'])if(item[k]!==undefined)text(item[k],'素材文字',4000);
  for(const k of ['width','height'])if(item[k]!==undefined&&(!Number.isFinite(item[k])||item[k]<1||item[k]>30000))throw Error('素材尺寸不正確');
 }
}
function validatePatch(patch){
 record(patch,'作品');for(const k of Object.keys(patch))if(!patchKeys.has(k))throw Error('不支援嘅作品欄位：'+k);
 for(const k of ['title','year','category','location','description'])if(own(patch,k))text(patch[k],'作品 '+k,k==='description'?20000:1000);
 if(own(patch,'title')&&!patch.title.trim())throw Error('作品名稱唔可以留空');
 if(own(patch,'cinema')&&!['c1','c2','c3','c4'].includes(patch.cinema))throw Error('請選擇影院');
 if(own(patch,'originalType')&&!['app','tool'].includes(patch.originalType))throw Error('請選擇 App 或工具');
 if(own(patch,'storeUrl')&&patch.storeUrl&&!/^https:\/\/apps\.apple\.com\/[^\s]+\/id\d+([?#].*)?$/.test(patch.storeUrl))throw Error('請輸入 Apple App Store 作品網址');
 if(own(patch,'filmChannel')&&patch.filmChannel!==''&&!filmChannels.some(([key])=>key===patch.filmChannel))throw Error('請選擇有效影片頻道');
 if(own(patch,'youtubeId')&&(typeof patch.youtubeId!=='string'||(patch.youtubeId&&!/^[a-zA-Z0-9_-]{11}$/.test(patch.youtubeId))))throw Error('YouTube 影片編號不正確');
 if(own(patch,'hidden')&&typeof patch.hidden!=='boolean')throw Error('作品顯示狀態不正確');
 if(own(patch,'media'))validateMedia(patch.media);
 if(own(patch,'story')&&patch.story!==null){record(patch.story,'Case study');for(const [k,v]of Object.entries(patch.story)){if(!storyKeys.has(k))throw Error('不支援嘅 Case study 欄位');if(k==='highlights'){if(!Array.isArray(v)||v.length>30)throw Error('重點格式不正確');v.forEach(s=>text(s,'Case study 重點',1000));}else if(k==='spotlight'){if(typeof v!=='boolean')throw Error('精選狀態不正確');}else text(v,'Case study '+k);}}
}
function validateContent(doc,entries=[]){
 record(doc,'網站內容');if(doc.version!==1)throw Error('唔支援呢個草稿版本');
 for(const k of Object.keys(doc))if(!['version','revision','updatedAt','profile','order','overrides','additions','deletedProjects','library','posters','comparisons'].includes(k))throw Error('不支援嘅網站內容欄位');
 record(doc.profile,'個人簡介');record(doc.overrides,'作品修改');
 for(const [k,v]of Object.entries(doc.profile)){if(!own(PROFILE_DEFAULTS,k))throw Error('不支援嘅個人簡介欄位');text(v,'個人簡介 '+k);if(['name','aboutTitle','contactTitle'].includes(k)&&!v.trim())throw Error('名稱或標題唔可以留空');}
 if(doc.profile.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(doc.profile.email))throw Error('電郵地址格式不正確');
 if(doc.profile.linkedin&&(!safeMediaUrl(doc.profile.linkedin)||!['linkedin.com','www.linkedin.com'].includes(new URL(doc.profile.linkedin).hostname)))throw Error('請輸入有效嘅 LinkedIn HTTPS 網址');
 for(const k of ['revision','updatedAt'])if(doc[k]!==undefined)text(doc[k],'版本資料',100);
 if(!Array.isArray(doc.additions)||doc.additions.length>300||!Array.isArray(doc.order)||doc.order.length>1000)throw Error('作品清單格式不正確');
 const ids=new Set(entries.map(p=>p.id));
 for(const p of doc.additions){record(p,'新增作品');if(typeof p.id!=='string'||!/^owner-[a-zA-Z0-9-]{5,80}$/.test(p.id)||ids.has(p.id))throw Error('新增作品編號重複或不正確');ids.add(p.id);const {id,...patch}=p;validatePatch(patch);if(!p.title?.trim())throw Error('新增作品需要名稱');}
 if(doc.deletedProjects!==undefined){
  if(!Array.isArray(doc.deletedProjects)||new Set(doc.deletedProjects).size!==doc.deletedProjects.length||doc.deletedProjects.some(id=>!ids.has(id)))throw Error("已刪除作品清單不正確");
  for(const id of doc.deletedProjects)ids.delete(id);
 }
 if(doc.comparisons!==undefined){
  if(!Array.isArray(doc.comparisons)||doc.comparisons.length>100)throw Error('對照圖清單格式不正確');
  for(const item of doc.comparisons)if(!item||!ids.has(item.target)||!safeMediaUrl(item.before)||!safeMediaUrl(item.after))throw Error('請為每組對照揀作品並上傳 Before 同 After。');
 }
 if(doc.posters!==undefined){
  if(!Array.isArray(doc.posters)||doc.posters.length>100)throw Error('海報清單格式不正確');
  for(const p of doc.posters){
   if(!p||typeof p.title!=='string'||!p.title.trim()||!safeMediaUrl(p.image)||!['showing','encore','upcoming'].includes(p.status)||!(ids.has(p.target)||p.target==='originals'))throw Error('請填寫海報名稱、有效圖片網址及目的作品');
  }
 }
 const orderIds=new Set();for(const id of doc.order){if(!ids.has(id)||orderIds.has(id))throw Error('作品排序包含重複或未知作品');orderIds.add(id);}
 for(const [id,patch]of Object.entries(doc.overrides)){if(!ids.has(id))throw Error('草稿包含已不存在嘅作品，請重新載入正式內容');validatePatch(patch);}
 if(doc.library!==undefined){record(doc.library,'素材庫');if(Object.keys(doc.library).some(k=>!['items','removed','purged'].includes(k)))throw Error('不支援嘅素材庫欄位');validateMedia(doc.library.items);for(const key of ['removed','purged']){const values=doc.library[key]??(key==='purged'?[]:null);if(!Array.isArray(values)||values.length>6000||new Set(values).size!==values.length||values.some(src=>!safeMediaUrl(src)))throw Error('素材庫移除清單不正確');}}
 if(new TextEncoder().encode(JSON.stringify(doc)).length>900000)throw Error('草稿超過 900 KB，請減少重複素材資料');
 return true;
}
function editableEntries(entries,doc){
 const all=[...entries,...doc.additions.map(p=>({images:[],videos:[],graphics:[],imageInfo:{},publicationStatus:'published',...p}))];
 const positions=new Map(doc.order.map((id,i)=>[id,i]));
 const removed=new Set([...(doc.library?.removed||[]),...(doc.library?.purged||[])]);
 const deleted=new Set(doc.deletedProjects||[]);
 return all.filter(p=>!deleted.has(p.id)).map(p=>{const result={...p,...doc.overrides[p.id]};if(result.media||removed.size){const media=orderedMedia(result.media||projectMedia(result)).filter(m=>!removed.has(m.src)).map(m=>{for(const key of ['poster','thumbnail'])if(removed.has(m[key]))delete m[key];return m;});result.videos=media.filter(m=>m.type!=='image');result.images=media.filter(m=>m.type==='image'&&m.mediaKind!=='graphic').map(m=>m.src);result.graphics=media.filter(m=>m.type==='image'&&m.mediaKind==='graphic');result.imageInfo=Object.fromEntries(media.filter(m=>m.type==='image').map(m=>[m.src,m]));}return result;}).sort((a,b)=>(positions.get(a.id)??1e6)-(positions.get(b.id)??1e6));
}
function libraryInventory(entries,doc){
 const purged=new Set(doc.library?.purged||[]),records=new Map(),remember=item=>{if(item?.src&&!purged.has(item.src)&&!records.has(item.src))records.set(item.src,{...normalizeMedia(item),projectIds:[],removed:false});};
 for(const p of entries)projectMedia(p).forEach(remember);
 for(const p of doc.additions)if(p.media)p.media.forEach(remember);
 for(const patch of Object.values(doc.overrides))if(patch.media)patch.media.forEach(remember);
 for(const item of doc.library?.items||[])remember(item);
 const unfiltered={...doc,library:{items:doc.library?.items||[],removed:[],purged:[...purged]}};
 for(const p of editableEntries(entries,unfiltered))for(const item of projectMedia(p))for(const src of [item.src,item.poster,item.thumbnail]){const record=records.get(src);if(record&&!record.projectIds.includes(p.id))record.projectIds.push(p.id);}
 const removed=new Set(doc.library?.removed||[]);return [...records.values()].map(item=>({...item,removed:removed.has(item.src)}));
}
function applyContent(entries,doc){validateContent(doc,entries);const visible=editableEntries(entries,doc).filter(p=>!p.hidden);if(!visible.length)throw Error('至少需要保留一個顯示中嘅作品');return visible;}
function mediaForEditor(project){return orderedMedia(projectMedia(project));}
function changeSummary(before,after,entries){
 const changes=[];if(canonical(before.profile)!==canonical(after.profile))changes.push('更新個人簡介／聯絡資料');
 if(canonical(before.library||{})!==canonical(after.library||{})){const old=new Set(before.library?.removed||[]),next=new Set(after.library?.removed||[]),deleted=[...next].filter(src=>!old.has(src)).length,restored=[...old].filter(src=>!next.has(src)).length;changes.push('更新素材庫'+(deleted?'：移除 '+deleted+' 個素材':'')+(restored?'：還原 '+restored+' 個素材':'')+((after.library?.purged||[]).filter(src=>!before.library?.purged?.includes(src)).length?'；發佈時永久刪除 '+(after.library?.purged||[]).filter(src=>!before.library?.purged?.includes(src)).length+' 個素材原檔':'（原檔保留）'));}
 if(canonical(before.order)!==canonical(after.order))changes.push('調整作品排序');
 if(canonical(before.comparisons??null)!==canonical(after.comparisons??null))changes.push("更新作品對照圖");
 if(canonical(before.posters??null)!==canonical(after.posters??null))changes.push('更新海報牆／排列次序');
 const old=new Map(editableEntries(entries,before).map(p=>[p.id,p]));
 for(const p of editableEntries(entries,after)){const prev=old.get(p.id);if(!prev){changes.push('新增作品：'+p.title+(p.hidden?'（隱藏）':''));continue;}if(canonical(p)===canonical(prev))continue;const labels=[];if(p.title!==prev.title)labels.push('改名');if(Boolean(p.hidden)!==Boolean(prev.hidden))labels.push(p.hidden?'隱藏':'重新顯示');if(canonical(mediaForEditor(p))!==canonical(mediaForEditor(prev)))labels.push('素材／排序');if(!labels.length)labels.push('文字／設定');changes.push(p.title+'：'+labels.join('、'));}
 for(const [id,p]of old)if(!editableEntries(entries,after).some(x=>x.id===id))changes.push('刪除作品：'+p.title);
 return changes;
}

return {DRAFT_KEY,PROFILE_DEFAULTS,emptyContent,clone,canonical,normalizeStory,hasEmoji,safeMediaUrl,normalizeMedia,mediaRank,orderedMedia,normalizeVimeoInput,validateContent,editableEntries,libraryInventory,applyContent,mediaForEditor,changeSummary};
})();
const m6=(()=>{
const PREFIX='https://raw.githubusercontent.com/ankertam-cyber/anker-portfolio/main/';
function uploadedRepoPath(source){
 if(typeof source!=='string'||!source.startsWith(PREFIX))return null;
 const path=source.slice(PREFIX.length);
 return /^media-uploads\/[A-Za-z0-9_-]{1,90}\/[A-Za-z0-9_-]{5,120}(?:-preview)?\.(?:jpe?g|png|webp|gif|avif|mp4)$/.test(path)?path:null;
}
function uploadedMediaUrl(path){const source=PREFIX+path;if(uploadedRepoPath(source)!==path)throw Error('上載檔案路徑不正確');return source;}
function referencedMediaSources(content){
 const sources=new Set(),remember=item=>{for(const value of [item?.src,item?.thumbnail,item?.poster])if(typeof value==='string')sources.add(value);};
 for(const project of [...Object.values(content.overrides||{}),...(content.additions||[])])for(const item of project.media||[])remember(item);
 for(const item of content.library?.items||[])remember(item);
 for(const row of content.comparisons||[]){sources.add(row.before);sources.add(row.after)}
 return sources;
}
const {libraryInventory}=m7;

function uploadedDeletionPaths(before,after,entries=[]){
 const deleted=new Set((after.library?.purged||[]).filter(src=>!before.library?.purged?.includes(src))),surviving=new Set(),result=new Set();
 for(const item of libraryInventory(entries,after))for(const src of [item.src,item.thumbnail,item.poster])if(src)surviving.add(src);
 for(const src of deleted){const path=uploadedRepoPath(src);if(path)result.add(path);}
 for(const item of libraryInventory(entries,before))if(deleted.has(item.src))for(const src of [item.thumbnail,item.poster]){const path=uploadedRepoPath(src);if(path&&!surviving.has(src))result.add(path);}
 return [...result];
}

function uploadedVideoPlaybackPath(src){const path=uploadedRepoPath(src);return path?.endsWith('.mp4')?'assets/uploaded-video-v1/'+path.slice('media-uploads/'.length):null;}

return {uploadedRepoPath,uploadedMediaUrl,referencedMediaSources,uploadedDeletionPaths,uploadedVideoPlaybackPath};
})();
const m9=(()=>{
// Generated from the verified source manifest; source identities remain stable.
const NATIVE_VIDEO_FILES=[
  [
    "assets/imported/o0/instagram/C1WIwn-v-RB.mp4",
    "C1WIwn-v-RB-111ac9dc49eb30123ada.mp4"
  ],
  [
    "assets/imported/o0/instagram/C3SFingPYGT-02.mp4",
    "C3SFingPYGT-02-ddaffd56ec5a730df26b.mp4"
  ],
  [
    "assets/imported/o0/instagram/C3PCWcOvwOs-02.mp4",
    "C3PCWcOvwOs-02-0b452866fdaccdecae8d.mp4"
  ],
  [
    "assets/imported/o0/instagram/C3MrgtnPxId-02.mp4",
    "C3MrgtnPxId-02-60098fb9d15c49fef0d2.mp4"
  ],
  [
    "assets/imported/o0/instagram/C2_uThcvajX-03.mp4",
    "C2_uThcvajX-03-c975bb3ebd82b3d42705.mp4"
  ],
  [
    "assets/imported/o0/instagram/C2ef5ktvMte-03.mp4",
    "C2ef5ktvMte-03-a35a57b16dc7be48d6ee.mp4"
  ],
  [
    "assets/portfolio/1izI9spxl5fjwdvyw8g6iowBpPPAE5p0j/drive-1R6AlKHiVkv3E4K-zt_t6EaPFaw_p2g_I.mp4",
    "drive-1R6AlKHiVkv3E4K-zt_t6EaPFaw_p2g_I-f474fc3099e7d44262e7.mp4"
  ],
  [
    "assets/portfolio/1izI9spxl5fjwdvyw8g6iowBpPPAE5p0j/drive-1H22AJca1Wjc3FmgDuU3QA_6JuP8NlVJQ.mp4",
    "drive-1H22AJca1Wjc3FmgDuU3QA_6JuP8NlVJQ-43d08f4f97f437b2fefe.mp4"
  ],
  [
    "assets/portfolio/1izI9spxl5fjwdvyw8g6iowBpPPAE5p0j/drive-1Klab2gSGKNFf71PyuHhHdqYMGGVbULDF.mp4",
    "drive-1Klab2gSGKNFf71PyuHhHdqYMGGVbULDF-f99fc51a01ad509083e2.mp4"
  ],
  [
    "assets/portfolio/1izI9spxl5fjwdvyw8g6iowBpPPAE5p0j/6e422e_673a66651a714533a59b6983c87a429b.mp4",
    "6e422e_673a66651a714533a59b6983c87a429b-07e341c7e1873d7b7a42.mp4"
  ],
  [
    "assets/portfolio/1izI9spxl5fjwdvyw8g6iowBpPPAE5p0j/at-4db186_6329f7b225ef43819ebefaf4c32bd52f.mp4",
    "at-4db186_6329f7b225ef43819ebefaf4c32bd52f-b4fec20cb2bd7f5902c6.mp4"
  ],
  [
    "assets/portfolio/1izI9spxl5fjwdvyw8g6iowBpPPAE5p0j/at-4db186_d427f49186e44323b1f52f00231c3bfb.mp4",
    "at-4db186_d427f49186e44323b1f52f00231c3bfb-1d5cc46f34b5b081f088.mp4"
  ],
  [
    "assets/portfolio/1izI9spxl5fjwdvyw8g6iowBpPPAE5p0j/at-4db186_0f4863627d004dd49ab476767f96ae51.mp4",
    "at-4db186_0f4863627d004dd49ab476767f96ae51-9f0d6a8f87853c00be5f.mp4"
  ],
  [
    "assets/portfolio/1XVL41h99QcZDcYzZfl28SbsFy4QJNh4_/6e422e_0eadacdf9135482dac879bd4996c38ed.mp4",
    "6e422e_0eadacdf9135482dac879bd4996c38ed-81515356d82a6e2ab045.mp4"
  ],
  [
    "assets/portfolio/1XVL41h99QcZDcYzZfl28SbsFy4QJNh4_/6e422e_b27e3649818043ff8d9cadf0e56b91e3.mp4",
    "6e422e_b27e3649818043ff8d9cadf0e56b91e3-89492c54b8c967f5e55b.mp4"
  ],
  [
    "assets/imported/o2/drive/1udjxeUOTTabvdqfMdMThdgJynF8aPtZ9.mp4",
    "1udjxeUOTTabvdqfMdMThdgJynF8aPtZ9-e85842de7145708d6b0a.mp4"
  ],
  [
    "assets/portfolio/19XhwSYzZ8gheZZVxhBB17S0_IruFdHeW/6e422e_c5708023668443d19b192b7db9d3c7eb.mp4",
    "6e422e_c5708023668443d19b192b7db9d3c7eb-21a1bdafcf94494b3164.mp4"
  ],
  [
    "assets/imported/o3/instagram/instagram-DVyFqafCIy3.mp4",
    "instagram-DVyFqafCIy3-ef7707e3fa616bf39a8c.mp4"
  ],
  [
    "assets/portfolio/1suawVT8NiDvCSslbqgJEKl84YRrUIBXc/drive-1qaaOQD7_jcjnpuUnOB0-5tFLmhQlEiSg.mp4",
    "drive-1qaaOQD7_jcjnpuUnOB0-5tFLmhQlEiSg-b8eeef7754f53261dcfa.mp4"
  ],
  [
    "assets/portfolio/1suawVT8NiDvCSslbqgJEKl84YRrUIBXc/drive-1dexoK5s4AVr_QvvEnAGFLtEAhLD79Szq.mp4",
    "drive-1dexoK5s4AVr_QvvEnAGFLtEAhLD79Szq-17880a0e440eda7e581f.mp4"
  ],
  [
    "assets/portfolio/1n04gvbm6RQ8Jskp3ixGfLvlIgFslv8td/drive-1lI68opSN-xw0f6Z4Owy8YOXQMLLHglV5.mp4",
    "drive-1lI68opSN-xw0f6Z4Owy8YOXQMLLHglV5-39f9930cc1536bbabc4c.mp4"
  ],
  [
    "assets/portfolio/1n04gvbm6RQ8Jskp3ixGfLvlIgFslv8td/drive-1pIJDIr_7nX4lJpzkMa9MYq4N7l1DFUUu.mp4",
    "drive-1pIJDIr_7nX4lJpzkMa9MYq4N7l1DFUUu-0a4517850c8eb326931b.mp4"
  ],
  [
    "assets/imported/o16/drive/1C9qvaTos7XOfqsj24NgWExQJ1keH5pik.mp4",
    "1C9qvaTos7XOfqsj24NgWExQJ1keH5pik-58af94ffb08ee50915a8.mp4"
  ],
  [
    "assets/portfolio/1GfyV3sNkUN5jf38IkIePWYTmgj-64lX0/6e422e_0cfd4661b67846cfad7a95358a630d41.mp4",
    "6e422e_0cfd4661b67846cfad7a95358a630d41-0dbda26b73945589b8ea.mp4"
  ],
  [
    "assets/imported/o17/instagram/instagram-DP6CAPHCQmq.mp4",
    "instagram-DP6CAPHCQmq-f9f7cfa37d2a964cd097.mp4"
  ],
  [
    "assets/imported/o18/instagram/DBQ0sQlvFIb.mp4",
    "DBQ0sQlvFIb-9e6d185bbd1eba35100e.mp4"
  ],
  [
    "assets/imported/o18/instagram/DBQyw2OvSxl.mp4",
    "DBQyw2OvSxl-0e1bee2998c0b7cd05b8.mp4"
  ],
  [
    "assets/imported/o18/drive/15lYluqLRmg_5DUJu5Kq7W2yRwPZx8Xv4.mp4",
    "15lYluqLRmg_5DUJu5Kq7W2yRwPZx8Xv4-9a7ddce0c194b2bd4220.mp4"
  ],
  [
    "assets/imported/o18/drive/13AHdZ511S482kZwWPjAKuAYllKa2tkIF.mp4",
    "13AHdZ511S482kZwWPjAKuAYllKa2tkIF-b78fa7b215deca90f004.mp4"
  ],
  [
    "assets/imported/o18/drive/1TQ7I8_jlBmgpfXO-qEQD7ZG7nMR6FJIB.mp4",
    "1TQ7I8_jlBmgpfXO-qEQD7ZG7nMR6FJIB-8b736e9466d3a60791d3.mp4"
  ],
  [
    "assets/imported/o18/drive/1wyLGM65DsWcPqPmIICE8ZQsit5rMqker.mp4",
    "1wyLGM65DsWcPqPmIICE8ZQsit5rMqker-b1144cf7f7698b471585.mp4"
  ],
  [
    "assets/portfolio/1TbCipQqe25zIREgvrAMoD9TyQuNkDiUp/6e422e_410ee44c52fc47b28a84c43c57e79073.mp4",
    "6e422e_410ee44c52fc47b28a84c43c57e79073-94a7e896199f162d7953.mp4"
  ],
  [
    "assets/portfolio/1TbCipQqe25zIREgvrAMoD9TyQuNkDiUp/6e422e_e3ba729a7fac4cfabc4078394329e790.mp4",
    "6e422e_e3ba729a7fac4cfabc4078394329e790-3f7364b7ae451dc7ed51.mp4"
  ],
  [
    "assets/portfolio/1TbCipQqe25zIREgvrAMoD9TyQuNkDiUp/6e422e_5447b89768a74c59a991d6f073c3ab9c.mp4",
    "6e422e_5447b89768a74c59a991d6f073c3ab9c-c1e275586f029ed68c81.mp4"
  ],
  [
    "assets/portfolio/1TbCipQqe25zIREgvrAMoD9TyQuNkDiUp/6e422e_ef03512e972b477fa09420b7e56395fb.mp4",
    "6e422e_ef03512e972b477fa09420b7e56395fb-77f3791fd736867c223f.mp4"
  ],
  [
    "assets/portfolio/1TbCipQqe25zIREgvrAMoD9TyQuNkDiUp/6e422e_18e1195c6d5a42028e30e11c3dbcb2a2.mp4",
    "6e422e_18e1195c6d5a42028e30e11c3dbcb2a2-a9d134290f2340cfddc5.mp4"
  ],
  [
    "assets/imported/o21/instagram/DH-tWnjv0rp.mp4",
    "DH-tWnjv0rp-326b41d78451f0620357.mp4"
  ],
  [
    "assets/imported/o28/instagram/DEO5uapvfws.mp4",
    "DEO5uapvfws-0968613021f4be259f09.mp4"
  ],
  [
    "assets/imported/o28/instagram/instagram-DEO5f_jvDOm.mp4",
    "instagram-DEO5f_jvDOm-b0df734cfc1feb9d76d7.mp4"
  ],
  [
    "assets/imported/o28/drive/1hJibXUOQKKCLwR9vLIVcZLsVsc1nn8JP.mp4",
    "1hJibXUOQKKCLwR9vLIVcZLsVsc1nn8JP-db42dddf796df27f2664.mp4"
  ],
  [
    "assets/portfolio/1wko49Yx2Tdk96dN_Tfj0HwOk9g5tKikO/6e422e_9eeaf24864d24bcebbd995e052e62b13.mp4",
    "6e422e_9eeaf24864d24bcebbd995e052e62b13-54898057360dd96321bf.mp4"
  ],
  [
    "assets/portfolio/1SiSlf2IXvBazwkCHEaWh4eS0d3nY0GW4/drive-1UT2ocyI_R89L55vxR3kNHB-fQXdcNgjn.mp4",
    "drive-1UT2ocyI_R89L55vxR3kNHB-fQXdcNgjn-a8adf8104ea47da8185a.mp4"
  ],
  [
    "assets/portfolio/1SiSlf2IXvBazwkCHEaWh4eS0d3nY0GW4/drive-13gc0fN1Zsl_pnxjEFTcSXpLmR34lVrKB.mp4",
    "drive-13gc0fN1Zsl_pnxjEFTcSXpLmR34lVrKB-f41296f999c6eb5f5b63.mp4"
  ],
  [
    "assets/portfolio/1SiSlf2IXvBazwkCHEaWh4eS0d3nY0GW4/drive-1wYrj81TuFMGJl2PHa1WI4R6tq1I0fjT-.mp4",
    "drive-1wYrj81TuFMGJl2PHa1WI4R6tq1I0fjT--9504641d2b5b09b26dd0.mp4"
  ],
  [
    "assets/imported/o27/instagram/C1B6TI4vNtW.mp4",
    "C1B6TI4vNtW-73dc77ade847ef7b7845.mp4"
  ],
  [
    "assets/portfolio/1QdTb7ehS2_qHHy2mV5aVoLTsHdG9zE1I/drive-1kaEmINALsbk1-tXoQY0zjtF7BkBnKhe0.mp4",
    "drive-1kaEmINALsbk1-tXoQY0zjtF7BkBnKhe0-9c9edb34f509462e9827.mp4"
  ],
  [
    "assets/portfolio/1QdTb7ehS2_qHHy2mV5aVoLTsHdG9zE1I/drive-1XiTOhxZm0jd90awRWdDlx92OIyQXywCg.mp4",
    "drive-1XiTOhxZm0jd90awRWdDlx92OIyQXywCg-8b071bedcb4c7d3af4fd.mp4"
  ],
  [
    "assets/portfolio/1QdTb7ehS2_qHHy2mV5aVoLTsHdG9zE1I/at-c56b0a_d5d38cb6edc742a39b2ce5cd1da30ccd.mp4",
    "at-c56b0a_d5d38cb6edc742a39b2ce5cd1da30ccd-d3cdc54642ce5a6399f0.mp4"
  ],
  [
    "assets/portfolio/1QdTb7ehS2_qHHy2mV5aVoLTsHdG9zE1I/at-c56b0a_bdf95a2b56a2481b8cb69a11e9c655bd.mp4",
    "at-c56b0a_bdf95a2b56a2481b8cb69a11e9c655bd-48f0d776c41faca4912b.mp4"
  ],
  [
    "assets/portfolio/1QdTb7ehS2_qHHy2mV5aVoLTsHdG9zE1I/at-c56b0a_d7f6ae99d4ff42d7b4a15c09b489ff09.mp4",
    "at-c56b0a_d7f6ae99d4ff42d7b4a15c09b489ff09-0fb106329ede27028795.mp4"
  ],
  [
    "assets/portfolio/1-Vx_mcZ1c_Y30Z28EWpi7lRqFVIEEwCx/drive-1sO43Abu60GbefFhgQxKnKC6ucjYzebQH.mp4",
    "drive-1sO43Abu60GbefFhgQxKnKC6ucjYzebQH-03a6d9db449bf7b2e7c1.mp4"
  ],
  [
    "assets/portfolio/1-Vx_mcZ1c_Y30Z28EWpi7lRqFVIEEwCx/at-76e122_1e0c4ac528224d3d9d046e2a30a7fcc9.mp4",
    "at-76e122_1e0c4ac528224d3d9d046e2a30a7fcc9-7661f4df6a9eb7f5656e.mp4"
  ],
  [
    "assets/portfolio/1-Vx_mcZ1c_Y30Z28EWpi7lRqFVIEEwCx/at-76e122_26f87060842f4a619996ccc23a836a3e.mp4",
    "at-76e122_26f87060842f4a619996ccc23a836a3e-d9d56eaa73e5a2431bb7.mp4"
  ],
  [
    "assets/imported/o32/instagram/C0Q_mL3vUAC.mp4",
    "C0Q_mL3vUAC-895fc382b1edbbcd3b82.mp4"
  ],
  [
    "assets/imported/o32/drive/1ukUr3ODRSlOi1BJjOt8wl5-FASe0okBD.mp4",
    "1ukUr3ODRSlOi1BJjOt8wl5-FASe0okBD-85ad0d5515c2839cfc42.mp4"
  ],
  [
    "assets/imported/o32/drive/1BcSucVNc9_t6kDi_Kz2J4y01YfvK8bBt.mp4",
    "1BcSucVNc9_t6kDi_Kz2J4y01YfvK8bBt-ca553870a176fbd78b23.mp4"
  ],
  [
    "assets/portfolio/15PAo02r-yt3T4yBWmMfjtvOQAB4Xi-hq/6e422e_cd3b146174524099b6de7937bf7ee62d.mp4",
    "6e422e_cd3b146174524099b6de7937bf7ee62d-21e818a4bb60ef016b2d.mp4"
  ],
  [
    "assets/portfolio/15PAo02r-yt3T4yBWmMfjtvOQAB4Xi-hq/6e422e_d2f739179d7c49f6b8add9e5292dfb79.mp4",
    "6e422e_d2f739179d7c49f6b8add9e5292dfb79-eaefa67739428bb757a5.mp4"
  ],
  [
    "assets/imported/o33/instagram/C0lLl23vr6u.mp4",
    "C0lLl23vr6u-09a2abcc546e75e3a4a0.mp4"
  ],
  [
    "assets/imported/o33/drive/144rezPqGCX559ZlFMSnmLZ_H6Ymx4sXH.mp4",
    "144rezPqGCX559ZlFMSnmLZ_H6Ymx4sXH-4232f4bc9d9c3a7c3bcf.mp4"
  ],
  [
    "assets/portfolio/13U1vCVeJMizkXMamFXhcSUfER4dMg8RI/6e422e_6066de373be2408ea3cab64744d8d5df.mp4",
    "6e422e_6066de373be2408ea3cab64744d8d5df-a974e90a5ad9f17feb90.mp4"
  ],
  [
    "assets/imported/o34/instagram/ClOQCdCrWf3.mp4",
    "ClOQCdCrWf3-48bc725692c925257d01.mp4"
  ],
  [
    "assets/imported/o34/drive/16UJANQ1MSjKaN1XC8cUlsIs4l5iMiY6W.mp4",
    "16UJANQ1MSjKaN1XC8cUlsIs4l5iMiY6W-428dac9d2656bd91ce52.mp4"
  ],
  [
    "assets/portfolio/1_Kw87ovGpiZaIlxf7IErssUdoZ3X14oE/6e422e_06bfad2d450b453cb4939545f931d9f2.mp4",
    "6e422e_06bfad2d450b453cb4939545f931d9f2-4825ab65b700acb6cb69.mp4"
  ],
  [
    "assets/imported/o36/instagram/CfTNpolNrMp.mp4",
    "CfTNpolNrMp-1cf91577c94dd0d75fb5.mp4"
  ],
  [
    "assets/portfolio/1mXDiXFnazJ836O_QmpJhfo-YOEgkj5Bq/at-52e2da_6344615d79544622b3db80a650e84180.mp4",
    "at-52e2da_6344615d79544622b3db80a650e84180-b6ba2d3acdebaa64d544.mp4"
  ],
  [
    "assets/imported/o39/drive/108IxcJePyZR4BF5QpjzX9ONRd2A0HLSX.mp4",
    "108IxcJePyZR4BF5QpjzX9ONRd2A0HLSX-d4ae2683ddc35c621800.mp4"
  ],
  [
    "assets/portfolio/1MKyea3H-xjJghrxSm9HO-Zz9n3l4heaH/at-52e2da_007a7548effd46a287d77cd2e48fd4e1.mp4",
    "at-52e2da_007a7548effd46a287d77cd2e48fd4e1-1a616566b8694c5df6fe.mp4"
  ],
  [
    "assets/imported/o41/instagram/Cmx9c9RJtuV.mp4",
    "Cmx9c9RJtuV-695454e906555d5acab0.mp4"
  ],
  [
    "assets/portfolio/1zgvgf7nFR3YSS9hyUBtbHW1ov6sM6w0k/drive-1Xc8Sw7Q-4oXyWeTVBuke0WIq6f3CzBLl.mp4",
    "drive-1Xc8Sw7Q-4oXyWeTVBuke0WIq6f3CzBLl-8444fbd0140100041e2a.mp4"
  ],
  [
    "assets/portfolio/at-xrj9r/at-52e2da_ab25ca98d56b4831ae7165b4f225c6ef.mp4",
    "at-52e2da_ab25ca98d56b4831ae7165b4f225c6ef-eff0f0efd0f3198909ed.mp4"
  ],
  [
    "assets/imported/o44/drive/15yUmT8ROhF2nPdcvzvdRkL8E8weaMNtR.mp4",
    "15yUmT8ROhF2nPdcvzvdRkL8E8weaMNtR-423558b499ea3003a178.mp4"
  ],
  [
    "assets/portfolio/1R3_LaXZYXtwEW6W7xxrHkB7byCUN6Tjl/6e422e_176a3b5a717f4f0481f3ce37cb074470.mp4",
    "6e422e_176a3b5a717f4f0481f3ce37cb074470-bb296270096f39debb95.mp4"
  ],
  [
    "assets/portfolio/wix-35f86cde-dd04-4071-9dea-a3d755da871e/6e422e_4a6904ffaff74db68a93fb3c9fe92812.mp4",
    "6e422e_4a6904ffaff74db68a93fb3c9fe92812-1e976a3a8e17d394aa7a.mp4"
  ],
  [
    "assets/portfolio/1VvuqxdUW2jjzA5e_ndIebagvWs795-I2/drive-1BZwd0SQdjhqDOZ8k1377MCWOJl_tOc_G.mp4",
    "drive-1BZwd0SQdjhqDOZ8k1377MCWOJl_tOc_G-b52ced2f9d6dc8a4d5b8.mp4"
  ],
  [
    "assets/portfolio/1VvuqxdUW2jjzA5e_ndIebagvWs795-I2/drive-1pKBatAbOT22bQuZJL6TZZjUIjcZhmhES.mp4",
    "drive-1pKBatAbOT22bQuZJL6TZZjUIjcZhmhES-cb0c4217df45e0f3cb88.mp4"
  ]
];

return {NATIVE_VIDEO_FILES};
})();
const m5=(()=>{
const {uploadedVideoPlaybackPath}=m6;

const {NATIVE_VIDEO_FILES}=m9;

const archiveRoot='https://github.com/ankertam-cyber/anker-portfolio/releases/download/portfolio-media-v1/';
const files=new Map(NATIVE_VIDEO_FILES.flatMap(([source,name])=>[[source,name],[archiveRoot+name,name]]));
// Resolve only at playback. Draft IDs, selections, removals and source archives
// keep their original URLs, including drafts created before this delivery fix.
function videoPlaybackSource(src,site=globalThis.document?.baseURI){
 const uploaded=uploadedVideoPlaybackPath(src);if(uploaded)return site?new URL(uploaded,site).href:uploaded;
 let name=files.get(src);
 if(!name&&site){try{const url=new URL(src,site),root=new URL('./',site);if(!url.username&&!url.password&&!url.search&&!url.hash&&url.origin===root.origin&&url.pathname.startsWith(root.pathname))name=files.get(url.pathname.slice(root.pathname.length));}catch{}}
 if(!name)return src;
 const path='assets/web-video-v1/'+name;
 return site?new URL(path,site).href:path;
}

return {videoPlaybackSource};
})();
const m11=(()=>{
const {uploadedMediaUrl,referencedMediaSources}=m6;

function createUploadStore({indexedDB:database=globalThis.indexedDB,URL:urls=globalThis.URL}={}){
 const records=new Map(),previews=new Map();let opened;
 const db=()=>opened??=(new Promise((resolve,reject)=>{if(!database){reject(Error('瀏覽器未能儲存素材，請用一般瀏覽模式重試'));return;}const request=database.open('anker-owner-photo-uploads-v1',1);request.onupgradeneeded=()=>request.result.createObjectStore('files',{keyPath:'src'});request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error||Error('素材儲存未能開啟'));}));
 async function transaction(mode,action){const database=await db();return new Promise((resolve,reject)=>{const tx=database.transaction('files',mode);let result;const request=action(tx.objectStore('files'));if(request)request.onsuccess=()=>result=request.result;tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error||Error('素材未能儲存，請檢查瀏覽器空間'));tx.onabort=()=>reject(tx.error||Error('素材儲存已中止'));});}
 const show=record=>{records.set(record.src,record);for(const [src,blob]of [[record.src,record.blob],[uploadedMediaUrl(record.thumbnailPath),record.thumbnailBlob]])if(!previews.has(src))previews.set(src,urls.createObjectURL(blob));};
 return {
  async restore(){const all=await transaction('readonly',store=>store.getAll());all.forEach(show);return all.length;},
  async put(record){await transaction('readwrite',store=>store.put(record));show(record);},
  resolve(src){return previews.get(src)||src;},has(src){return records.has(src);},
  referenced(content){const used=referencedMediaSources(content),purged=new Set(content.library?.purged||[]);return [...records.values()].filter(record=>used.has(record.src)&&!purged.has(record.src));},
  async forget(sources,{revoke=false}={}){for(const src of sources){const record=records.get(src);if(!record)continue;await transaction('readwrite',store=>store.delete(src));records.delete(src);if(revoke)for(const source of [record.src,uploadedMediaUrl(record.thumbnailPath)]){const url=previews.get(source);if(url)urls.revokeObjectURL(url);previews.delete(source);}}},
  release(){for(const url of previews.values())urls.revokeObjectURL(url);previews.clear();}
 };
}
const ownerUploads=createUploadStore();
const uploadedImageSource=src=>ownerUploads.resolve(src);

return {createUploadStore,ownerUploads,uploadedImageSource};
})();
const m12=(()=>{
const {uploadedMediaUrl}=m6;

const MAX_PHOTO_BYTES=25*1024*1024;
function photoFileKind(bytes){
 const ascii=(start,end)=>String.fromCharCode(...bytes.slice(start,end));
 if(bytes[0]===255&&bytes[1]===216&&bytes[2]===255)return {ext:'jpg',mime:'image/jpeg'};
 if([137,80,78,71,13,10,26,10].every((n,i)=>bytes[i]===n))return {ext:'png',mime:'image/png'};
 if(ascii(0,4)==='RIFF'&&ascii(8,12)==='WEBP')return {ext:'webp',mime:'image/webp'};
 if(/^GIF8[79]a$/.test(ascii(0,6)))return {ext:'gif',mime:'image/gif'};
 if(ascii(4,8)==='ftyp'&&/avif|avis/.test(ascii(8,40)))return {ext:'avif',mime:'image/avif'};
 throw Error('請選擇 JPEG、PNG、WebP、GIF 或 AVIF 相片；其他格式請先匯出成 JPEG。');
}
async function decodePhoto(blob,{document:doc=globalThis.document,URL:urls=globalThis.URL}={}){
 const url=urls.createObjectURL(blob),image=doc.createElement('img');
 try{image.src=url;await image.decode();const width=image.naturalWidth,height=image.naturalHeight;if(width<64||height<64||width>30000||height>30000)throw Error('相片尺寸不正確，最少需要 64 × 64 像素');
  const ratio=Math.min(1,480/Math.max(width,height)),canvas=doc.createElement('canvas');canvas.width=Math.max(1,Math.round(width*ratio));canvas.height=Math.max(1,Math.round(height*ratio));const ctx=canvas.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0,canvas.width,canvas.height);
  const thumbnail=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.85));if(!thumbnail)throw Error('未能建立相片預覽，請重試');return {width,height,thumbnail};
 }finally{image.src='';urls.revokeObjectURL(url);}
}
async function preparePhotoUpload(file,projectId,{id=()=>crypto.randomUUID(),decode=decodePhoto}={}){
 if(!/^[A-Za-z0-9_-]{1,90}$/.test(projectId))throw Error('請先選擇或建立 Project');
 if(!file?.size||file.size>MAX_PHOTO_BYTES)throw Error('每張相片最多 25 MB，請分批上載');
 const kind=photoFileKind(new Uint8Array(await file.slice(0,64).arrayBuffer())),info=await decode(file),key=id();
 if(!/^[A-Za-z0-9_-]{5,100}$/.test(key))throw Error('上載檔案編號不正確');
 const path='media-uploads/'+projectId+'/'+key+'.'+kind.ext,thumbnailPath='media-uploads/'+projectId+'/'+key+'-preview.jpg';
 const label=String(file.name||'新相片').replace(/[\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u200D\u20E3]/gu,'').slice(0,500).trim()||'新相片';
 return {src:uploadedMediaUrl(path),path,thumbnailPath,mime:kind.mime,blob:file,thumbnailBlob:info.thumbnail,bytes:file.size,name:label,width:info.width,height:info.height,createdAt:new Date().toISOString(),media:{type:'image',mediaKind:'photo',src:uploadedMediaUrl(path),thumbnail:uploadedMediaUrl(thumbnailPath),width:info.width,height:info.height,label,alt:label}};
}
function previewUploadedEntries(entries,resolve){
 const clean=item=>{const result={...item};for(const key of ['src','thumbnail','poster'])if(result[key])result[key]=resolve(result[key]);return result;};
 return entries.map(project=>({...project,images:(project.images||[]).map(item=>typeof item==='string'?resolve(item):clean(item)),graphics:(project.graphics||[]).map(item=>typeof item==='string'?resolve(item):clean(item)),videos:(project.videos||[]).map(clean),imageInfo:Object.fromEntries(Object.entries(project.imageInfo||{}).map(([src,info])=>[resolve(src),clean(info)]))}));
}

return {MAX_PHOTO_BYTES,photoFileKind,decodePhoto,preparePhotoUpload,previewUploadedEntries};
})();
const m10=(()=>{
const {DRAFT_KEY,emptyContent,applyContent}=m7;

const {ownerUploads,uploadedImageSource}=m11;

const {previewUploadedEntries}=m12;

async function loadOwnerContent(entries,initialResponse){
 let content;
 const response=initialResponse||await fetch('content.json?read='+Date.now(),{cache:'no-store'});if(response.status===404)content=emptyContent();else{if(!response.ok)throw Error('Website content unavailable');content=await response.json();}
 const preview=new URLSearchParams(location.search).get('owner-preview')==='1';
 if(preview){
  document.documentElement.dataset.ownerPreview='true';
  const saved=JSON.parse(localStorage.getItem(DRAFT_KEY)||'null');if(!saved?.draft)throw Error('Preview draft unavailable');content=saved.draft;
  const banner=document.createElement('aside');banner.className='owner-preview-banner';banner.textContent='預覽模式 · 只有你睇到呢個預覽';const close=document.createElement('button');close.type='button';close.textContent='返回編輯';close.addEventListener('click',()=>{if(window.opener&&!window.opener.closed){window.opener.focus();window.close()}else location.assign('./admin/')});banner.append(close);document.body.prepend(banner);
  const moveBanner=()=>{const dialogs=document.querySelectorAll('dialog[open]');const host=dialogs[dialogs.length-1]||document.body;if(banner.parentNode!==host)host.prepend(banner)};
  new MutationObserver(moveBanner).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});
 }
 if(!preview){
  let checking=false;
  const checkRevision=async()=>{
   if(document.hidden||checking)return;
   checking=true;
   try{
    const response=await fetch('content.json?read='+Date.now(),{cache:'no-store'});
    if(response.ok&&(await response.json()).revision!==content.revision)location.reload();
   }catch{}finally{checking=false}
  };
  document.addEventListener('visibilitychange',checkRevision);
  window.addEventListener('pageshow',event=>{if(event.persisted)void checkRevision()});
 }
 let result=applyContent(entries,content);if(preview){await ownerUploads.restore();result=previewUploadedEntries(result,uploadedImageSource);}window.ownerComparisons=content.comparisons?.map(row=>({...row,before:preview?uploadedImageSource(row.before):row.before,after:preview?uploadedImageSource(row.after):row.after}));window.originalCopy=content.profile;applyProfile(content.profile);if(preview)document.title='草稿預覽 · '+document.title;document.documentElement.dataset.contentRevision=content.revision||'baseline';return result;
}
function applyProfile(profile){
 const set=(selector,value)=>{const el=document.querySelector(selector);if(el){el.textContent=value;el.style.whiteSpace='pre-line';}};
 if(profile.name!==undefined){const mark=document.querySelector('.wordmark');mark.firstChild.textContent=profile.name.toUpperCase();mark.setAttribute('aria-label',profile.name+', home');const year=document.getElementById('copyright-year');year.nextSibling.textContent=' '+profile.name.toUpperCase();document.title=profile.name+' — Ideas take the stage.';}
 if(profile.location!==undefined)set('.brand-caption',profile.location);
 if(profile.location!==undefined)set('.preview-label',profile.location.toUpperCase());
 for(const [key,selector]of Object.entries({aboutTitle:'#about-title',aboutIntro:'.about-copy>p:first-child',aboutBody:'.about-copy>p:nth-child(2)',contactTitle:'.contact-content h2'}))if(profile[key]!==undefined)set(selector,profile[key]);
 if(profile.email!==undefined)for(const el of document.querySelectorAll('.contact-email,.menu-email')){el.firstChild.textContent=profile.email+' ';el.href='mailto:'+profile.email;}
 if(profile.linkedin!==undefined)for(const el of document.querySelectorAll('a[href*="linkedin.com"]'))el.href=profile.linkedin;
 if(profile.metaDescription!==undefined)document.querySelector('meta[name="description"]').content=profile.metaDescription;
}

return {loadOwnerContent,applyProfile};
})();
const m13=(()=>{
const ROW_SIZES = Object.freeze([6, 6, 6, 6, 6, 6, 6, 6]);
const CAPACITY = ROW_SIZES.reduce((a, b) => a + b, 0);
function pageCount(entries) { return Math.max(1, Math.ceil(entries.length / CAPACITY)); }
function pageEntries(entries, page) {
  const safe = Math.max(0, Math.min(pageCount(entries) - 1, Math.trunc(page) || 0));
  return entries.slice(safe * CAPACITY, (safe + 1) * CAPACITY);
}
function seatCoordinates(index) {
  if (!Number.isInteger(index) || index < 0 || index >= CAPACITY) throw new RangeError('Seat outside cinema');
  let offset = index;
  for (let row = 0; row < ROW_SIZES.length; row++) {
    if (offset < ROW_SIZES[row]) return { row, column: offset, label: String.fromCharCode(65 + row) + String(offset + 1).padStart(2, '0') };
    offset -= ROW_SIZES[row];
  }
}
function filterEntries(entries, query) {
  const q = query.trim().toLocaleLowerCase();
  return q ? entries.filter(p => [p.title, p.sourceTitle, p.year, p.sourceYear, p.category, p.location].filter(Boolean).join(' ').toLocaleLowerCase().includes(q)) : entries;
}

const CINEMAS=Object.freeze([{id:'c1',number:'01',title:'EXECUTED PROJECTS'},{id:'c2',number:'02',title:'CONCEPTS, GRAPHICS & WEBSITE DESIGN'},{id:'c4',number:'04',title:'FILMS'}]);
function cinemaEntries(entries,cinema='c1'){return entries.filter(p=>(p.cinema||'c1')===cinema);}
function cinemaPageCount(entries,cinema='c1'){return pageCount(cinemaEntries(entries,cinema));}
function cinemaPageEntries(entries,cinema='c1',page=0){return pageEntries(cinemaEntries(entries,cinema),page);}
function projectLocation(entries,id){const p=entries.find(p=>p.id===id);if(!p)return null;const cinema=p.cinema||'c1';const index=cinemaEntries(entries,cinema).findIndex(p=>p.id===id);return{cinema,index,page:Math.floor(index/CAPACITY),seat:seatCoordinates(index%CAPACITY).label};}

return {ROW_SIZES,CAPACITY,pageCount,pageEntries,seatCoordinates,filterEntries,CINEMAS,cinemaEntries,cinemaPageCount,cinemaPageEntries,projectLocation};
})();
const m14=(()=>{
// Creative-direction case studies written from the owner-provided interview.
// Editorial copy. Do not present exploratory elements as executed.
const PROJECT_STORIES = {
  "19XhwSYzZ8gheZZVxhBB17S0_IruFdHeW": {
    "id": "19XhwSYzZ8gheZZVxhBB17S0_IruFdHeW",
    "title": "Mercedes-Benz — C-Class Launch",
    "eyebrow": "A FIRST PITCH WIN",
    "intro": "A car launch reimagined as an audiovisual performance, using architecture, art and light to build anticipation before the reveal.",
    "challenge": "Freespace offered exceptional ceiling height and rigging points. The opportunity was to turn those technical advantages into a memorable launch rather than a conventional product presentation.",
    "approach": "I pitched an artist-led light-and-shadow unveiling with Keith Lam, shaping the venue into a storytelling environment where the performance became part of the car reveal.",
    "role": "Pitch concept, creative direction, artist collaboration, and production coordination.",
    "outcome": "The pitch was won and the event went ahead despite Typhoon Signal No. 8. The client and artist team responded enthusiastically to the outcome.",
    "highlights": [
      "Artist-led unveiling",
      "Light and shadow storytelling",
      "Freespace architectural integration"
    ],
    "stage": "executed",
    "evidence": "user-interview",
    "spotlight": true
  },
  "1mXDiXFnazJ836O_QmpJhfo-YOEgkj5Bq": {
    "id": "1mXDiXFnazJ836O_QmpJhfo-YOEgkj5Bq",
    "title": "Mercedes-Benz EQXX Launch Exhibition",
    "eyebrow": "OTHERWORLDLY BY DESIGN",
    "intro": "An unconventional exhibition world where future mobility met surreal, sculptural nature.",
    "challenge": "The team needed to present four vehicles within a constrained footprint while making the space feel distinctive, inviting and worthy of discovery.",
    "approach": "I explored a dramatic overhead portal for an AR-driven social experience, then developed an alien botanical language with a florist: metallic-sprayed plants and a twisted, transparent mushroom form.",
    "role": "Pitch development, spatial concept, material research, and specialist collaboration.",
    "outcome": "The botanical installation concept received client approval without design revisions. The more ambitious overhead AR portal was explored but not realized because of budget limitations.",
    "highlights": [
      "Surreal botanical art direction",
      "Compact four-car spatial planning",
      "AR portal proposal"
    ],
    "stage": "executed-with-unrealised-proposal",
    "evidence": "user-interview",
    "spotlight": true
  },
  "1Y5JQ1Kzp1r2kRrw62sgNI6l7o8Hj0HKD": {
    "id": "1Y5JQ1Kzp1r2kRrw62sgNI6l7o8Hj0HKD",
    "title": "Mercedes-Benz Experience Day 2021",
    "eyebrow": "MB AGENT",
    "intro": "An after-sales customer event transformed into a clue-led adventure.",
    "challenge": "Make a service-focused customer experience feel exciting and participatory rather than informational.",
    "approach": "The MB Agent concept used a digital pass and UV-revealed clues to guide guests through a playful challenge.",
    "role": "Winning pitch, experience concept and interactive activity direction.",
    "outcome": "The design gave visitors a reason to explore, participate and interact with the brand beyond the usual after-sales showcase.",
    "highlights": [
      "Digital mission pass",
      "UV-revealed clues",
      "Gamified guest journey"
    ],
    "stage": "executed",
    "evidence": "user-interview",
    "spotlight": true
  },
  "1_Kw87ovGpiZaIlxf7IErssUdoZ3X14oE": {
    "id": "1_Kw87ovGpiZaIlxf7IErssUdoZ3X14oE",
    "title": "Mercedes-Benz Experience Day 2022",
    "eyebrow": "TEAM UP PLAYLAND",
    "intro": "A high-energy playground built around teamwork, friendly competition and shared moments.",
    "challenge": "Bring fresh energy to a traditionally functional automotive customer event.",
    "approach": "I developed team-based interactive tasks, including a lightbox quiz, matching-box challenges and balloon-inflation activities.",
    "role": "Winning pitch, creative direction, activity design and experience planning.",
    "outcome": "The competitive format sparked lively audience participation and enthusiastic cheers.",
    "highlights": [
      "Team-based challenges",
      "Interactive lightbox quiz",
      "Live audience engagement"
    ],
    "stage": "executed",
    "evidence": "user-interview",
    "spotlight": true
  },
  "13U1vCVeJMizkXMamFXhcSUfER4dMg8RI": {
    "id": "13U1vCVeJMizkXMamFXhcSUfER4dMg8RI",
    "title": "Mercedes-Benz Experience Day 2023",
    "eyebrow": "BON APPÉTIT",
    "intro": "An automotive customer event served with an unexpected culinary twist.",
    "challenge": "Find an approachable theme that could connect service, hospitality and participation across the full event.",
    "approach": "Bon Appétit brought the food theme into the experience through coordinated helper styling, themed gifts and visual storytelling. The key visual's hand was photographed against a wall in our own office.",
    "role": "Winning pitch, campaign idea, visual direction and event experience design.",
    "outcome": "The result was a cohesive, welcoming experience that made an after-sales occasion feel more playful and immersive.",
    "highlights": [
      "Food-led experience concept",
      "Art-directed gifts and wardrobe",
      "In-house key visual production"
    ],
    "stage": "executed",
    "evidence": "user-interview",
    "spotlight": true
  },
  "15PAo02r-yt3T4yBWmMfjtvOQAB4Xi-hq": {
    "id": "15PAo02r-yt3T4yBWmMfjtvOQAB4Xi-hq",
    "title": "Mercedes-Benz EQS SUV Launch",
    "eyebrow": "THE PIONEER'S JOURNEY",
    "intro": "An immersive car reveal that invited guests to move between live performance, interactive technology and sensory discovery.",
    "challenge": "Create a distinctive launch narrative at The Murray that went beyond a standard screen-led reveal.",
    "approach": "I helped develop a pioneer character who moved through the crowd, activated a cyber-inspired screen and led the performance. Guests checked their heartbeats to receive one of four mood-based postcards, each connected to a scent station.",
    "role": "Storyline, script, casting, audience journey and interactive experience direction.",
    "outcome": "The performance and scent interactions created engaging photo moments and a more personal connection with the launch story.",
    "highlights": [
      "Live character-led storytelling",
      "Heartbeat-to-scent interaction",
      "Screen-synced performance"
    ],
    "stage": "executed",
    "evidence": "user-interview",
    "spotlight": true
  },
  "1XVL41h99QcZDcYzZfl28SbsFy4QJNh4_": {
    "id": "1XVL41h99QcZDcYzZfl28SbsFy4QJNh4_",
    "title": "Mercedes-Benz - Maybach — EQS SUV",
    "eyebrow": "WELCOME TO BEYOND",
    "intro": "A luxury launch inspired by the feeling of leaving Earth, designed as an intimate imagined journey into space.",
    "challenge": "Translate an aspirational space-travel experience into a physical luxury setting with strict production and budget constraints.",
    "approach": "Inspired by a Las Vegas space experience, I pitched a simulated ascent viewed through three windows, with satellite imagery, music and a toast to Earth. I also explored levitating drinks and a weightlessness-inspired VIP therapy experience.",
    "role": "Winning pitch, creative direction, spatial storytelling, experience design and vendor research.",
    "outcome": "The client responded positively to the immersive concept. Some ambitious effects remained exploratory because of budget limitations, rather than being presented as completed installations.",
    "highlights": [
      "Three-window simulated ascent",
      "Space Perspective-inspired narrative",
      "Experimental VIP experience research"
    ],
    "stage": "executed-with-unrealised-proposals",
    "evidence": "user-interview",
    "spotlight": true
  },
  "1TbCipQqe25zIREgvrAMoD9TyQuNkDiUp": {
    "id": "1TbCipQqe25zIREgvrAMoD9TyQuNkDiUp",
    "title": "Mercedes-Benz The new G-Class Range Launch",
    "eyebrow": "G ROAR",
    "intro": "A brand experience built on the G-Class's formidable character, connecting multiple zones through one bold creative idea.",
    "challenge": "Create a memorable photo moment and cinematic launch despite site restrictions, an unusually low showroom ceiling and complex vehicle movement.",
    "approach": "The G Roar concept carried a wave-inspired design across the venue. I secured approval for an outdoor mountain-style photo setting and collaborated on drone-led visuals synchronized with the screen.",
    "role": "Winning pitch, concept and spatial direction, specialist collaboration, and close oversight of technical feasibility.",
    "outcome": "The team carefully tested and executed an indoor G-turn, balancing the dramatic reveal with practical safety considerations. The outdoor installation became a popular check-in location.",
    "highlights": [
      "G Roar creative platform",
      "Mountain-inspired photo installation",
      "Tested indoor G-turn"
    ],
    "stage": "executed",
    "evidence": "user-interview",
    "spotlight": true
  },
  "1wko49Yx2Tdk96dN_Tfj0HwOk9g5tKikO": {
    "id": "1wko49Yx2Tdk96dN_Tfj0HwOk9g5tKikO",
    "title": "Mercedes Benz - G-Class @ AIA Carnival",
    "eyebrow": "THE VIRTUAL SUMMIT",
    "intro": "A gamified experience designed to turn carnival footfall into meaningful brand engagement.",
    "challenge": "Stand out in a busy entertainment environment while giving visitors a reason to participate and connect with the brand.",
    "approach": "I pitched several game directions and refined the selected virtual mountaintop challenge. Reaching the summit earned free tokens, connecting the fun of the game with a participation and data-capture strategy.",
    "role": "Winning pitch, digital-game concept, guest incentive strategy and marketing experience development.",
    "outcome": "The client valued a solution that combined interactive creativity with a considered promotional strategy.",
    "highlights": [
      "Virtual mountaintop game",
      "Free-token incentive",
      "Engagement-led promotion"
    ],
    "stage": "executed",
    "evidence": "user-interview",
    "spotlight": true
  },
  "1GfyV3sNkUN5jf38IkIePWYTmgj-64lX0": {
    "id": "1GfyV3sNkUN5jf38IkIePWYTmgj-64lX0",
    "title": "Porsche — Grand Opening",
    "eyebrow": "MODERN, NOT NEON",
    "intro": "A refined opening experience that brought fresh energy to the brand without relying on predictable automotive-event graphics.",
    "challenge": "Build a visually distinctive handover and opening event within the limits of a soft launch and lean budget.",
    "approach": "I proposed a contemporary purple visual direction with restrained, playful language instead of the overly saturated neon style often used in promotional settings. I also sourced a cost-conscious production solution for supporting details.",
    "role": "Winning pitch, visual identity, creative direction, and production sourcing.",
    "outcome": "The client responded positively to the modern graphic direction, and the concept stayed aligned with the event's practical constraints.",
    "highlights": [
      "Contemporary purple visual identity",
      "Brand-sensitive tone of voice",
      "Budget-conscious execution"
    ],
    "stage": "executed",
    "evidence": "user-interview",
    "spotlight": true
  },
  "1AFiS56tpQYV45aNLxA2MNqM7ojQqaROV": {
    "id": "1AFiS56tpQYV45aNLxA2MNqM7ojQqaROV",
    "title": "Citic Group - Jardini",
    "eyebrow": "SECRET HOLLOW",
    "intro": "A pitch-winning environment centred on a distinctive Secret Hollow concept.",
    "challenge": "Create an immersive visual world that stood apart from more conventional branded event proposals.",
    "approach": "I led the creative thinking and proposal presentation, developing the Secret Hollow concept into a spatial experience.",
    "role": "Winning pitch, concept creation, creative direction and proposal leadership.",
    "outcome": "The Secret Hollow idea became the defining design language for the project.",
    "highlights": [
      "Secret Hollow concept",
      "Immersive spatial storytelling",
      "Pitch leadership"
    ],
    "stage": "executed",
    "evidence": "user-interview",
    "spotlight": true
  },
  "1VvuqxdUW2jjzA5e_ndIebagvWs795-I2": {
    "id": "1VvuqxdUW2jjzA5e_ndIebagvWs795-I2",
    "title": "Mercedes-Benz - CLA Car City Promotion",
    "eyebrow": "THE UNEXPECTED CLA",
    "intro": "A bold, youthfully styled CLA campaign proposal that blended a sophisticated brand language with playful family appeal.",
    "challenge": "Position the concept between a premium headquarters visual identity and the interests of younger families, while making the location work by day and night.",
    "approach": "I developed contrasting day-to-night views, glossy-ink graphics, balloon-inspired installations and photogenic frames. Remote-controlled balloon movement was explored as a possible enhancement.",
    "role": "Creative pitch leadership, visual concept, spatial design and presentation storytelling.",
    "outcome": "The proposal reached the final pitch round. Concepts presented here are pitching work and must not be described as executed installations.",
    "highlights": [
      "Finalist pitch",
      "Day-and-night visual concept",
      "Glossy-ink and balloon exploration"
    ],
    "stage": "pitch-concept-only",
    "evidence": "user-interview; project mapping from 2025 CLA title needs final owner review",
    "spotlight": true
  }
};
const projectStoryFor=(id,project)=>Object.prototype.hasOwnProperty.call(project||{},'story')?project.story:PROJECT_STORIES[id]||null;

return {PROJECT_STORIES,projectStoryFor};
})();
const m16=(()=>{
// Fixed points sampled at least four source pixels inside the accepted blue strokes.
const FAIRY_ARTWORK_SHA256="522a321dbd3287695710a297274b57745e10b2fcc88b1d360b5a4faeb7c5f05b";
const FAIRY_POINTS=[
  {
    "x": 0.407919,
    "y": 0.260359,
    "period": 5.422,
    "delay": -3.202,
    "peak": 0.7
  },
  {
    "x": 0.590239,
    "y": 0.31837,
    "period": 4.979,
    "delay": -1.831,
    "peak": 0.74
  },
  {
    "x": 0.576427,
    "y": 0.252072,
    "period": 4.658,
    "delay": -2.709,
    "peak": 0.78
  },
  {
    "x": 0.523941,
    "y": 0.088398,
    "period": 5.511,
    "delay": -3.4,
    "peak": 0.82
  },
  {
    "x": 0.855433,
    "y": 0.287293,
    "period": 5.137,
    "delay": -0.782,
    "peak": 0.7
  },
  {
    "x": 0.369245,
    "y": 0.310083,
    "period": 4.982,
    "delay": -2.706,
    "peak": 0.74
  },
  {
    "x": 0.479742,
    "y": 0.287293,
    "period": 4.761,
    "delay": -0.324,
    "peak": 0.78
  },
  {
    "x": 0.26151,
    "y": 0.115331,
    "period": 5.25,
    "delay": -0.93,
    "peak": 0.82
  },
  {
    "x": 0.311234,
    "y": 0.347376,
    "period": 4.565,
    "delay": -0.34,
    "peak": 0.7
  },
  {
    "x": 0.220074,
    "y": 0.643646,
    "period": 5.374,
    "delay": -5.203,
    "peak": 0.74
  },
  {
    "x": 0.316759,
    "y": 0.496547,
    "period": 4.846,
    "delay": -2.858,
    "peak": 0.78
  },
  {
    "x": 0.416206,
    "y": 0.504834,
    "period": 5.212,
    "delay": -3.182,
    "peak": 0.82
  },
  {
    "x": 0.358195,
    "y": 0.643646,
    "period": 5.42,
    "delay": -4.67,
    "peak": 0.7
  },
  {
    "x": 0.703499,
    "y": 0.612569,
    "period": 4.747,
    "delay": -3.15,
    "peak": 0.74
  },
  {
    "x": 0.45488,
    "y": 0.641575,
    "period": 4.674,
    "delay": -0.814,
    "peak": 0.78
  },
  {
    "x": 0.725599,
    "y": 0.405387,
    "period": 4.975,
    "delay": -4.776,
    "peak": 0.82
  },
  {
    "x": 0.645488,
    "y": 0.714088,
    "period": 4.58,
    "delay": -2.492,
    "peak": 0.7
  },
  {
    "x": 0.565378,
    "y": 0.709945,
    "period": 5.56,
    "delay": -3.23,
    "peak": 0.74
  },
  {
    "x": 0.278085,
    "y": 0.685083,
    "period": 4.633,
    "delay": -3.317,
    "peak": 0.78
  },
  {
    "x": 0.615101,
    "y": 0.759669,
    "period": 5.002,
    "delay": -3.82,
    "peak": 0.82
  },
  {
    "x": 0.55709,
    "y": 0.809392,
    "period": 4.958,
    "delay": -3.166,
    "peak": 0.7
  },
  {
    "x": 0.501842,
    "y": 0.852901,
    "period": 5.385,
    "delay": -1.089,
    "peak": 0.74
  },
  {
    "x": 0.402394,
    "y": 0.71616,
    "period": 5.286,
    "delay": -0.395,
    "peak": 0.78
  },
  {
    "x": 0.78361,
    "y": 0.828039,
    "period": 5.236,
    "delay": -2.89,
    "peak": 0.82
  }
];

return {FAIRY_ARTWORK_SHA256,FAIRY_POINTS};
})();
const m15=(()=>{
const {FAIRY_POINTS}=m16;

function fairyOpacity(seconds,point){
  const wave=(1-Math.cos((seconds-point.delay*.62)*Math.PI*2/(point.period*.62)))/2;
  return .004+.996*wave*wave*wave;
}
// Start the accepted sparkle on image readiness; camera preferences never gate it.
function mountTagline(layer,image,onPlayback=()=>{}){
  if(!layer||!image)return {setMotion(){}};
  let active=true,frame=0,last=null,elapsed=0,painted=-1,reported='';
  const bulbs=FAIRY_POINTS.map(point=>{
    const bulb=document.createElement('span');bulb.className='fairy-light';
    bulb.style.left=(point.x*100)+'%';bulb.style.top=(point.y*100)+'%';bulb.style.opacity='0';
    return bulb;
  });
  layer.replaceChildren(...bulbs);
  function report(state){layer.dataset.playback=state;if(reported!==state){reported=state;onPlayback(state);}}
  function ready(){return image.complete&&image.naturalWidth>0;}
  function draw(now){
    frame=0;
    if(!ready()||!active||document.hidden){sync();return;}
    const advancing=last!==null&&now>last;
    if(advancing)elapsed+=Math.min(100,now-last)/1000;last=now;
    if(painted<0||now-painted>=32){
      let changed=false;bulbs.forEach((bulb,index)=>{const value=fairyOpacity(elapsed,FAIRY_POINTS[index]).toFixed(3);if(value!==bulb.style.opacity)changed=true;bulb.style.opacity=value;});
      painted=now;
      if(advancing&&changed)report('playing');
    }
    frame=requestAnimationFrame(draw);
  }
  function sync(){
    cancelAnimationFrame(frame);frame=0;last=null;painted=-1;
    layer.hidden=!ready();
    if(!ready()){report('loading');return;}
    if(!active||document.hidden){report('paused');return;}
    report('starting');frame=requestAnimationFrame(draw);
  }
  image.addEventListener('load',sync);image.addEventListener('error',sync);
  new IntersectionObserver(entries=>{active=entries[0].isIntersecting;sync();},{rootMargin:'100px'}).observe(layer.parentElement);
  document.addEventListener('visibilitychange',sync);
  addEventListener('pageshow',sync);sync();
  return {setMotion:sync};
}

return {fairyOpacity,mountTagline};
})();
const m17=(()=>{
const clamp=value=>Math.max(0,Math.min(1,value));
const ease=(start,end,value)=>{const t=clamp((value-start)/(end-start));return t*t*(3-2*t);};

function openingFrame(progress,motion=true){
  const p=clamp(Number.isFinite(progress)?progress:0);
  if(!motion)return {curtain:0,hero:1,heroLift:0,reveal:0,revealLift:0,stage:1,cinema:1,title:1,titleLift:0,screen:1,screenLift:0,screenScale:1,projection:0};
  const hero=1-ease(.06,.30,p),screen=ease(.57,1,p),title=ease(.42,.74,p);
  return {
    curtain:ease(.045,.49,p),hero,heroLift:-16*(1-hero),
    reveal:ease(.16,.36,p),
    revealLift:18*(1-ease(.10,.30,p))-72*ease(.42,.90,p),
    stage:1,cinema:ease(.36,.70,p),
    title,titleLift:52*(1-title),screen,screenLift:36*(1-screen),screenScale:.974+.026*screen,
    projection:Math.sin(screen*Math.PI)*.16
  };
}

function seatRevealProgress(top,viewport,motion=true){
  return motion?ease(Math.max(1,viewport)*1.04,Math.max(1,viewport)*.80,top):1;
}

function mountOpeningTransition(opening,work,getMotion){
  const stage=opening.querySelector('.opening-stage'),hero=opening.querySelector('.hero-content');
  const reveal=opening.querySelector('.opening-reveal'),title=work.querySelector('.cinema-title');
  const arrivalGroup=work.querySelector('.lineup-arrival');
  const posters=work.querySelector('.lobby-frame');
  const screen=work.querySelector('.screen-shell'),projection=work.querySelector('.screen-arrival-light');
  const panels=[...opening.querySelectorAll('.hero-curtain')],footnote=opening.querySelector('.opening-footnote');
  if(!stage||!hero||!reveal||!title||!screen)return {refresh(){}};
  const root=document.documentElement,rowLifts=new WeakMap();let queued=0,stageHeight=0,titleOffset=0;
  root.dataset.stageTransition='on';
  function paint(){
    queued=0;
    const height=stage.offsetHeight;
    if(height!==stageHeight){stageHeight=height;root.style.setProperty('--opening-stage-size',`${height}px`);}
    const motion=getMotion(),range=Math.max(1,opening.offsetHeight-stageHeight);
    const rows=[...work.querySelectorAll('.seat-row')];
    const rowFrames=rows.map(row=>seatRevealProgress(row.getBoundingClientRect().top-(rowLifts.get(row)||0),innerHeight,motion));
    const frame=openingFrame(-opening.getBoundingClientRect().top/range,motion);
    panels.forEach((panel,index)=>{panel.style.transform=`translateX(${(index?1:-1)*frame.curtain*110}%) scaleX(${1-frame.curtain*.1})`;});
    hero.style.opacity=String(frame.hero);hero.style.transform=`translate3d(0,${frame.heroLift}px,0)`;
    hero.style.visibility=frame.hero<.002?'hidden':'visible';hero.inert=frame.hero<.05;
    reveal.style.opacity=String(frame.reveal);reveal.style.transform=`translate3d(0,${frame.revealLift}px,0)`;
    stage.style.opacity=String(frame.stage);stage.style.visibility=frame.stage<.002?'hidden':'visible';
    if(footnote)footnote.style.opacity=String(frame.hero);
    work.style.opacity=String(frame.cinema);work.style.pointerEvents=frame.cinema<.35?'none':'';
    const titleTop=title.getBoundingClientRect().top-titleOffset;
    const arrival=motion?ease(innerHeight*.98,innerHeight*.62,titleTop):1;
    titleOffset=72*(1-arrival);
    if(posters)posters.style.translate=`0 ${Math.round(32*(1-arrival))}px`;
    arrivalGroup.style.opacity=String(arrival);arrivalGroup.style.transform=`translate3d(0,${titleOffset}px,0)`;
    screen.style.opacity=String(frame.screen);screen.style.transform=`translate3d(0,${frame.screenLift}px,0) scale(${frame.screenScale})`;
    if(projection)projection.style.opacity=String(frame.projection);
    rows.forEach((row,index)=>{const lift=24*(1-rowFrames[index]);rowLifts.set(row,lift);row.style.opacity=String(rowFrames[index]);row.style.transform=`translate3d(0,${lift}px,0)`;});
  }
  function refresh(){if(!queued)queued=requestAnimationFrame(paint);}
  addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh);
  if(window.visualViewport)window.visualViewport.addEventListener('resize',()=>{if(Math.abs(window.visualViewport.scale-1)<.01)refresh();});
  new ResizeObserver(refresh).observe(stage);
  // Paint immediately so a direct #work link and restored scroll position are correct.
  paint();
  return {refresh};
}

return {openingFrame,seatRevealProgress,mountOpeningTransition};
})();
const m19=(()=>{
// Keep loading, invalid images and network failures visible without an empty frame.
function loadPortfolioImage(image,{src,fallback='',alt=''}={},onStatus=()=>{}){
  const sources=[...new Set([src,fallback].filter(Boolean))];
  let cancelled=false,index=0,settled=false;
  const clear=()=>{image.onload=null;image.onerror=null;};
  function fail(){
    if(cancelled||settled)return;
    if(++index<sources.length){image.removeAttribute('srcset');image.src=sources[index];return;}
    settled=true;clear();image.removeAttribute('data-loading');image.hidden=true;onStatus('error');
  }
  function ready(){
    if(cancelled||settled)return;
    // A decoded tracking pixel or invalid derivative is not a usable project photo.
    if(image.naturalWidth<2||image.naturalHeight<2){fail();return;}
    settled=true;clear();image.removeAttribute('data-loading');image.hidden=false;onStatus('ready');
  }
  // Keep lazy images in layout; display:none prevents native lazy loading.
  image.hidden=false;image.setAttribute('data-loading','true');image.alt=alt;image.decoding='async';
  image.onload=ready;image.onerror=fail;onStatus('loading');
  if(sources.length){image.src=sources[0];if(image.complete&&image.naturalWidth)queueMicrotask(ready);}
  else fail();
  return ()=>{cancelled=true;clear();};
}

return {loadPortfolioImage};
})();
const m20=(()=>{
// The official SDK is loaded separately; this controller creates players on demand.
// Official APIs: https://github.com/vimeo/player.js#readme
// Parameters: https://help.vimeo.com/hc/en-us/articles/12426260232977-About-Player-Parameters

function normalizeVimeoEmbedUrl(src) {
  let url;
  try {
    if (typeof src !== 'string') throw new TypeError();
    url = new URL(src);
  } catch {
    throw new TypeError('Expected an absolute Vimeo player URL.');
  }
  if (url.origin !== 'https://player.vimeo.com' || url.username || url.password ||
      !/^\/video\/[1-9][0-9]*\/?$/.test(url.pathname)) {
    throw new TypeError('Only https://player.vimeo.com/video/<numeric ID> is supported.');
  }
  // Preserve observed hashes, privacy h tokens and other query parameters.
  // These explicit overrides enforce manual playback and retain native controls.
  const policy = {
    dnt: '1', title: '0', byline: '0', portrait: '0',
    autoplay: '0', playsinline: '1', controls: '1', background: '0'
  };
  for (const [name, value] of Object.entries(policy)) url.searchParams.set(name, value);
  return url.href;
}

function createVimeoPlayer(iframe) {
  const Player = globalThis.Vimeo?.Player;
  if (typeof Player !== 'function') {
    const error = new Error('The Vimeo player library is unavailable. Please try again.');
    error.name = 'VimeoUnavailableError';
    throw error;
  }
  return new Player(iframe);
}

function ignoreFailure(call) {
  try { return Promise.resolve(call()).catch(() => {}); }
  catch { return Promise.resolve(); }
}

function observe(callback, detail) {
  // Host callbacks must not interrupt player teardown or create unhandled rejections.
  ignoreFailure(() => callback(detail));
}

function errorMessage(error, reason) {
  if (reason === 'timeout') return 'Vimeo took too long to load. Check your connection and try again.';
  if (error?.name === 'PrivacyError') return 'Vimeo restricts access to this film. Please choose another film or try again.';
  if (error?.name === 'PasswordError') return 'This Vimeo film is password protected. Please choose another film or try again.';
  const detail = typeof error?.message === 'string' ? error.message.slice(0, 240) : '';
  return detail ? `This Vimeo film could not load: ${detail}` : 'This Vimeo film could not load. Please try again.';
}

/**
 * open(media) -> Promise<{status: 'ready'|'error'|'closed', ...media}>.
 * Invalid URLs reject before touching an active film. A later SDK error is
 * reported through onStatus even after open() has resolved ready.
 * onStatus receives {status, message, reason?, src, sourcePage, title}.
 * onPlay receives media; the host should pause its native videos there.
 * Call pause() before opening other media, and close() when leaving the viewer.
 * close() detaches synchronously; its Promise only awaits best-effort SDK cleanup.
 */
function mountVimeoPlayer(slot, {
  document: doc = slot?.ownerDocument ?? globalThis.document,
  createPlayer = createVimeoPlayer,
  onStatus = () => {},
  onPlay = () => {},
  timeoutMs = 15000,
  setTimeout: schedule = globalThis.setTimeout,
  clearTimeout: cancel = globalThis.clearTimeout
} = {}) {
  if (!slot?.appendChild || !doc?.createElement) throw new TypeError('A DOM slot and document are required.');
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) throw new TypeError('timeoutMs must be positive.');
  let current = null;

  const live = session => current === session && !session.disposed;
  const notify = (session, status, message, reason) => observe(onStatus, {
    ...session.media, status, message, ...(reason ? {reason} : {})
  });
  function settle(session, status, message = '') {
    if (session.settled) return;
    session.settled = true;
    session.resolve({...session.media, status, message});
  }
  function stop(session, keepRoot = false) {
    if (session.timer !== null) { cancel(session.timer); session.timer = null; }
    if (!session.disposed) {
      session.disposed = true;
      const player = session.player;
      if (player) {
        ignoreFailure(() => player.off('play', session.handlePlay));
        ignoreFailure(() => player.off('error', session.handleError));
        ignoreFailure(() => player.pause());
        session.cleanup = ignoreFailure(() => player.destroy());
      }
      // Do not wait for a blocked provider, a rejected pause, or destroy Promise.
      // Detaching and navigating this particular frame releases its browsing context.
      session.iframe.remove();
      session.iframe.src = 'about:blank';
      session.player = null;
    }
    if (!keepRoot) {
      if (session.retry) session.retry.removeEventListener('click', session.handleRetry);
      session.root.remove();
    }
    return session.cleanup;
  }
  function fail(session, error, reason = 'sdk-error') {
    if (!live(session)) return;
    session.phase = 'error';
    const message = errorMessage(error, reason);
    stop(session, true);
    session.root.setAttribute('aria-busy', 'false');
    session.message.hidden = false;
    session.message.setAttribute('role', 'alert');
    session.message.textContent = message;
    session.retry = doc.createElement('button');
    session.retry.type = 'button';
    session.retry.textContent = 'Retry film';
    session.handleRetry = () => {
      if (current === session && session.phase === 'error') void open(session.media);
    };
    session.retry.addEventListener('click', session.handleRetry);
    session.root.appendChild(session.retry);
    settle(session, 'error', message);
    notify(session, 'error', message, reason);
  }
  function close() {
    const session = current;
    if (!session) return Promise.resolve();
    current = null; // Invalidate callbacks before any SDK cleanup can run.
    session.phase = 'closed';
    const cleanup = stop(session);
    settle(session, 'closed');
    notify(session, 'closed', 'Film closed.');
    return cleanup;
  }
  function open(media = {}) {
    let normalized;
    try { normalized = normalizeVimeoEmbedUrl(media.src); }
    catch (error) { return Promise.reject(error); }
    if (current) {
      const previous = current;
      current = null;
      previous.phase = 'closed';
      stop(previous);
      settle(previous, 'closed');
    }
    const root = doc.createElement('div');
    root.className = 'vimeo-player';
    root.style.width = '100%';
    root.style.height = '100%';
    root.setAttribute('aria-busy', 'true');
    const message = doc.createElement('p');
    message.setAttribute('role', 'status');
    message.textContent = 'Loading Vimeo film…';
    const iframe = doc.createElement('iframe');
    iframe.src = normalized;
    iframe.title = typeof media.title === 'string' && media.title.trim() ? media.title : 'Vimeo film';
    iframe.hidden = true;
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture; encrypted-media');
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    iframe.setAttribute('frameborder', '0');
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = '0';
    root.appendChild(message);
    root.appendChild(iframe);
    slot.appendChild(root);
    const session = {
      media: {src: normalized, sourcePage: typeof media.sourcePage === 'string' ? media.sourcePage : '', title: iframe.title},
      root, message, iframe, phase: 'loading', disposed: false, settled: false,
      timer: null, player: null, cleanup: Promise.resolve(), resolve: null, retry: null
    };
    const result = new Promise(resolve => { session.resolve = resolve; });
    current = session;
    session.handlePlay = () => { if (live(session)) observe(onPlay, session.media); };
    session.handleError = error => fail(session, error);
    try {
      session.player = createPlayer(iframe);
      session.player.on('play', session.handlePlay);
      session.player.on('error', session.handleError);
      if (live(session)) {
        session.timer = schedule(() => fail(session, null, 'timeout'), timeoutMs);
        Promise.resolve(session.player.ready()).then(() => {
          if (!live(session) || session.phase !== 'loading') return;
          session.phase = 'ready';
          cancel(session.timer);
          session.timer = null;
          iframe.hidden = false;
          message.hidden = true;
          root.setAttribute('aria-busy', 'false');
          settle(session, 'ready');
          notify(session, 'ready', 'Ready. Press play to start the film.');
        }, error => fail(session, error));
      }
    } catch (error) { fail(session, error); }
    if (live(session)) notify(session, 'loading', message.textContent);
    return result;
  }
  async function pause() {
    const session = current;
    if (!session || !live(session) || !session.player) return false;
    try { await session.player.pause(); return live(session); }
    catch (error) { if (live(session)) fail(session, error, 'pause-error'); return false; }
  }
  return {open, pause, close};
}

return {normalizeVimeoEmbedUrl,createVimeoPlayer,mountVimeoPlayer};
})();
const m18=(()=>{
const {isDriveVideo,mountDriveVideo}=m4;

const {videoPlaybackSource}=m5;

const {loadPortfolioImage}=m19;

const {mountVimeoPlayer}=m20;

function mountMediaViewer(dialog,{createVimeoPlayer}={}){
  const surface=dialog.querySelector('.lightbox-surface');
  const image=dialog.querySelector('#lightbox-image');
  const video=dialog.querySelector('#lightbox-video');
  const title=dialog.querySelector('#lightbox-title');
  const counter=dialog.querySelector('#lightbox-counter');
  const previous=dialog.querySelector('#lightbox-previous');
  const next=dialog.querySelector('#lightbox-next');
  const closeButton=dialog.querySelector('#lightbox-close');
  const fullscreenButton=dialog.querySelector('#lightbox-fullscreen');
  const projectButton=dialog.querySelector('#lightbox-project');
  const status=dialog.querySelector('#lightbox-status'),retry=dialog.querySelector('#lightbox-retry');
  const vimeoSlot=dialog.querySelector('#lightbox-vimeo'),vimeoLink=dialog.querySelector('#lightbox-vimeo-link');
  const drive=mountDriveVideo(vimeoSlot);
  const request=surface.requestFullscreen||surface.webkitRequestFullscreen;
  const nativeElement=()=>document.fullscreenElement||document.webkitFullscreenElement;
  let items=[],index=0,returnFocus=null,openProject=null,closing=false,cancelImage=null;
  const vimeo=vimeoSlot?mountVimeoPlayer(vimeoSlot,{...(createVimeoPlayer?{createPlayer:createVimeoPlayer}:{}),onStatus:state=>{if(vimeoLink)vimeoLink.hidden=state.status!=='error';},onPlay:()=>document.querySelectorAll('video').forEach(v=>v.pause())}):null;
  function showStatus(state){if(status){status.hidden=state==='ready';status.textContent=state==='error'?'This item could not load. Please retry or choose another.':'Loading image…';}if(retry)retry.hidden=state!=='error';}

  function paint(){
    const item=items[index];if(!item)return;
    cancelImage?.();cancelImage=null;showStatus('ready');
    drive.close();void vimeo?.close();if(vimeoSlot)vimeoSlot.hidden=true;if(vimeoLink)vimeoLink.hidden=true;
    if(video){video.pause();video.removeAttribute('src');video.load();video.hidden=true;}
    image.hidden=item.type!=='image';
    if(isDriveVideo(item.src)){image.removeAttribute('src');drive.open(item.src,item.alt);if(vimeoLink){vimeoLink.href=item.src;vimeoLink.textContent='OPEN IN GOOGLE DRIVE';vimeoLink.hidden=false;}}
    else if(item.type==='vimeo'){image.removeAttribute('src');if(!vimeo){showStatus('error');}else{vimeoSlot.hidden=false;if(vimeoLink){vimeoLink.textContent='OPEN IN VIMEO';const page=new URL(item.sourcePage||'https://vimeo.com/'+item.providerId);vimeoLink.href=page.origin==='https://vimeo.com'?page.href:'https://vimeo.com/'+item.providerId;}void vimeo.open({src:item.src,title:item.alt,sourcePage:item.sourcePage}).catch(()=>showStatus('error'));}}
    else if(item.type==='video'&&video){image.removeAttribute('src');video.poster=item.poster||'';video.src=videoPlaybackSource(item.src);video.hidden=false;video.setAttribute('aria-label',item.alt);}
    else{cancelImage=loadPortfolioImage(image,{src:item.src,fallback:item.thumbnail||item.fallback,alt:item.alt},showStatus);}
    counter.textContent=`${String(index+1).padStart(2,'0')} / ${String(items.length).padStart(2,'0')}`;
    previous.hidden=next.hidden=items.length<2;
  }
  function step(delta){if(!dialog.open||items.length<2)return;index=(index+delta+items.length)%items.length;paint();}
  function syncFullscreen(){const on=nativeElement()===surface;fullscreenButton.setAttribute('aria-pressed',String(on));fullscreenButton.textContent=on?'EXIT FULL SCREEN':'FULL SCREEN';}
  async function exitNative(){
    if(nativeElement()!==surface)return;
    try{const exit=document.exitFullscreen||document.webkitExitFullscreen;if(exit)await exit.call(document);}catch{}
  }
  async function toggleFullscreen(){
    if(nativeElement()===surface){await exitNative();return;}
    try{if(request)await request.call(surface,{navigationUI:'hide'});}catch{/* The viewport-filling viewer remains available. */}
  }
  async function close(){
    if(!dialog.open||closing)return;
    video?.pause();
    closing=true;await exitNative();dialog.close();closing=false;
  }
  function open({images,media,imageInfo={},index:initial=0,title:label='',onProject=null},{fullscreen=false}={}){
    const sources=media||images?.map(src=>({src,type:'image',thumbnail:imageInfo[src]?.thumbnail}));if(!sources?.length)return false;
    items=sources.filter(item=>item.src&&['image','video','vimeo'].includes(item.type)).map((item,i)=>({...item,alt:item.alt||item.label||`${label} — ${item.type==='image'?'image':'film'} ${i+1}`}));
    if(!items.length)return false;
    index=Math.max(0,Math.min(items.length-1,initial));
    title.textContent=label;openProject=onProject;projectButton.hidden=typeof onProject!=='function';
    if(!dialog.open){returnFocus=document.activeElement;dialog.showModal();}
    document.body.classList.add('viewer-is-open');paint();closeButton.focus({preventScroll:true});
    // Request synchronously in the click gesture; unsupported devices keep the full viewport dialog.
    if(fullscreen)void toggleFullscreen();
    return true;
  }
  closeButton.addEventListener('click',close);
  previous.addEventListener('click',()=>step(-1));next.addEventListener('click',()=>step(1));
  fullscreenButton.hidden=!request;
  fullscreenButton.addEventListener('click',toggleFullscreen);
  retry?.addEventListener('click',paint);
  video?.addEventListener('error',()=>{if(dialog.open&&items[index]?.type==='video')showStatus('error');});
  projectButton.addEventListener('click',async()=>{const action=openProject;await close();action?.();});
  dialog.addEventListener('cancel',event=>{event.preventDefault();void close();});
  dialog.addEventListener('close',()=>{
    cancelImage?.();cancelImage=null;void vimeo?.close();if(vimeoSlot)vimeoSlot.hidden=true;if(vimeoLink)vimeoLink.hidden=true;showStatus('ready');document.body.classList.remove('viewer-is-open');void exitNative();image.removeAttribute('src');if(video){video.pause();video.removeAttribute('src');video.load();video.hidden=true;}items=[];openProject=null;
    if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});returnFocus=null;
  });
  dialog.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'){event.preventDefault();step(-1);}
    if(event.key==='ArrowRight'){event.preventDefault();step(1);}
    if(event.key==='Tab'){
      const buttons=[...surface.querySelectorAll('button')].filter(button=>!button.hidden&&!button.disabled);
      const first=buttons[0],last=buttons.at(-1);
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
    }
  });
  let swipeStart=null;
  image.addEventListener('pointerdown',event=>{if(event.pointerType!=='mouse')swipeStart={x:event.clientX,y:event.clientY};});
  image.addEventListener('pointerup',event=>{if(!swipeStart)return;const dx=event.clientX-swipeStart.x,dy=event.clientY-swipeStart.y;swipeStart=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1);});
  image.addEventListener('pointercancel',()=>{swipeStart=null;});
  document.addEventListener('fullscreenchange',syncFullscreen);
  document.addEventListener('webkitfullscreenchange',syncFullscreen);
  document.addEventListener('play',event=>{if(event.target.tagName==='VIDEO')void vimeo?.pause();},true);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)void vimeo?.pause();});
  return {open,close,isOpen:()=>dialog.open};
}

return {mountMediaViewer};
})();
const m21=(()=>{
const {isDriveVideo}=m4;

const {videoPlaybackSource}=m5;

const {ROW_SIZES}=m13;

const {projectMedia}=m8;

const {loadPortfolioImage}=m19;

const {projectStoryFor}=m14;

const SEAT_JOURNEY_MS=720;
const SEAT_TURN_MS=880;
function seatEntranceElapsed(start,now){return Math.min(SEAT_JOURNEY_MS,Math.max(0,now-start));}
const clamp=n=>Math.max(0,Math.min(1,Number.isFinite(n)?n:0));
const blend=(a,b,t)=>a+(b-a)*t;
const ease=t=>{const x=clamp(t);return x*x*(3-2*x);};
function headTurnFrame(progress,direction=1,motion=true){
  const p=motion?clamp(progress):1;
  return {yaw:(direction<0?-1:1)*.34*Math.sin(Math.PI*p)**2,screenOpacity:p<.5?1-ease((p-.28)/.22):ease((p-.5)/.24),swap:p>=.5,done:p===1};
}
function adjacentScreening(index,delta,count){return count>0?((index+Math.sign(delta))%count+count)%count:0;}
// One camera path for every project: approach, sit, then lift the gaze to the screen.
const CAMERA_STOPS=Object.freeze([
  {at:0,y:-990,z:2260,lookY:80,lookZ:800},
  {at:.42,y:-100,z:1750,lookY:165,lookZ:1150},
  {at:.67,y:105,z:1610,lookY:-40,lookZ:180},
  {at:1,y:90,z:1560,lookY:-330,lookZ:0}
]);
function seatCameraFrame(progress,width,height,motion=true,reservedBottom=0){
  const p=motion?clamp(progress):1;
  const index=Math.min(CAMERA_STOPS.length-2,CAMERA_STOPS.findIndex((s,i)=>i<CAMERA_STOPS.length-1&&p<=CAMERA_STOPS[i+1].at));
  const a=CAMERA_STOPS[Math.max(0,index)],b=CAMERA_STOPS[Math.max(0,index)+1];
  let t=clamp((p-a.at)/(b.at-a.at));t=t*t*(3-2*t);
  const y=blend(a.y,b.y,t),z=blend(a.z,b.z,t),lookY=blend(a.lookY,b.lookY,t),lookZ=blend(a.lookZ,b.lookZ,t);
  const angle=Math.atan2(y-lookY,z-lookZ);
  const screenWidth=Math.min(Math.max(1,width)*.92,Math.max(1,height)*(height<520?.90:1.48));
  const desktopSeatView=width>760 ? height*.88 : Infinity;
  const focal=Math.min(desktopSeatView,screenWidth*Math.hypot(420,1560)/1000,Math.max(1,height*.53-reservedBottom)/.177);
  return {progress:p,y,z,angle,focal,opacity:clamp(p/.075),settled:p===1};
}
// Also used to cull seat backs before they pass through the camera's near plane.
function projectCinemaPoint(point,frame,width,height){
  const dy=point.y-frame.y,dz=point.z-frame.z,s=Math.sin(frame.angle),c=Math.cos(frame.angle);
  const z=s*dy+c*dz,yaw=frame.yaw||0,depth=-Math.sin(yaw)*point.x+Math.cos(yaw)*z,scale=frame.focal/-depth;
  return {x:width/2+(Math.cos(yaw)*point.x+Math.sin(yaw)*z)*scale,y:height*.47+(c*dy-s*dz)*scale,depth,scale};
}

function mountSeatJourney(dialog,getMotion,{onGallery,onProject,onSelect,getReturnSeat,onFilm}={}){
  const $=name=>dialog.querySelector('[data-journey-'+name+']');
  const viewport=$('viewport'),world=$('world'),screen=$('screen'),image=$('image'),placeholder=$('placeholder');
  const mediaKind=$('media-kind'),previewVideo=document.createElement('video');previewVideo.className='pov-video-preview';previewVideo.playsInline=true;previewVideo.muted=true;previewVideo.preload='metadata';previewVideo.hidden=true;screen.append(previewVideo);
  const title=$('title'),seatLabel=$('seat'),status=$('status'),counter=$('counter');
  const closeButton=$('close'),previous=$('previous'),next=$('next'),gallery=$('gallery'),projectButton=$('project');
  const previousShow=$('previous-show'),nextShow=$('next-show'),programmeCounter=$('programme'),turnControls=$('turn-controls');
  const info=$('info');
  const synopsis=$('synopsis');
  const films=$('films');
  const seats=[];
  let frameId=0,elapsed=0,lastTime=0,entranceStart=0,entranceTimer=0,returnFocus=null,scrollY=0,openProject=null,images=[],imageIndex=0,loadToken=0;
  let savedBody=null;
  let imageInfo={},cancelImage=null;
  let programme=[],programmeIndex=0,seatLabelFor=null,turn=null,swipe=null,suppressClickUntil=0;

  ROW_SIZES.forEach((count,row)=>{
    for(let col=0;col<count;col++){
      const node=document.createElement('img');node.src='assets/media/navy-velvet-seat-256-v2.png';node.alt='';node.width=132;node.height=132;node.draggable=false;node.className='pov-seat';
      // A regular six-column scenic grid, without an aisle gap or added floor lights.
      const x=(col-(count-1)/2)*139,y=232-row*12,z=420+row*210;
      node.style.transform=`translate3d(${x-66}px,${y-66}px,${z}px)`;node.setAttribute('aria-hidden','true');
      world.append(node);seats.push({node,x,y,z});
    }
  });
  function paint(){
    if(!dialog.open)return;
    if(turn){
      const change=headTurnFrame(turn.elapsed/SEAT_TURN_MS,turn.direction,getMotion());
      if(change.swap&&!turn.swapped){turn.swapped=true;changeScreening(turn.index);}
      if(change.done){turn=null;dialog.dataset.phase='seated';status.textContent='Your screening';previousShow.disabled=nextShow.disabled=previous.disabled=next.disabled=gallery.disabled=projectButton.disabled=false;}
    }
    const width=viewport.clientWidth,height=viewport.clientHeight;
    const reserved=(info.offsetHeight||0)+(width<=760?68:20);
    const frame=seatCameraFrame(elapsed/SEAT_JOURNEY_MS,width,height,getMotion(),reserved);
    const change=turn?headTurnFrame(turn.elapsed/SEAT_TURN_MS,turn.direction,getMotion()):{yaw:0,screenOpacity:1};frame.yaw=change.yaw;
    viewport.style.perspective=`${frame.focal}px`;
    world.style.transform=`translateZ(${frame.focal}px) rotateY(${frame.yaw}rad) rotateX(${frame.angle}rad) translate3d(0,${-frame.y}px,${-frame.z}px)`;
    viewport.style.opacity=String(frame.opacity);
    const arrival=1-(1-frame.progress)**2;
    screen.style.setProperty('--pov-arrival-scale',String(.82+.18*arrival));
    screen.style.setProperty('--pov-arrival-lift',`${19*(1-arrival)}px`);
    // Use the same head turn for the real seat world and the large screen.
    // Width is read from layout, not its transformed bounding box.
    const yaw=frame.yaw;
    screen.style.setProperty('--pov-turn-x',`${-Math.sin(yaw)*screen.offsetWidth*.78}px`);
    screen.style.setProperty('--pov-turn-yaw',`${yaw}rad`);
    screen.style.setProperty('--pov-turn-scale',String(1-.13*Math.abs(Math.sin(yaw))));
    screen.style.opacity=String(turn?.elapsed?(.22+.78*change.screenOpacity):ease((frame.progress-.45)/.45));
    for(const seat of seats)seat.node.style.visibility=projectCinemaPoint(seat,frame,width,height).depth < -100?'visible':'hidden';
    if(frame.settled&&!turn)settle();
  }
  function settle(){
    clearTimeout(entranceTimer);entranceTimer=0;
    dialog.dataset.phase='seated';viewport.style.opacity='1';status.textContent='Your screening';
  }
  function tick(now){
    frameId=0;if(!dialog.open)return;
    if(!document.hidden){if(dialog.dataset.phase==='entering')elapsed=seatEntranceElapsed(entranceStart,now);else if(lastTime&&turn)turn.elapsed+=Math.min(80,Math.max(0,now-lastTime));lastTime=now;paint();}
    else lastTime=0;
    if((turn||dialog.dataset.phase!=='seated')&&!document.hidden)frameId=requestAnimationFrame(tick);
  }
  function resume(){
    if(!dialog.open)return;
    if(!getMotion()){elapsed=SEAT_JOURNEY_MS;if(turn)turn.elapsed=SEAT_TURN_MS;}
    lastTime=0;paint();cancelAnimationFrame(frameId);frameId=0;
    if((turn||dialog.dataset.phase!=='seated')&&!document.hidden)frameId=requestAnimationFrame(tick);
  }
  function describeProgramme(){
    turnControls.hidden=programme.length<2;
    programmeCounter.textContent=`${String(programmeIndex+1).padStart(2,'0')} / ${String(Math.max(1,programme.length)).padStart(2,'0')}`;
  }
  function changeScreening(index){
    const project=programme[index];if(!project)return;
    programmeIndex=index;imageInfo=project.imageInfo||{};images=projectMedia(project);openProject=project.id;title.textContent=project.title;const story=projectStoryFor(project.id,project);if(synopsis){synopsis.hidden=!story;synopsis.textContent=story?`FEATURED STORY — ${story.intro}`:'';}if(films){films.hidden=!project.videos?.length;films.textContent=project.videos?.length>1?`WATCH ${project.videos.length} FILMS`:'WATCH FILM';}
    if(seatLabelFor)seatLabel.textContent=seatLabelFor(project);
    describeProgramme();showImage(0);onSelect?.(project.id);
  }
  function turnTo(direction){
    if(!dialog.open||turn||dialog.dataset.phase!=='seated'||programme.length<2)return false;
    const index=adjacentScreening(programmeIndex,direction,programme.length),first=projectMedia(programme[index])[0],src=first?.type==='image'?first.src:first?.poster;
    if(src){const preload=new Image();preload.src=src;}
    turn={direction,index,elapsed:0,swapped:false};dialog.dataset.phase='turning';status.textContent=direction<0?'Previous screening':'Next screening';
    previousShow.disabled=nextShow.disabled=previous.disabled=next.disabled=gallery.disabled=projectButton.disabled=true;resume();return true;
  }
  function showImage(index){
    imageIndex=(index+images.length)%images.length||0;
    const token=++loadToken;cancelImage?.();previewVideo.pause();previewVideo.removeAttribute('src');previewVideo.hidden=true;image.hidden=true;placeholder.hidden=false;
    const item=images[imageIndex],isFilm=item&&item.type!=='image';screen.disabled=!item;gallery.hidden=!item;
    previous.hidden=next.hidden=images.length<2;counter.textContent=images.length?`${String(imageIndex+1).padStart(2,'0')} / ${String(images.length).padStart(2,'0')}`:'From the archive';
    if(mediaKind)mediaKind.textContent=isFilm?'FILM':['graphic','graphics','rendering','render','design'].includes(item?.mediaKind)?'DESIGN':'PHOTO';
    if(!item){placeholder.textContent='Project material is being prepared.';return;}
    if(item.type==='video'&&!isDriveVideo(item.src)){
      previewVideo.hidden=false;previewVideo.src=videoPlaybackSource(item.src);previewVideo.poster=item.poster||'';previewVideo.onloadeddata=()=>{if(token!==loadToken||!dialog.open)return;placeholder.hidden=true;previewVideo.play().catch(()=>{});};previewVideo.onerror=()=>{if(token===loadToken){placeholder.textContent='Open film in full screen';placeholder.hidden=false;}};placeholder.textContent='Loading film…';return;
    }
    const src=isFilm?item.poster:item.src;
    if(!src){placeholder.textContent=isFilm?'WATCH FILM':'Image unavailable';return;}
    placeholder.textContent=isFilm?'Loading film preview…':'Loading image…';
    cancelImage=loadPortfolioImage(image,{src,fallback:item.thumbnail||imageInfo[src]?.thumbnail,alt:isFilm?`${title.textContent} — film preview`:title.textContent},state=>{
      if(token!==loadToken||!dialog.open)return;
      placeholder.hidden=state==='ready';
      if(state==='error'){placeholder.textContent=isFilm?'WATCH FILM':'Image unavailable. Open full screen to retry.';}
    });
  }
  function lockPage(){
    scrollY=window.scrollY;
    savedBody={position:document.body.style.position,top:document.body.style.top,width:document.body.style.width};
    document.body.style.position='fixed';document.body.style.top=`${-scrollY}px`;document.body.style.width='100%';
    document.body.classList.add('seat-journey-is-open');
  }
  function releasePage(){
    if(!savedBody)return;
    Object.assign(document.body.style,savedBody);savedBody=null;
    document.body.classList.remove('seat-journey-is-open');
    const root=document.documentElement,behavior=root.style.scrollBehavior;root.style.scrollBehavior='auto';window.scrollTo({top:scrollY,behavior:'instant'});root.style.scrollBehavior=behavior;
  }
  function close(){if(dialog.open)dialog.close();}
  function open(project,{seat='',trigger=null,programme:entries=[],seatLabelFor:labelFor=null}={}){
    if(!project)return false;
    cancelAnimationFrame(frameId);clearTimeout(entranceTimer);loadToken++;elapsed=getMotion()?0:SEAT_JOURNEY_MS;lastTime=0;entranceStart=performance.now();
    turn=null;swipe=null;programme=entries.length?entries:[project];programmeIndex=Math.max(0,programme.findIndex(p=>p.id===project.id));seatLabelFor=labelFor;
    previousShow.disabled=nextShow.disabled=previous.disabled=next.disabled=gallery.disabled=projectButton.disabled=false;describeProgramme();
    imageInfo=project.imageInfo||{};images=projectMedia(project);openProject=project.id;title.textContent=project.title;seatLabel.textContent=seat;status.textContent='Take your seat';if(films){films.hidden=!project.videos?.length;films.textContent=project.videos?.length>1?`WATCH ${project.videos.length} FILMS`:'WATCH FILM';}
    dialog.dataset.phase='entering';
    if(!dialog.open){returnFocus=trigger||document.activeElement;lockPage();dialog.showModal();}
    closeButton.focus({preventScroll:true});showImage(0);resume();
    // Browsers can throttle animation frames while decoding the first film.
    // Navigation must become available after the entrance even if no frame arrives.
    if(dialog.dataset.phase==='entering')entranceTimer=setTimeout(()=>{if(dialog.open&&dialog.dataset.phase==='entering'){elapsed=SEAT_JOURNEY_MS;paint();}},SEAT_JOURNEY_MS+100);
    return true;
  }
  closeButton.addEventListener('click',close);
  dialog.addEventListener('cancel',event=>{event.preventDefault();close();});
  dialog.addEventListener('close',()=>{
    cancelAnimationFrame(frameId);clearTimeout(entranceTimer);entranceTimer=0;frameId=0;loadToken++;cancelImage?.();cancelImage=null;releasePage();
    const focus=getReturnSeat?.(openProject)||returnFocus;if(focus?.isConnected)focus.focus({preventScroll:true});returnFocus=null;
    previewVideo.pause();previewVideo.removeAttribute('src');previewVideo.hidden=true;image.removeAttribute('src');images=[];openProject=null;turn=null;swipe=null;dialog.dataset.phase='closed';
  });
  function showGallery(){if(performance.now()<suppressClickUntil||turn)return;if(images.length){previewVideo.pause();onGallery?.({media:images,index:imageIndex,title:title.textContent,id:openProject});}}
  screen.addEventListener('click',showGallery);gallery.addEventListener('click',showGallery);
  films?.addEventListener('click',()=>{if(!turn)onFilm?.(openProject);});
  previous.addEventListener('click',()=>showImage(imageIndex-1));next.addEventListener('click',()=>showImage(imageIndex+1));
  previousShow.addEventListener('click',()=>turnTo(-1));nextShow.addEventListener('click',()=>turnTo(1));
  viewport.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse'||dialog.dataset.phase!=='seated')return;swipe={x:event.clientX,y:event.clientY,image:screen.contains(event.target)};});
  viewport.addEventListener('pointerup',event=>{
    if(!swipe)return;const start=swipe;swipe=null;const dx=event.clientX-start.x,dy=event.clientY-start.y;
    if(Math.abs(dx)<48||Math.abs(dx)<Math.abs(dy)*1.4)return;
    if(event.cancelable)event.preventDefault();suppressClickUntil=performance.now()+400;
    if(start.image){if(images.length>1)showImage(imageIndex+(dx<0?1:-1));}else turnTo(dx<0?1:-1);
  });
  viewport.addEventListener('pointercancel',()=>{swipe=null;});
  projectButton.addEventListener('click',()=>{const id=openProject;close();onProject?.(id);});
  dialog.addEventListener('keydown',event=>{
    if(['PageUp','PageDown'].includes(event.key)){event.preventDefault();turnTo(event.key==='PageDown'?1:-1);return;}
    if(event.key==='ArrowLeft'&&images.length>1){event.preventDefault();showImage(imageIndex-1);}
    if(event.key==='ArrowRight'&&images.length>1){event.preventDefault();showImage(imageIndex+1);}
  });
  document.addEventListener('visibilitychange',resume);
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(paint).observe(viewport);
  return {open,close,turnTo,isOpen:()=>dialog.open,setMotion:resume};
}

return {SEAT_JOURNEY_MS,SEAT_TURN_MS,seatEntranceElapsed,headTurnFrame,adjacentScreening,seatCameraFrame,projectCinemaPoint,mountSeatJourney};
})();
const m22=(()=>{
function seatPromptPosition(rect,width,height,bubbleWidth=208,bubbleHeight=76){
  const x=Math.max(12,Math.min(width-bubbleWidth-12,rect.left+rect.width/2-bubbleWidth/2));
  const below=rect.top<bubbleHeight+20;
  const y=Math.max(12,Math.min(height-bubbleHeight-12,below?rect.bottom+12:rect.top-bubbleHeight-12));
  return {x,y,below,arrow:Math.max(20,Math.min(bubbleWidth-20,rect.left+rect.width/2-x))};
}

function mountSeatPrompt(bubble,{onConfirm}={}){
  const confirm=bubble.querySelector('[data-seat-confirm]'),cancel=bubble.querySelector('[data-seat-cancel]'),label=bubble.querySelector('[data-seat-label]');
  let pending=null;
  function hide(restore=false){
    const prior=pending;pending=null;bubble.hidden=true;
    if(prior?.trigger){prior.trigger.setAttribute('aria-expanded','false');if(restore&&prior.trigger.isConnected)prior.trigger.focus({preventScroll:true});}
  }
  function position(){
    if(!pending)return;
    if(!pending.trigger.isConnected){hide();return;}
    const p=seatPromptPosition(pending.trigger.getBoundingClientRect(),window.innerWidth,window.innerHeight,bubble.offsetWidth||208,bubble.offsetHeight||76);
    bubble.style.left=`${p.x}px`;bubble.style.top=`${p.y}px`;bubble.style.setProperty('--seat-arrow',`${p.arrow}px`);bubble.dataset.below=String(p.below);
  }
  function takeSeat(){const choice=pending;if(!choice)return;hide();onConfirm?.(choice);}
  function offer(trigger,{id,label:seatLabel}={}){
    if(pending?.id===id&&pending.trigger===trigger){takeSeat();return;}
    hide();pending={id,trigger,label:seatLabel};label.textContent=seatLabel;
    trigger.setAttribute('aria-expanded','true');trigger.setAttribute('aria-controls',bubble.id);
    bubble.hidden=false;position();confirm.focus({preventScroll:true});
  }
  confirm.addEventListener('click',takeSeat);cancel.addEventListener('click',()=>hide(true));
  document.addEventListener('pointerdown',event=>{if(pending&&!bubble.contains(event.target)&&!event.target.closest?.('.seat[data-project]'))hide();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&pending){event.preventDefault();hide(true);}});
  window.addEventListener('scroll',()=>hide(),{passive:true});window.addEventListener('resize',position);
  return {offer,hide,isOpen:()=>!bubble.hidden};
}

return {seatPromptPosition,mountSeatPrompt};
})();
(async()=>{
const {filmChannels,filmChannel}=m1;

const {frameComparison}=m2;

const {mountAuditorium}=m3;

const {isDriveVideo}=m4;

const {videoPlaybackSource}=m5;

const {loadOwnerContent}=m10;

const {ROW_SIZES,CAPACITY,pageCount,pageEntries,seatCoordinates,filterEntries,CINEMAS,cinemaEntries,cinemaPageCount,cinemaPageEntries,projectLocation}=m13;

const {projectStoryFor}=m14;

const {mountTagline}=m15;

const {mountOpeningTransition}=m17;

const {mountMediaViewer}=m18;

const {mountSeatJourney}=m21;

const {mountSeatPrompt}=m22;

const {projectMedia}=m8;

const {loadPortfolioImage}=m19;

const $=id=>document.getElementById(id);
const viewer=mountMediaViewer($('lightbox'));
const taglineArtwork=$('tagline-artwork');
const state={entries:[],redirects:{},cinema:'c1',page:0,selected:null,dialogId:null,manual:false,screenVersion:0,ticketNumber:0};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let savedMotion;try{savedMotion=localStorage.getItem('anker-motion');}catch{}
let motion=savedMotion? savedMotion==='on':!reduced.matches;
let openingTransition=null;
let seatJourney=null;
let seatPrompt=null;
const getMotion=()=>motion;
// The tagline starts by itself, independently of saved camera-motion preferences.
mountTagline($('tagline-lights'),taglineArtwork);
function setMotion(value){motion=value;document.documentElement.dataset.motion=motion?'on':'off';$('motion-toggle').setAttribute('aria-pressed',String(!motion));$('motion-toggle').textContent=motion?'Reduce movement':'Restore movement';openingTransition?.refresh();seatJourney?.setMotion();document.querySelectorAll('img[data-animation-source]').forEach(img=>{img.src=motion?img.dataset.animationSource:img.dataset.animationPoster;});}
setMotion(motion);
function rememberMotion(){savedMotion=motion?'on':'off';try{localStorage.setItem('anker-motion',savedMotion);}catch{}}
$('motion-toggle').addEventListener('click',()=>{setMotion(!motion);rememberMotion();});
reduced.addEventListener('change',()=>{if(!savedMotion)setMotion(!reduced.matches);});

const menu=$('site-menu');
function setMenu(open){menu.hidden=!open;$('menu-toggle').setAttribute('aria-expanded',String(open));document.body.classList.toggle('menu-is-open',open);if(open)menu.querySelector('a').focus();}
$('menu-toggle').addEventListener('click',()=>setMenu(menu.hidden));
menu.addEventListener('click',event=>{if(event.target.closest('a'))setMenu(false);});
menu.addEventListener('keydown',event=>{if(event.key!=='Tab')return;const items=[...menu.querySelectorAll('a')];if(event.shiftKey&&document.activeElement===items[0]){event.preventDefault();$('menu-toggle').focus();}else if(!event.shiftKey&&document.activeElement===items.at(-1)){event.preventDefault();$('menu-toggle').focus();}});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!menu.hidden){setMenu(false);$('menu-toggle').focus();}});

const opening=document.querySelector('.opening');
openingTransition=mountOpeningTransition(opening,$('work'),getMotion);

$('replay-opening').addEventListener('click',()=>{window.scrollTo({top:0,behavior:motion?'smooth':'instant'});});

const make=(tag,className,text)=>{const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el;};
const later=ms=>new Promise(resolve=>setTimeout(resolve,motion?ms:0));
function playMicroAnimation(element,name){if(!motion||!element)return;element.classList.remove(name);void element.offsetWidth;element.classList.add(name);const expected=name==='ringing'?'bell-wave':'seat-response';const clear=event=>{if(event.animationName!==expected)return;element.classList.remove(name);element.removeEventListener('animationend',clear);element.removeEventListener('animationcancel',clear);};element.addEventListener('animationend',clear);element.addEventListener('animationcancel',clear);}
const seatIndexFor=id=>state.entries.findIndex(p=>p.id===id);
const selected=()=>state.entries.find(p=>p.id===state.selected);
function buildSeats(){
  seatPrompt?.hide();
  const entries=cinemaPageEntries(state.entries,state.cinema,state.page);const frag=document.createDocumentFragment();let cursor=0;
  ROW_SIZES.forEach((count,row)=>{
    const rowEl=make('div','seat-row');rowEl.append(make('span','row-letter',String.fromCharCode(65+row)));
    for(let col=0;col<count;col++,cursor++){
      const project=entries[cursor],coords=seatCoordinates(cursor);const btn=make('button','seat');btn.type='button';btn.dataset.index=String(cursor);btn.dataset.seat=coords.label;
      const visual=make('span','seat-visual');visual.setAttribute('aria-hidden','true');
      const upholstery=make('img','seat-upholstery');upholstery.src='assets/media/navy-velvet-seat-256-v2.png';upholstery.alt='';upholstery.width=256;upholstery.height=256;upholstery.decoding='async';upholstery.draggable=false;
      visual.append(upholstery,make('span','seat-number',String(col+1).padStart(2,'0')));btn.append(visual);
      if(project){btn.dataset.project=project.id;btn.setAttribute('aria-label',`${coords.label}: ${project.title}`);btn.setAttribute('aria-pressed',String(project.id===state.selected));btn.setAttribute('aria-haspopup','dialog');btn.setAttribute('aria-expanded','false');btn.tabIndex=project.id===state.selected?0:-1;btn.title=project.title;}
      else{btn.disabled=true;btn.setAttribute('aria-label',`${coords.label}: no project assigned`);}
      rowEl.append(btn);
    }frag.append(rowEl);
  });
  $('cinema-map').replaceChildren(frag);const cinema=CINEMAS.find(c=>c.id===state.cinema);$('cinema-map').setAttribute('aria-label',`Cinema ${cinema.number}, page ${state.page+1} project seats`);
  $('cinema-number').textContent='CINEMA '+cinema.number;$('cinema-heading').textContent=cinema.title;document.querySelectorAll('[data-cinema-category]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.cinemaCategory===state.cinema)));
  $('cinema-page').textContent=String(state.page+1).padStart(2,'0')+' / '+String(cinemaPageCount(state.entries,state.cinema)).padStart(2,'0');
  $('cinema-prev').disabled=state.page===0;$('cinema-next').disabled=state.page>=cinemaPageCount(state.entries,state.cinema)-1;
  const empty=cinemaEntries(state.entries,state.cinema).length===0;
  $('screen-open').disabled=$('issue-ticket').disabled=empty;
  if(empty){state.screenVersion++;$('screen-image').hidden=true;$('screen-placeholder').hidden=false;$('screen-placeholder-title').textContent='Programme coming soon.';$('screen-project-title').textContent='No projects in this cinema yet.';$('screen-project-year').textContent='';$('screen-open').setAttribute('aria-label','No projects in this cinema yet');$('selected-title').textContent='Programme coming soon.';$('selected-seat').textContent='CINEMA '+cinema.number;}
  openingTransition.refresh();
}
async function paintScreen(project){
  const token=++state.screenVersion;const img=$('screen-image');img.classList.remove('is-changing');
  let readyImage=null;
  const first=projectMedia(project)[0];const cover=first?.type==='image'?first.src:first?.poster||project.images[0];
  if(cover){const preload=new Image();preload.src=cover;try{await preload.decode();readyImage=preload;}catch{}}
  if(token!==state.screenVersion)return;
  img.classList.add('is-changing');
  await later(160);if(token!==state.screenVersion)return;
  $('screen-project-title').textContent=project.title;$('screen-project-year').textContent=project.year||'';
  const filmFirst=first&&first.type!=='image';
  $('screen-open').setAttribute('aria-label',filmFirst?`Watch ${project.title}`:first?`View ${project.title} full screen`:`Open ${project.title}`);
  $('screen-open-label').textContent=filmFirst?'WATCH FILM':first?'FULL SCREEN':'VIEW PROJECT';
  if(readyImage){
    img.src=readyImage.src;img.alt=project.title;img.hidden=false;$('screen-placeholder').hidden=true;
  }else{img.hidden=true;$('screen-placeholder').hidden=false;$('screen-placeholder-title').textContent=project.title;}
  img.classList.remove('is-changing');
}
function selectProject(id,{manual=true,issue=false}={}){
  const project=state.entries.find(p=>p.id===id);if(!project)return;
  const location=projectLocation(state.entries,id);if(location.cinema!==state.cinema||location.page!==state.page){state.cinema=location.cinema;state.page=location.page;state.selected=id;buildSeats();}
  state.selected=id;if(manual)state.manual=true;
  document.querySelector('.selection-bar').setAttribute('aria-live',manual?'polite':'off');
  const locationNow=projectLocation(state.entries,id);
  $('selected-seat').textContent=`CINEMA ${CINEMAS.find(c=>c.id===locationNow.cinema).number} / PAGE ${locationNow.page+1} / SEAT ${locationNow.seat}`;
  $('selected-title').textContent=project.title;
  document.querySelectorAll('.seat[data-project]').forEach(button=>{const on=button.dataset.project===id;button.setAttribute('aria-pressed',String(on));button.tabIndex=on?0:-1;if(on&&manual)playMicroAnimation(button,'just-selected');});
  paintScreen(project);if(issue)issueTicket(false);
}
async function changeCinema(delta){
  seatPrompt?.hide();
  const target=Math.max(0,Math.min(cinemaPageCount(state.entries,state.cinema)-1,state.page+delta));if(target===state.page)return;
  state.manual=true;const map=$('cinema-map');map.style.setProperty('--slide-direction',delta>0?'-20px':'20px');map.classList.add('changing');
  await later(180);state.page=target;const entry=cinemaPageEntries(state.entries,state.cinema,state.page)[0];state.selected=entry?.id||null;buildSeats();if(entry)selectProject(entry.id);map.classList.remove('changing');
}
$('cinema-prev').addEventListener('click',()=>changeCinema(-1));$('cinema-next').addEventListener('click',()=>changeCinema(1));
document.querySelectorAll('[data-cinema-category]').forEach(button=>button.addEventListener('click',()=>{const cinema=button.dataset.cinemaCategory;if(cinema===state.cinema)return;seatPrompt?.hide();state.cinema=cinema;state.page=0;state.manual=true;const project=cinemaEntries(state.entries,cinema)[0];state.selected=project?.id||null;buildSeats();if(project)selectProject(project.id);}));
const openAuditorium=mountAuditorium(getMotion);
seatJourney=mountSeatJourney($('seat-journey'),getMotion,{
  onGallery:({media,index,title,id})=>viewer.open({media,index,title,onProject:()=>{seatJourney.close();openProject(id);}},{fullscreen:true}),
  onProject:id=>openProject(id),
  onFilm:id=>{const p=state.entries.find(p=>p.id===id);if(p?.videos?.length){const media=projectMedia(p);viewer.open({media,index:media.findIndex(item=>item.type!=='image'),title:p.title,onProject:()=>{seatJourney.close();openProject(id);}},{fullscreen:true});}},
  onSelect:id=>selectProject(id),
  getReturnSeat:id=>[...document.querySelectorAll('.seat[data-project]')].find(button=>button.dataset.project===id)
});
const programmeSeat=project=>{const location=projectLocation(state.entries,project.id);return `CINEMA ${CINEMAS.find(c=>c.id===location.cinema).number} / PAGE ${location.page+1} / SEAT ${location.seat}`;};
seatPrompt=mountSeatPrompt($('seat-prompt'),{onConfirm:({id,trigger})=>{selectProject(id,{issue:true});seatJourney.open(selected(),{seat:$('selected-seat').textContent,trigger,programme:cinemaEntries(state.entries,state.cinema),seatLabelFor:programmeSeat});}});
$('cinema-map').addEventListener('click',event=>{const btn=event.target.closest('.seat[data-project]');if(btn)enterSeat(btn.dataset.project)});
function enterSeat(id,filmId){
 selectProject(id);
 const btn=document.querySelector('.seat[aria-pressed=true][data-project]');
 const seat=selected(),channel=seat.channelFilms;
 const p=channel?.find(entry=>entry.id===filmId)||channel?.[0]||seat;
 const programme=channel||(seat.cinema==='c4'?[seat]:cinemaEntries(state.entries,state.cinema));
 const position=programme.findIndex(entry=>entry.id===p.id),media=projectMedia(p),film=media.find(m=>m.type==='video'),still=media.find(m=>m.type==='image');
 const photos=[...new Set([media[0]?.poster,still?.src,still?.thumbnail,...media.filter(m=>m.type==='image').map(m=>m.src)].filter(Boolean))];
 const gallery=media.filter(item=>item.type==='image');
 openAuditorium({filmList:channel,projectId:p.id,previous:programme[position-1]?.id,next:programme[position+1]?.id,onMove:channel?nextFilm=>enterSeat(id,nextFilm):enterSeat,photoCount:gallery.length,onGallery:onProject=>viewer.open({media:gallery,index:0,title:p.title,onProject},{fullscreen:true}),title:p.title,youtubeId:p.cinema==='c4'?p.youtubeId:null,onProject:()=>openProject(seat.sourceProject||seat.id),index:Number(btn.dataset.index),photos,film:film?videoPlaybackSource(film.src):''},btn);
}
$('cinema-map').addEventListener('keydown',event=>{
  const btn=event.target.closest('.seat[data-project]');if(!btn)return;
  const index=Number(btn.dataset.index),coords=seatCoordinates(index);let next=index;
  if(event.key==='ArrowRight')next=index+1;else if(event.key==='ArrowLeft')next=index-1;
  else if(event.key==='ArrowUp'||event.key==='ArrowDown'){
    const row=coords.row+(event.key==='ArrowUp'?-1:1);if(row<0||row>=ROW_SIZES.length)return;
    next=ROW_SIZES.slice(0,row).reduce((a,b)=>a+b,0)+Math.min(coords.column,ROW_SIZES[row]-1);
  }else if(event.key==='Home')next=0;else if(event.key==='End')next=cinemaPageEntries(state.entries,state.cinema,state.page).length-1;else return;
  const nextBtn=$('cinema-map').querySelector(`[data-index="${next}"][data-project]`);if(nextBtn){event.preventDefault();seatPrompt.hide();nextBtn.focus();selectProject(nextBtn.dataset.project);}
});
let swipeStart;
$('cinema-map').addEventListener('pointerdown',event=>{if(event.pointerType!=='mouse')swipeStart={x:event.clientX,y:event.clientY};});
$('cinema-map').addEventListener('pointerup',event=>{if(!swipeStart)return;const dx=event.clientX-swipeStart.x,dy=event.clientY-swipeStart.y;swipeStart=null;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5)changeCinema(dx<0?1:-1);});
$('cinema-map').addEventListener('pointercancel',()=>{swipeStart=null;});

function issueTicket(scroll,animate=true){
  const p=selected();if(!p)return;state.ticketNumber++;
  const card=make('article','admission-ticket invitation-ticket');if(motion&&animate)card.classList.add('issuing');const settle=event=>{if(event.type==='animationcancel'||event.animationName==='ticket-stub-nod'){card.classList.remove('issuing');card.removeEventListener('animationend',settle);card.removeEventListener('animationcancel',settle);}};card.addEventListener('animationend',settle);card.addEventListener('animationcancel',settle);card.style.setProperty('--ticket-color','#e4e9ec');
  const details=make('div','invitation-details');details.append(make('span','invitation-kicker','AN OPEN INVITATION'),make('h3','','Your next idea.'),make('p','','Let’s give it a stage.'));
  const link=make('a','invitation-link','MEET AT THE BOX OFFICE');link.href='#contact';details.append(link);
  const stub=make('div','invitation-stub');stub.append(make('span','','ADMIT ONE'),make('span','invitation-barcode'),make('span','','LET’S TALK'));stub.children[1].setAttribute('aria-hidden','true');
  card.append(details,stub);
  $('ticket-output').replaceChildren(card);if(scroll)$('ticket-machine').scrollIntoView({behavior:motion?'smooth':'instant',block:'center'});
}
$('issue-ticket').addEventListener('click',()=>issueTicket(true));
$('screen-open').addEventListener('click',()=>{const p=selected();if(!p)return;state.manual=true;if(p.cinema==='c4'){document.querySelector('.seat[aria-pressed=true]')?.click();return}const media=projectMedia(p);if(media.length)viewer.open({media,title:p.title,onProject:()=>openProject(p.id)},{fullscreen:true});else openProject(p.id);});

function renderIndex(query=''){
  const entries=filterEntries(state.entries,query);$('search-count').textContent=`${entries.length} archive ${entries.length===1?'entry':'entries'}`;
  const frag=document.createDocumentFragment();entries.forEach(project=>{const button=make('button','archive-entry');const story=projectStoryFor(project.id,project);if(story?.spotlight){button.classList.add('has-case-study');button.setAttribute('aria-label',`${project.title} — featured case study`);}const name=make('span','',project.title);if(story?.spotlight)name.append(make('em','archive-case-study-mark','CASE STUDY'));button.append(name,make('span','',project.year||project.projectDate?.year||project.sourceYear||'—'));button.addEventListener('click',async()=>{selectProject(project.id,{issue:true});openProject(project.id);});frag.append(button);});
  if(!entries.length)frag.append(make('p','','No matching projects. Try another name or year.'));
  $('archive-list').replaceChildren(frag);
}
$('archive-toggle').addEventListener('click',()=>{const open=$('archive-panel').hidden;$('archive-panel').hidden=!open;$('archive-toggle').setAttribute('aria-expanded',String(open));if(open){renderIndex($('project-search').value);$('project-search').focus();}});
$('project-search').addEventListener('input',event=>renderIndex(event.target.value));

const dialog=$('project-dialog');let focusReturn=null;let projectImageRequests=[];

const features=[
  {
    "id": "1izI9spxl5fjwdvyw8g6iowBpPPAE5p0j",
    "name": "BAM Festival",
    "brand": "Mercedes-Benz",
    "edition": "01   /   LIVE EXPERIENCE",
    "labels": [
      "Key visual",
      "Live stage"
    ],
    "title": "From the poster to the stage.",
    "copy": "At Central Harbourfront, the three letters of BAM went from a graphic signature to a full-scale stage element. I edited the opening film for the festival.",
    "photos": [
      "4db186_f8c03503bfee49f48a4905fcd6f48186~mv2-2048.jpg",
      "1_RJM0bfekgoUEuCgRB86IbWOW_z-PF2e.jpg",
      "4db186_fdf88a1b14d14aa18e5560a4b507a3c9~mv2-2048.jpg"
    ]
  },
  {
    "id": "1suawVT8NiDvCSslbqgJEKl84YRrUIBXc",
    "name": "Double Wear",
    "brand": "Estée Lauder",
    "edition": "02   /   BEAUTY",
    "labels": [
      "The playground",
      "Product detail"
    ],
    "title": "A playground at two scales.",
    "copy": "A giant foundation bottle marks the entrance. Inside the playground, the same silhouette returns at hand level. Slide between the wide view and the product display.",
    "photos": [
      "1Ix5RleI1lk5KBX9he6IHGlcy29o7mX2d.jpg",
      "178ugsz-H53BAGteo0JCJ4XcxdT-McZuW-4a236dfa09-srgb-v27.jpg",
      "1lQFOGt-f2BBx4AIdTzK4kXW5RmRvSTtq-ac0b408f38-srgb-v27.jpg"
    ]
  }
];
features.push({"id":"o4","compareOnly":true,"name":"Shangri-La Christmas","title":"From drawing to installation.","copy":"The carousel had to work at two distances. From across the lobby, the striped canopy draws the eye. Up close, the suspended ornaments and the circular seat give guests a place to stop for a photograph.","labels":["Design drawing","Installation"],"photos":["1-zMKuqyhXUWIw6iXXw9otHrYwdT5GLDW.jpg","1iwh5vGzNA-eypB3E9lZInk7v_rVeWhdL.jpg","1YOQ2Dyh2ewM2z3rix_DLeAmYw-6PV5Yd.png"]});
function featurePhotos(p,f){
  const images=projectMedia(p).filter(m=>m.type==='image');
  return f.photos.map(name=>images.find(m=>m.src.endsWith('/'+name))?.src);
}
function addFilmSeats(entries){
  const bam=entries.find(p=>p.id===features[0].id);
  const opening=bam&&projectMedia(bam).find(m=>m.type==='video'&&m.label==='Opening film');
  const films=[];
  if(opening)films.push({...bam,id:'cinema04-bam-opening',sourceProject:bam.id,cinema:'c4',title:'BAM Festival — Opening film',videos:[opening]});
  const channels=new Map();
  for(const p of entries.filter(p=>p.cinema==='c4')){
    const channelName=filmChannels.find(([key])=>key===filmChannel(p))?.[1];
    if(channelName&&(p.youtubeId||projectMedia(p).some(item=>item.type==='video'))){
      let channel=channels.get(channelName);
      if(!channel){
        channel={...p,title:channelName,images:p.images.length?p.images:p.youtubeId?['https://i.ytimg.com/vi/'+p.youtubeId+'/hqdefault.jpg']:[],channelFilms:[]};
        channels.set(channelName,channel)
      }
      channel.channelFilms.push(p);
      if(p.id!==channel.id)state.redirects[p.id]=channel.id;
      continue
    }
    if(p.youtubeId){films.push({...p,images:p.images.length?p.images:['https://i.ytimg.com/vi/'+p.youtubeId+'/hqdefault.jpg']});continue}
    const videos=projectMedia(p).filter(m=>m.type==='video');
    videos.forEach((video,i)=>films.push({...p,id:i?p.id+'-film-'+(i+1):p.id,title:videos.length>1?p.title+' — '+(video.label||String(i+1)):p.title,videos:[video]}));
  }
  const grouped=filmChannels.map(([,name])=>channels.get(name)).filter(Boolean);
  films.splice(opening?1:0,0,...grouped);
  return [...entries.filter(p=>p.cinema!=='c4'),...films]
}
function showSelection(){
  for(const f of features){
    const p=state.entries.find(e=>e.id===f.id);
    if(!p)continue;
    const [lead]=featurePhotos(p,f);
    if(f.compareOnly)continue;
    const card=make('button','feature-poster'),img=make('img','feature-photo'),bill=make('span','bill');
    img.alt='';img.loading='lazy';img.src=lead||projectMedia(p).find(m=>m.type==='image')?.src||p.videos[0].poster;
    bill.append(make('small','',f.brand),make('strong','',f.name),make('span','','View case study'));
    card.append(img,make('span','edition',f.edition),bill);
    const film=p.videos?.find(m=>m.type==='video'&&!isDriveVideo(m.src));
    if(film){
      const clip=make('video','poster-clip');clip.playsInline=true;clip.loop=true;clip.muted=true;clip.preload='none';
      clip.setAttribute('aria-hidden','true');card.append(clip);
      const stop=()=>{clip.pause();clip.classList.remove('running')};
      clip.onplaying=()=>clip.classList.add('running');clip.onpause=()=>clip.classList.remove('running');
      card.onpointerenter=e=>{
        if(!motion||e.pointerType==='touch'||navigator.connection?.saveData)return;
        if(!clip.src)clip.src=videoPlaybackSource(film.src);
        clip.play().catch(stop);
      };
      card.onpointerleave=stop;card.onblur=stop;
      new IntersectionObserver(([e])=>{if(!e.isIntersecting)stop()}).observe(card);
    }
    card.onclick=()=>{card.querySelector('video')?.pause();openProject(p.id);dialog.scrollTop=0};
    $('selection').insertBefore(card,$('routinu-poster'));
  }
  showComparisons();
  $('selection').classList.add('curated');
  $('selection').scrollLeft=0;
}
function comparison(p,f,onOpen){
  const [,before,after]=f.pair?[null,...f.pair]:featurePhotos(p,f);
  if(!before||!after)return null;
  const compare=make('div','compare'),range=make('input','split');
  if(f.compareOnly)compare.classList.add('installation');
  for(const [i,src] of [before,after].entries()){
    const image=make('img');image.loading='lazy';image.src=src;image.alt=f.labels[i];
    const layer=make('div','compare-layer');
    Object.assign(layer.style,{position:'absolute',inset:'0',overflow:'hidden',zIndex:i?'0':'1',clipPath:i?'none':'inset(0 calc(100% - var(--split)) 0 0)'});
    frameComparison(image,f.frames?.[i]);layer.append(image);
    compare.append(layer,make('span','compare-label',f.labels[i]));
  }
  range.type='range';range.value='50';
  range.setAttribute('aria-label',p.title+' — '+f.labels.join(' / '));
  range.oninput=()=>compare.style.setProperty('--split',range.value+'%');
  if(onOpen){
    let tap=null;
    range.onpointerdown=e=>{if(e.isPrimary&&e.button===0)tap={id:e.pointerId,x:e.clientX,y:e.clientY,value:range.value}};
    range.onpointermove=e=>{if(tap&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>6)tap=null};
    range.onpointercancel=()=>{tap=null};
    range.onpointerup=e=>{if(tap?.id===e.pointerId){range.value=tap.value;range.oninput();onOpen()}tap=null};
  }
  compare.append(make('span','divider','‹  ›'),range);
  return compare;
}
function showComparisons(){
  const selectedFeatures=[...features].sort((a,b)=>Number(!!b.compareOnly)-Number(!!a.compareOnly));
  const cases=window.ownerComparisons?window.ownerComparisons.flatMap(row=>{const p=state.entries.find(item=>item.id===row.target);return p?[{p,f:{name:p.title,labels:['Before','After'],pair:[row.before,row.after],frames:[row.beforeFrame,row.afterFrame]}}]:[]}):selectedFeatures.map(f=>({f,p:state.entries.find(p=>p.id===f.id)})).filter(({f,p})=>p&&featurePhotos(p,f).slice(1).every(Boolean));
  if(!cases.length)return;
  const section=make('section','featured-studies'),nav=make('div','compare-nav'),panel=make('div');
  section.id='comparisons';section.setAttribute('aria-label','Selected project comparisons');if(location.hash==='#comparisons')requestAnimationFrame(()=>section.scrollIntoView());
  const heading=make('h3');
  let current=0;
  heading.setAttribute('aria-live','polite');
  function display(index){
    current=index;
    const {f,p}=cases[index];
    const open=()=>{document.querySelector('[data-cinema-category="'+p.cinema+'"]')?.click();selectProject(p.id);openProject(p.id)};
    heading.textContent=f.name;
    const link=make('button','text-button','View project');link.setAttribute('aria-label','View '+f.name);link.onclick=open;
    panel.replaceChildren(comparison(p,f,open),link);

  }
  for(const step of [-1,1]){
    if(step===1)nav.append(heading);
    if(cases.length===1)continue;
    const btn=make('button','icon-button');
    btn.setAttribute('aria-label',step<0?'Previous comparison':'Next comparison');
    btn.append(document.querySelector(step<0?'#cinema-prev svg':'#cinema-next svg').cloneNode(true));
    btn.onclick=()=>display((current+step+cases.length)%cases.length);
    nav.append(btn);
  }
  section.append(nav,make('small','compare-hint','Drag to compare'),panel);$('work').after(section);display(0);
}
function featureStudy(p,container){
  const f=features.find(item=>item.id===p.id);
  if(!f)return;
  const compare=comparison(p,f);
  if(!compare)return;
  const section=make('section','study');
  section.append(make('h3','',f.title),make('p','',f.copy));
  section.append(compare,make('small','','Drag to compare   /   '+f.labels.join('   +   ')));
  container.hidden=false;container.prepend(section);
}

function fillProject(id){
  projectImageRequests.forEach(cancel=>cancel());projectImageRequests=[];
  dialog.querySelectorAll('video').forEach(video=>video.pause());
  const p=state.entries.find(entry=>entry.id===id);if(!p)return;
  state.dialogId=id;$('project-dialog-title').textContent=p.title;$('dialog-meta').textContent=[p.category,p.year,p.location].filter(Boolean).join(' / ');
  const story=projectStoryFor(id,p),storyContainer=$('dialog-story');
  storyContainer.replaceChildren();
  storyContainer.hidden=!story;
  if(story){
    const label=make('p','case-study-eyebrow',story.eyebrow||'CREATIVE CASE STUDY');
    const lead=make('p','case-study-lead',story.intro);
    const tag=make('span','case-study-stage',story.stage==='pitch-concept-only'?'PITCH CONCEPT':story.stage?.startsWith('executed')?'PROJECT STORY':'CREATIVE STORY');
    const header=make('div','case-study-header');header.append(label,tag,lead);
    storyContainer.append(header);
    const sections=make('div','case-study-sections');
    for(const [heading,copy] of [['THE CHALLENGE',story.challenge],['THE IDEA',story.approach],['MY ROLE',story.role],['THE RESULT',story.outcome]]){
      if(!copy)continue;
      const section=make('section','case-study-section');
      section.append(make('h3','',heading),make('p','',copy));sections.append(section);
    }
    storyContainer.append(sections);
    if(story.highlights?.length){
      const ribbon=make('ul','case-study-highlights');
      story.highlights.forEach(item=>ribbon.append(make('li','',item)));
      storyContainer.append(ribbon);
    }
  }
  featureStudy(p,storyContainer);
  if(id==='1izI9spxl5fjwdvyw8g6iowBpPPAE5p0j'){
    const opening=projectMedia(p).find(item=>item.type==='video' && item.label==='Opening film');
    if(opening){
      const lead=make('section','opening-film-lead');
      const watch=make('button','outline-button','Watch the opening film');
      watch.onclick=()=>viewer.open({media:[opening],index:0,title:'BAM Festival — Opening film'},{fullscreen:true});
      lead.append(make('p','case-study-lead','I edited the opening film for Mercedes-Benz’s BAM Festival.'),watch);
      storyContainer.prepend(lead);
      storyContainer.hidden=false;
    }
  }
  const frag=document.createDocumentFragment();
  const media=projectMedia(p);
  media.forEach((item,index)=>{
    if(item.type!=='image'){
      const figure=make('figure','project-film-card');
      if(item.type==='vimeo'||isDriveVideo(item.src)){
        const button=make('button','project-film-poster'),poster=make('img');button.setAttribute('aria-label',`Watch ${item.label||p.title}`);poster.src=item.poster||p.images[0]||'';poster.alt='';poster.width=item.width||1280;poster.height=item.height||720;poster.loading='lazy';button.append(poster,make('span','film-play-label','PLAY FILM'));
        button.addEventListener('click',()=>viewer.open({media,index,title:p.title},{fullscreen:true}));figure.append(button);
      }else{const video=make('video','project-film');video.src=videoPlaybackSource(item.src);video.controls=true;video.playsInline=true;video.preload='none';video.poster=item.poster||p.images[0]||'';video.setAttribute('aria-label',item.label||`${p.title} — film ${index+1}`);figure.append(video);}
      figure.append(make('figcaption','project-film-caption',[item.label||`Film ${index+1}`,item.contribution].filter(Boolean).join(' · ')));frag.append(figure);return;
    }
    const src=item.src,info={...p.imageInfo?.[src],...item},button=make('button','portfolio-image-button'),img=make('img');
    const kind=['graphic','graphics','rendering','render','design'].includes(info.mediaKind)?'design':'photo';button.setAttribute('aria-label',`View ${p.title}, ${kind} ${index+1} fullscreen`);button.dataset.mediaKind=info.mediaKind||'photo';button.setAttribute('aria-busy','true');
    img.width=info.width||1920;img.height=info.height||1280;img.loading='lazy';button.style.aspectRatio=`${img.width} / ${img.height}`;
    const usePreview=info.thumbnail&&info.animated&&!motion;
    const source=usePreview?info.thumbnail:src;if(info.animated){img.dataset.animationSource=src;img.dataset.animationPoster=info.thumbnail;button.append(make('span','media-motion-label','MOTION'));}
    const status=make('span','media-load-status','Loading image…');status.setAttribute('role','status');button.append(img,status);
    projectImageRequests.push(loadPortfolioImage(img,{src:source,fallback:usePreview?src:info.thumbnail,alt:`${p.title} — ${kind} ${index+1}`},state=>{status.hidden=state==='ready';status.textContent=state==='error'?'Image unavailable. Open to retry.':'Loading image…';button.setAttribute('aria-busy',String(state==='loading'));}));
    button.addEventListener('click',()=>viewer.open({media,index,title:p.title},{fullscreen:true}));frag.append(button);
  });
  if(!media.length)frag.append(make('div','dialog-placeholder','Project material is being prepared.'));
  $('dialog-media').replaceChildren(frag);$('dialog-description').replaceChildren();
  if(p.description!==undefined){if(p.description)$('dialog-description').append(make('p','',p.description));}
  else if(!story&&(p.images.length||p.videos?.length)){$('dialog-description').append(make('p','','Selected project visuals.'));}
  else if(!story){$('dialog-description').append(make('p','','This entry is part of the project archive. Images, project details and credits are awaiting curation.'));}
  $('project-previous').disabled=seatIndexFor(id)===0;$('project-next').disabled=seatIndexFor(id)===state.entries.length-1;dialog.scrollTop=0;
}
function openProject(id,{push=true}={}){
  fillProject(id);if(!state.dialogId)return;
  if(!dialog.open){focusReturn=document.activeElement;dialog.showModal();document.body.classList.add('dialog-is-open');}
  if(push)history.pushState({project:id},'',`#project=${encodeURIComponent(id)}`);
  $('project-close').focus();
}
function closeProject({route=true}={}){
  projectImageRequests.forEach(cancel=>cancel());projectImageRequests=[];
  dialog.querySelectorAll('video').forEach(video=>video.pause());
  if(viewer.isOpen())void viewer.close();
  if(dialog.open)dialog.close();document.body.classList.remove('dialog-is-open');state.dialogId=null;
  if(route){if(history.state?.project){history.back();}else history.replaceState(null,'','#work');}
  if(focusReturn?.isConnected)focusReturn.focus({preventScroll:true});
}
$('project-close').addEventListener('click',()=>closeProject());dialog.addEventListener('cancel',event=>{event.preventDefault();closeProject();});
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeProject();}});
function adjacentProject(delta){const p=state.entries[seatIndexFor(state.dialogId)+delta];if(!p)return;fillProject(p.id);history.replaceState({project:p.id},'',`#project=${encodeURIComponent(p.id)}`);}
$('project-previous').addEventListener('click',()=>adjacentProject(-1));$('project-next').addEventListener('click',()=>adjacentProject(1));
function syncRoute(){const match=location.hash.match(/^#project=(.+)$/);if(match){const requested=decodeURIComponent(match[1]),id=state.redirects[requested]||requested;if(state.entries.some(p=>p.id===id)){if(id!==requested)history.replaceState({project:id},'',`#project=${encodeURIComponent(id)}`);openProject(id,{push:false});}else history.replaceState(null,'','#work');}else if(dialog.open)closeProject({route:false});}
addEventListener('popstate',syncRoute);

// Sound is generated only after a direct user tap/click, for mobile autoplay compatibility.
// No downloaded audio file or extra network request is necessary.
let bellAudioContext=null;
function playDeskBellSound(){
  const AudioContextClass=window.AudioContext||window.webkitAudioContext;
  if(!AudioContextClass)return;
  try{
    const audio=bellAudioContext||(bellAudioContext=new AudioContextClass());
    if(audio.state==='suspended')void audio.resume();
    const start=audio.currentTime+0.025;
    const partials=[[1046.5,0.64,1.5],[1318.5,0.25,1.25],[1864.7,0.16,1.02],[2637,0.09,0.8]];
    const master=audio.createGain();
    master.gain.setValueAtTime(0.0001,start);
    master.gain.exponentialRampToValueAtTime(0.16,start+0.015);
    master.gain.exponentialRampToValueAtTime(0.0001,start+1.6);
    master.connect(audio.destination);
    partials.forEach(([pitch,volume,seconds])=>{
      const osc=audio.createOscillator(),gain=audio.createGain();
      osc.type='sine';
      osc.frequency.setValueAtTime(pitch,start);
      osc.frequency.exponentialRampToValueAtTime(pitch*0.998,start+seconds);
      gain.gain.setValueAtTime(Math.max(volume,0.0001),start);
      gain.gain.exponentialRampToValueAtTime(0.0001,start+seconds);
      osc.connect(gain);gain.connect(master);
      osc.start(start);osc.stop(start+seconds+0.02);
    });
    window.setTimeout(()=>master.disconnect(),1900);
  }catch(error){console.warn('Desk bell audio unavailable',error);}
}
$('desk-bell').addEventListener('click',()=>{playDeskBellSound();playMicroAnimation($('desk-bell'),'ringing');$('bell-message').textContent='Hello! Drop me a line — let’s talk ideas.';});
$('copyright-year').textContent=String(new Date().getFullYear());
document.addEventListener('play',event=>{if(event.target.tagName==='VIDEO')document.querySelectorAll('video').forEach(video=>{if(video!==event.target)video.pause();});},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)document.querySelectorAll('video').forEach(video=>video.pause());});
let screenVisible=false;new IntersectionObserver(entries=>{screenVisible=entries[0].isIntersecting;}).observe($('screen-open'));
setInterval(()=>{if(!motion||document.hidden||!screenVisible||state.manual||dialog.open||viewer.isOpen()||!state.entries.length)return;const featured=cinemaEntries(state.entries,state.cinema).filter(p=>projectMedia(p).length);if(featured.length<2)return;const next=featured[(featured.findIndex(p=>p.id===state.selected)+1)%featured.length];selectProject(next.id,{manual:false});},8500);

try{
  const [response,ownerResponse]=await Promise.all([fetch('projects.v28.json',{cache:'no-store'}),fetch('content.json?read='+Date.now(),{cache:'no-store'})]);if(!response.ok)throw new Error('Catalogue unavailable');const data=await response.json();
  state.redirects=data.projectRedirects||{};state.entries=await loadOwnerContent(data.previewOnly?data.entries:data.entries.filter(project=>project.publicationStatus==='published'),ownerResponse); window.originalProjects=state.entries.filter(p=>p.cinema==="c3");window.dispatchEvent(new Event("originals-loaded"));state.entries=state.entries.filter(p=>p.cinema!=="c3"); state.entries=addFilmSeats(state.entries); if(!state.entries.length)throw new Error('No entries');state.selected=state.entries[0].id;buildSeats();selectProject(state.selected,{manual:false});issueTicket(false,false);renderIndex();showSelection();syncRoute();
}catch(error){$('catalogue-error').hidden=false;$('issue-ticket').disabled=true;$('cinema-next').disabled=true;$('cinema-prev').disabled=true;}

})().catch(error=>{console.error("Portfolio initialization failed",error);document.documentElement.dataset.bootError=error.name;const s=document.getElementById("opening-playback-state");if(s)s.textContent="RELOAD";});
})();
