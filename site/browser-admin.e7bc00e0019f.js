// Generated owner editor; no external runtime dependencies.
(()=>{
"use strict";
try{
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
const defaults=[
  {
    "target": "o4",
    "files": [
      "1iwh5vGzNA-eypB3E9lZInk7v_rVeWhdL.jpg",
      "1YOQ2Dyh2ewM2z3rix_DLeAmYw-6PV5Yd.png"
    ]
  },
  {
    "target": "1izI9spxl5fjwdvyw8g6iowBpPPAE5p0j",
    "files": [
      "1_RJM0bfekgoUEuCgRB86IbWOW_z-PF2e.jpg",
      "4db186_fdf88a1b14d14aa18e5560a4b507a3c9~mv2-2048.jpg"
    ]
  },
  {
    "target": "1suawVT8NiDvCSslbqgJEKl84YRrUIBXc",
    "files": [
      "178ugsz-H53BAGteo0JCJ4XcxdT-McZuW-4a236dfa09-srgb-v27.jpg",
      "1lQFOGt-f2BBx4AIdTzK4kXW5RmRvSTtq-ac0b408f38-srgb-v27.jpg"
    ]
  }
];
function defaultComparisons(entries,mediaFor){
 return defaults.flatMap(({target,files})=>{
  const p=entries.find(item=>item.id===target);if(!p)return [];
  const media=mediaFor(p);const [before,after]=files.map(file=>media.find(item=>item.src?.endsWith("/"+file))?.src);
  return before&&after?[{target,before,after}]:[];
 });
}

return {defaultComparisons};
})();
const m4=(()=>{
const defaultPosters=[
  {
    "title": "BAM Festival",
    "image": "assets/lobby/poster-1.jpg",
    "target": "1izI9spxl5fjwdvyw8g6iowBpPPAE5p0j",
    "status": "encore",
    "wordmark": false
  },
  {
    "title": "Double Wear",
    "image": "assets/lobby/poster-2.jpg",
    "target": "1suawVT8NiDvCSslbqgJEKl84YRrUIBXc",
    "status": "encore",
    "wordmark": false
  },
  {
    "title": "Routinu",
    "image": "assets/lobby/poster-3.jpg",
    "target": "originals",
    "status": "showing",
    "wordmark": true
  },
  {
    "title": "MOSTown 生蠔BB Merry Pearl Dreamland 玻纖造型海報",
    "image": "assets/lobby/poster-4.jpg",
    "target": "wix-35f86cde-dd04-4071-9dea-a3d755da871e",
    "status": "upcoming",
    "wordmark": false
  },
  {
    "title": "EQS SUV",
    "image": "assets/lobby/poster-5.jpg",
    "target": "15PAo02r-yt3T4yBWmMfjtvOQAB4Xi-hq",
    "status": "encore",
    "wordmark": false
  },
  {
    "title": "C-Class",
    "image": "assets/lobby/poster-6.jpg",
    "target": "19XhwSYzZ8gheZZVxhBB17S0_IruFdHeW",
    "status": "encore",
    "wordmark": false
  },
  {
    "title": "Maybach",
    "image": "assets/lobby/poster-7.jpg",
    "target": "1XVL41h99QcZDcYzZfl28SbsFy4QJNh4_",
    "status": "encore",
    "wordmark": false
  }
];

return {defaultPosters};
})();
const m5=(()=>{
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
const m9=(()=>{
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
const m8=(()=>{
const {filmChannels}=m1;

const {projectMedia}=m9;

const {isDriveVideo}=m5;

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
const m7=(()=>{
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
const {libraryInventory}=m8;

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
const m6=(()=>{
const {uploadedMediaUrl}=m7;

const MAX_VIDEO_BYTES=50*1024*1024;
function videoFileKind(bytes){
 const ascii=String.fromCharCode(...bytes.slice(4,12));
 if(ascii.startsWith('ftyp')&&!/avif|avis|heic|heif/.test(ascii))return {ext:'mp4',mime:'video/mp4'};
 throw Error('請選擇 MP4 影片；MOV 或其他格式請先匯出成 MP4（H.264）。');
}
async function decodeVideo(blob,{document:doc=globalThis.document,URL:urls=globalThis.URL}={}){
 const url=urls.createObjectURL(blob),video=doc.createElement('video');video.muted=true;video.playsInline=true;video.preload='auto';
 try{
  await new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>finish(Error('影片讀取逾時，請匯出成 MP4（H.264）再試。')),20000);
   function finish(error){clearTimeout(timer);video.onloadeddata=video.onerror=null;error?reject(error):resolve();}
   video.onloadeddata=()=>finish();video.onerror=()=>finish(Error('瀏覽器未能播放呢條影片，請匯出成 MP4（H.264）。'));video.src=url;video.load();
  });
  const width=video.videoWidth,height=video.videoHeight;if(!width||!height||!Number.isFinite(video.duration)||video.duration<=0)throw Error('影片未有有效畫面或長度');
  const scale=Math.min(1,480/Math.max(width,height)),canvas=doc.createElement('canvas');canvas.width=Math.max(2,Math.round(width*scale));canvas.height=Math.max(2,Math.round(height*scale));canvas.getContext('2d').drawImage(video,0,0,canvas.width,canvas.height);
  const thumbnail=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.85));if(!thumbnail)throw Error('未能建立影片封面');return {width,height,thumbnail};
 }finally{video.pause();video.removeAttribute('src');video.load();urls.revokeObjectURL(url);}
}
async function prepareVideoUpload(file,projectId,{id=()=>crypto.randomUUID(),decode=decodeVideo}={}){
 if(!/^[A-Za-z0-9_-]{1,90}$/.test(projectId))throw Error('請先選擇或建立 Project');
 if(!file?.size||file.size>MAX_VIDEO_BYTES)throw Error('每條影片最多 50 MB；較大影片請先壓縮，或使用 Vimeo 網址。');
 const kind=videoFileKind(new Uint8Array(await file.slice(0,64).arrayBuffer())),info=await decode(file),key=id();
 if(!/^[A-Za-z0-9_-]{5,100}$/.test(key))throw Error('上載檔案編號不正確');
 const path='media-uploads/'+projectId+'/'+key+'.mp4',thumbnailPath='media-uploads/'+projectId+'/'+key+'-preview.jpg',src=uploadedMediaUrl(path);
 const name=String(file.name||'新影片').replace(/[\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u200D\u20E3]/gu,'').slice(0,500).trim()||'新影片';
 return {src,path,thumbnailPath,mime:kind.mime,blob:file,thumbnailBlob:info.thumbnail,bytes:file.size,name,width:info.width,height:info.height,createdAt:new Date().toISOString(),media:{type:'video',mediaKind:'video',src,poster:uploadedMediaUrl(thumbnailPath),label:name}};
}

return {MAX_VIDEO_BYTES,videoFileKind,decodeVideo,prepareVideoUpload};
})();
const m12=(()=>{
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
const m11=(()=>{
const {clone,canonical,safeMediaUrl}=m8;

const {NATIVE_VIDEO_FILES}=m12;

// Only small source identities remain, to prevent an older draft or source pack
// from restoring deleted bytes. No reusable library entry is retained.
function permanentlyRemoveMedia(content,sources){
 const result=clone(content),purged=new Set([...(result.library?.purged||[]),...sources]);
 for(const [path,name]of NATIVE_VIDEO_FILES){const url='https://github.com/ankertam-cyber/anker-portfolio/releases/download/portfolio-media-v1/'+name;if(purged.has(path)||purged.has(url)){purged.add(path);purged.add(url);}}
 if([...purged].some(src=>!safeMediaUrl(src)))throw Error('永久刪除清單含有不正確網址');
 const clean=items=>(items||[]).filter(item=>!purged.has(item.src)).map(item=>{for(const key of ['poster','thumbnail'])if(purged.has(item[key]))delete item[key];return item;});
 result.library??={items:[],removed:[]};result.library.items=clean(result.library.items);result.library.removed=result.library.removed.filter(src=>!purged.has(src));result.library.purged=[...purged];
 for(const project of [...Object.values(result.overrides),...result.additions])if(project.media)project.media=clean(project.media);
 return result;
}
function assertNoDeletedMediaRestore(before,after){
 const retained=new Set(after.library?.purged||[]);
 if((before.library?.purged||[]).some(src=>!retained.has(src)))throw Error('永久刪除嘅素材唔可以由舊草稿還原；請重新載入正式內容，再重新上載需要嘅檔案');
}
function rebasePermanentDeletion(baseline,published,local){
 try{
  const before=typeof baseline==='string'?JSON.parse(baseline):baseline,added=(published.library?.purged||[]).filter(src=>!before.library?.purged?.includes(src));if(!added.length)return null;
  const core=doc=>Object.fromEntries(Object.entries(doc).filter(([key])=>!['revision','updatedAt'].includes(key)));
  if(canonical(core(permanentlyRemoveMedia(before,added)))!==canonical(core(published)))return null;
  return {...permanentlyRemoveMedia(local,added),revision:published.revision,updatedAt:published.updatedAt};
 }catch{return null;}
}

return {permanentlyRemoveMedia,assertNoDeletedMediaRestore,rebasePermanentDeletion};
})();
const m10=(()=>{
const {clone,canonical,validateContent,editableEntries}=m8;

const {assertNoDeletedMediaRestore,permanentlyRemoveMedia}=m11;

// Merge independent edits; arrays and edits to the same field require review.
function mergeIndependentDraft(baseline,remote,local,entries){
 try{
  const before=typeof baseline==='string'?JSON.parse(baseline):baseline;
  validateContent(before,entries);validateContent(remote,entries);validateContent(local,entries);
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
  function merge(base,next,mine){
   if(same(mine,base))return next;
   if(same(next,base)||same(next,mine))return mine;
   if(object(next)&&object(mine)&&(base===undefined||object(base))){
    const result={};for(const key of new Set([...Object.keys(base||{}),...Object.keys(next),...Object.keys(mine)])){
     const value=merge(base?.[key],next[key],mine[key]);if(value!==undefined)result[key]=value;
    }return result;
   }
   throw Error('Conflicting edit');
  }
  const core=doc=>Object.fromEntries(Object.entries(doc).filter(([key])=>!['revision','updatedAt'].includes(key)));
  let result=merge(core(before),core(remote),core(local));
  result=permanentlyRemoveMedia(result,remote.library?.purged||[]);
  for(const key of ['revision','updatedAt'])if(remote[key]!==undefined)result[key]=remote[key];
  validateContent(result,entries);assertNoDeletedMediaRestore(remote,result);return clone(result);
 }catch{return null;}
}

function changedProjectIds(entries,before,after){
 // Most keystrokes affect one override. A library removal can affect any project.
 const sharedMediaChanged=['removed','purged'].some(key=>
  canonical(before.library?.[key]??[])!==canonical(after.library?.[key]??[])
 );
 const reordered=canonical(before.order)!==canonical(after.order);
 const affected=sharedMediaChanged||reordered?entries:entries.filter(({id})=>
  canonical(before.overrides[id])!==canonical(after.overrides[id])
 );
 // editableEntries also includes all owner-created projects.
 const previous=editableEntries(affected,before),current=editableEntries(affected,after);
 const old=new Map(previous.map(p=>[p.id,p]));
 const moved=new Set();
 if(reordered){
  // Compare only surviving projects so insertion or deletion alone isn't a move.
  const ids=new Set(current.map(p=>p.id));
  const survivors=previous.filter(p=>ids.has(p.id));
  current.filter(p=>old.has(p.id)).forEach((p,index)=>{
   if(survivors[index].id!==p.id)moved.add(p.id);
  });
 }
 return current.filter(p=>moved.has(p.id)||canonical(p)!==canonical(old.get(p.id))).map(p=>p.id);
}

function pendingDeletionSources(before,after){
 const old=new Set(before.library?.purged||[]);return (after.library?.purged||[]).filter(src=>!old.has(src));
}

// Check the live receipt before an old workflow run: a later repair deployment
// can publish the same content revision even when the original run failed.
function publicationIsLive(pending,live,receipt){
 if(live?.revision!==pending.revision)return false;
 if(!pending.sources?.length)return true;
 return Boolean(receipt?.completed&&receipt.revision===live.revision&&pending.sources.every(src=>receipt.purged?.includes(src)));
}

// Keep saved overrides and any global media deletions while resetting one project.
function resetProjectEdits(draft,published,id){
 const saved=published.overrides[id];
 if(!saved){
  delete draft.overrides[id];
  return;
 }
 const purged=draft.library?.purged||[];
 const source=purged.length?permanentlyRemoveMedia(published,purged):published;
 draft.overrides[id]=clone(source.overrides[id]);
}

function linkedPosters(doc,id){
 return (doc.posters||[]).filter(poster=>poster.target===id);
}

return {mergeIndependentDraft,changedProjectIds,pendingDeletionSources,publicationIsLive,resetProjectEdits,linkedPosters};
})();
const m14=(()=>{
const {clone,canonical,validateContent,orderedMedia}=m8;

// A remotely confirmed library cleanup may arrive while this device has text
// or ordering edits. Merge only additive removals, never unrelated remote edits.
function rebaseLibraryCleanup(baseline,published,local,entries){
 try{
  const before=typeof baseline==='string'?JSON.parse(baseline):baseline;
  validateContent(before,entries);validateContent(published,entries);validateContent(local,entries);
  const core=doc=>Object.fromEntries(Object.entries(doc).filter(([key])=>!['library','revision','updatedAt'].includes(key)));
  if(canonical(core(before))!==canonical(core(published)))return null;
  const old=before.library||{items:[],removed:[]},remote=published.library||{items:[],removed:[]},draft=local.library||{items:[],removed:[]};
  const prior=new Set(old.removed),now=new Set(remote.removed);if([...prior].some(src=>!now.has(src)))return null;
  const added=remote.removed.filter(src=>!prior.has(src));if(!added.length)return null;
  const changes=new Set(added),previousItems=new Map(old.items.map(item=>[item.src,item])),remoteItems=new Map(remote.items.map(item=>[item.src,item]));
  for(const [src,item]of previousItems)if(canonical(remoteItems.get(src))!==canonical(item))return null;
  for(const item of remote.items)if(!previousItems.has(item.src)&&!changes.has(item.src))return null;
  const result=clone(local),items=new Map([...remote.items,...draft.items].map(item=>[item.src,item]));
  result.library={items:orderedMedia([...items.values()]),removed:[...new Set([...draft.removed,...added])]};
  for(const key of ['revision','updatedAt']){if(published[key]===undefined)delete result[key];else result[key]=published[key];}
  validateContent(result,entries);return result;
 }catch{return null;}
}

return {rebaseLibraryCleanup};
})();
const m13=(()=>{
const {mergeIndependentDraft}=m10;

const {clone,canonical,validateContent}=m8;

const {rebaseLibraryCleanup}=m14;

const {rebasePermanentDeletion}=m11;

// Autosave can run between keystrokes. Only relax unfinished text fields in
// the editor. Preview and publication always validate the original document.
function validateEditorDraft(doc,entries){
 try{
  validateContent(doc,entries);
  return true;
 }catch(error){
  const check=clone(doc);
  for(const patch of Object.values(check.overrides)){
   if(typeof patch.title==='string'&&!patch.title.trim())patch.title='未命名';
  }
  for(const key of ['name','aboutTitle','contactTitle']){
   if(typeof check.profile[key]==='string'&&!check.profile[key].trim())check.profile[key]='未填寫';
  }
  for(const key of ['email','linkedin']){
   if(typeof check.profile[key]==='string'&&check.profile[key].length<=20000)check.profile[key]='';
  }
  for(const row of check.comparisons??[])for(const key of ["before","after"])if(row[key]==="")row[key]="assets/placeholder.jpg";
  for(const poster of check.posters??[]){
   if(typeof poster.title==='string'&&!poster.title.trim())poster.title='未命名';
   if(typeof poster.image==='string'&&poster.image.length<=20000)poster.image='assets/placeholder.jpg';
  }
  validateContent(check,entries);
  if(new TextEncoder().encode(JSON.stringify(doc)).length>900000)throw error;
  return false;
 }
}

function restoreOwnerDraft(saved,published,entries){
 if(!saved?.draft)return {draft:clone(published),state:'current'};
 if(!validateEditorDraft(saved.draft,entries)){
  const state=saved.baseline===canonical(published)?'incomplete':'conflict';
  return {draft:clone(saved.draft),state};
 }
 const live=canonical(published),local=canonical(saved.draft);
 if(saved.baseline===live)return {draft:clone(saved.draft),state:local===live?'current':'restored'};
 // There is nothing unpublished to lose when the old draft was unmodified,
 // or when it is the exact content that has just reached the public site.
 if(local===saved.baseline||local===live)return {draft:clone(published),state:'refreshed'};
 const deletion=rebasePermanentDeletion(saved.baseline,published,saved.draft);if(deletion)return {draft:deletion,state:'purged'};
 const merged=rebaseLibraryCleanup(saved.baseline,published,saved.draft,entries);
 if(merged)return {draft:merged,state:'merged'};
 const independent=mergeIndependentDraft(saved.baseline,published,saved.draft,entries);if(independent)return {draft:independent,state:'merged'};
 return {draft:clone(saved.draft),state:'conflict'};
}

function ownerDraftStatus({ready,busy,stale,changed,storageOK=true,loadError=false}){
 if(!ready)return loadError?'網站內容未能載入':'正在讀取網站內容…';
 if(!storageOK)return '瀏覽器無法儲存草稿，請下載備份';
 if(stale)return '內容已讀取 · 草稿版本需核對';
 if(busy)return '正在提交 GitHub…';
 return changed?'草稿已自動儲存 · 尚未發佈':'內容與已提交版本一致';
}

return {validateEditorDraft,restoreOwnerDraft,ownerDraftStatus};
})();
const m15=(()=>{
const {validateContent}=m8;

// Bound the entire transfer, including a response body that never finishes.
async function readSiteJson(url,{request=globalThis.fetch,timeoutMs=15000,attempts=2,cache='no-store',onRetry=()=>{}}={}){
 for(let attempt=1;attempt<=attempts;attempt++){
  const controller=new AbortController();let timer,retryable=true;
  try{
   const deadline=new Promise((_,reject)=>{timer=setTimeout(()=>{controller.abort();reject(Error('讀取逾時，請檢查網絡後重試'));},timeoutMs);});
   return await Promise.race([deadline,(async()=>{
    const response=await request(url,{cache,signal:controller.signal});
    if(!response.ok){retryable=response.status===408||response.status===429||response.status>=500;throw Error('網站內容未能讀取（'+response.status+'）');}
    try{return await response.json();}catch(error){if(error.name==='SyntaxError'){retryable=false;throw Error('網站內容格式有誤，請稍後重試');}throw error;}
   })()]);
  }catch(error){if(attempt===attempts||!retryable)throw error;onRetry(attempt);}
  finally{clearTimeout(timer);controller.abort();}
 }
}

async function readPublishedContent(site,{onStatus=()=>{},...options}={}){
 onStatus('正在讀取作品清單及正式內容…');
 const names=['projects.v28.json','content.json'];let completed=0,active=true,data;
 const report=copy=>{if(active)onStatus(copy);};
 try{data=await Promise.all(names.map(name=>readSiteJson(new URL(name==='content.json'?name+'?read='+Date.now():name,site),{...options,cache:name==='content.json'?'no-store':'no-cache',onRetry:()=>report('網絡較慢，正在重試讀取'+(name==='content.json'?'正式內容':'作品清單')+'…')}).then(data=>{completed++;report('已讀取 '+completed+' / 2 份網站資料…');return data;})));}finally{active=false;}
 const [catalogue,content]=data;
 if(!Array.isArray(catalogue?.entries))throw Error('作品清單格式有誤，請稍後重試');
 const entries=catalogue.entries.filter(p=>p.publicationStatus==='published');validateContent(content,entries);
 return {entries,content};
}

return {readSiteJson,readPublishedContent};
})();
const m17=(()=>{
const HEX=/^[a-f0-9]{64}$/i;
const isComparablePhoto=item=>item?.type==='image'&&!['graphic','graphics','rendering','render','design'].includes(String(item.mediaKind||'').toLowerCase())&&!item.animated&&!/\.(?:gif|svg)(?:[?#]|$)/i.test(item.src);
function hashDistance(a,b){if(!/^[a-f0-9]{16}$/i.test(a||'')||!/^[a-f0-9]{16}$/i.test(b||''))return 64;let bits=BigInt('0x'+a)^BigInt('0x'+b),count=0;while(bits){bits&=bits-1n;count++;}return count;}
function similarPhotos(a,b){
 if(!a||!b||!Number.isFinite(a.detail)||!Number.isFinite(b.detail)||a.detail<12||b.detail<12||!a.width||!a.height||!b.width||!b.height)return false;
 const ratio=(a.width/a.height)/(b.width/b.height);if(Math.abs(Math.log(ratio))>.025)return false;
 if(hashDistance(a.p,b.p)>6||hashDistance(a.d,b.d)>10)return false;
 if(a.color?.length!==27||b.color?.length!==27)return false;
 return a.color.reduce((sum,value,i)=>sum+Math.abs(value-b.color[i]),0)/27<=14;
}
const quality=item=>(item.fingerprint?.width||item.width||0)*(item.fingerprint?.height||item.height||0);
function findPhotoDuplicates(input){
 const seen=new Set(),items=input.filter(item=>isComparablePhoto(item)&&item.fingerprint&&!seen.has(item.src)&&seen.add(item.src)).map((item,index)=>({...item,sourceIndex:index}));
 const parents=items.map((_,i)=>i),keys=new Map();const root=i=>parents[i]===i?i:(parents[i]=root(parents[i]));
 items.forEach((item,i)=>{for(const key of ['sha256','pixels']){const value=item.fingerprint[key];if(!HEX.test(value||''))continue;const identity=key+':'+value;if(keys.has(identity))parents[root(i)]=root(keys.get(identity));else keys.set(identity,i);}});
 const clusters=new Map();items.forEach((item,i)=>{const id=root(i);if(!clusters.has(id))clusters.set(id,[]);clusters.get(id).push(item);});
 const rank=(a,b)=>quality(b)-quality(a)||(b.fingerprint.bytes||0)-(a.fingerprint.bytes||0)||a.sourceIndex-b.sourceIndex;
 const nodes=[...clusters.values()].map(group=>{group.sort(rank);return{items:group,keep:group[0].src,fingerprint:group[0].fingerprint};}).sort((a,b)=>rank(a.items[0],b.items[0]));
 const exact=nodes.filter(node=>node.items.length>1).map(node=>({id:'exact:'+node.keep,kind:'exact',keep:node.keep,items:node.items}));
 const available=new Set(nodes),similar=[];
 for(const anchor of nodes){if(!available.delete(anchor))continue;const members=[anchor];
  for(const candidate of nodes){if(!available.has(candidate))continue;if(members.every(member=>similarPhotos(member.fingerprint,candidate.fingerprint))){members.push(candidate);available.delete(candidate);}}
  if(members.length>1)similar.push({id:'similar:'+anchor.keep,kind:'similar',keep:anchor.keep,items:members.flatMap(node=>node.items)});
 }
 return{exact,similar,compared:items.length};
}
function duplicateRemovalItems(groups,keepers,selected){
 const protectedSources=new Set(groups.map(group=>keepers.get(group.id)||group.keep)),bySource=new Map(groups.flatMap(group=>group.items.map(item=>[item.src,item])));
 for(const src of selected){if(!bySource.has(src))throw Error('選取嘅相片已唔喺呢份比對結果');if(protectedSources.has(src))throw Error('每組最少需要保留一張相片');}
 return [...selected].map(src=>bySource.get(src));
}
function recommendedDuplicateSources(groups,keepers=new Map()){
 return new Set(groups.filter(group=>group.kind==='exact').flatMap(group=>group.items.filter(item=>item.src!==(keepers.get(group.id)||group.keep)).map(item=>item.src)));
}

return {isComparablePhoto,hashDistance,similarPhotos,findPhotoDuplicates,duplicateRemovalItems,recommendedDuplicateSources};
})();
const m19=(()=>{
const {uploadedMediaUrl,referencedMediaSources}=m7;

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
const m18=(()=>{
function hexBits(bits){let value=0n;for(const bit of bits)value=(value<<1n)|(bit?1n:0n);return value.toString(16).padStart(16,'0');}
function fingerprintPixels(pixels){
 const cosine=Array.from({length:8},(_,u)=>Array.from({length:32},(_,x)=>Math.cos(Math.PI*(x+.5)*u/32))),values=[];
 for(let v=0;v<8;v++)for(let u=0;u<8;u++){let sum=0;for(let y=0;y<32;y++)for(let x=0;x<32;x++)sum+=pixels[y*32+x]*cosine[u][x]*cosine[v][y];values.push(sum);}
 const sorted=values.slice(1).sort((a,b)=>a-b),median=sorted[31],average=pixels.reduce((n,x)=>n+x,0)/pixels.length;
 return{p:hexBits(values.map(x=>x>median)),detail:Math.sqrt(pixels.reduce((n,x)=>n+(x-average)**2,0)/pixels.length)};
}
function loadImage(url,{document:doc,signal}){return new Promise((resolve,reject)=>{const image=doc.createElement('img');image.crossOrigin='anonymous';const timer=setTimeout(()=>finish(Error('相片載入逾時')),12000);const abort=()=>finish(new DOMException('Cancelled','AbortError'));function finish(error){clearTimeout(timer);signal?.removeEventListener('abort',abort);image.onload=image.onerror=null;if(error){image.src='';reject(error);}else resolve(image);}image.onload=()=>finish();image.onerror=()=>finish(Error('相片來源唔容許畫面比對'));signal?.addEventListener('abort',abort,{once:true});if(signal?.aborted)abort();else image.src=url;});}
function sample(image,width,height,doc){const canvas=doc.createElement('canvas');canvas.width=width;canvas.height=height;const context=canvas.getContext('2d',{willReadFrequently:true});context.fillStyle='#fff';context.fillRect(0,0,width,height);context.drawImage(image,0,0,width,height);return context.getImageData(0,0,width,height).data;}
const gray=rgba=>Array.from({length:rgba.length/4},(_,i)=>Math.round(.299*rgba[i*4]+.587*rgba[i*4+1]+.114*rgba[i*4+2]));
function createPhotoFingerprintReader({site,document:doc=globalThis.document,request=globalThis.fetch}={}){
 let indexPromise;
 async function index(){if(!indexPromise)indexPromise=request(new URL('image-fingerprints.json?v=duplicates1',site),{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('無法讀取相片比對資料');return r.json();}).then(data=>{if(data.version!==1||data.algorithm!=='photo-content-v1'||!data.records)throw Error('相片比對資料版本不正確');return data.records;}).catch(error=>{indexPromise=null;throw error;});return indexPromise;}
 const read=async(item,{signal}={})=>{
  const records=await index();if(signal?.aborted)throw new DOMException('Cancelled','AbortError');const url=new URL(item.src,site),root=new URL(site),relative=url.origin===root.origin&&url.pathname.startsWith(root.pathname)?url.pathname.slice(root.pathname.length):'';
  if(records[relative]&&!url.search&&!url.hash)return records[relative];if(records[url.href])return records[url.href];
  const image=await loadImage(uploadedImageSource(url.href),{document:doc,signal}),small=gray(sample(image,32,32,doc)),gradient=gray(sample(image,9,8,doc)),colors=sample(image,3,3,doc);
  const result={...fingerprintPixels(small),d:hexBits(Array.from({length:64},(_,i)=>gradient[Math.floor(i/8)*9+i%8]>gradient[Math.floor(i/8)*9+i%8+1])),width:image.naturalWidth,height:image.naturalHeight,color:Array.from(colors).filter((_,i)=>i%4!==3)};
  if(url.origin===root.origin){const response=await request(url,{signal});if(response.ok&&Number(response.headers.get('content-length')||0)<=10000000){const bytes=await response.arrayBuffer();if(bytes.byteLength<=10000000){result.bytes=bytes.byteLength;result.sha256=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');}}}
  return result;
 };read.prepare=index;return read;
}
const {uploadedImageSource}=m19;

return {fingerprintPixels,createPhotoFingerprintReader};
})();
const m16=(()=>{
const {findPhotoDuplicates,duplicateRemovalItems,isComparablePhoto,recommendedDuplicateSources}=m17;

const {createPhotoFingerprintReader}=m18;

const {uploadedImageSource}=m19;

const make=(tag,cls='',text)=>{const element=document.createElement(tag);element.className=cls;if(text!==undefined)element.textContent=text;return element;};
const action=(text,handler,cls='')=>{const element=make('button',cls,text);element.type='button';element.addEventListener('click',handler);return element;};
const filename=src=>{try{return decodeURIComponent(new URL(src,'https://example.test/').pathname.split('/').at(-1));}catch{return src;}};
function mountPhotoDuplicateManager(dialog,{site,getProject,getItems,onRemove}={}){
 const find=id=>dialog.querySelector('#'+id),scope=find('duplicate-scope'),status=find('duplicate-status'),results=find('duplicate-results'),count=find('duplicate-count'),remove=find('duplicate-remove'),scan=find('duplicate-scan');
 const exactTab=find('duplicates-exact'),similarTab=find('duplicates-similar'),suggest=find('duplicate-suggest'),clear=find('duplicate-clear');
 const read=createPhotoFingerprintReader({site}),viewer=document.getElementById('duplicate-photo-dialog'),photo=document.getElementById('duplicate-photo-image');
 let session=null,projectId='',mode='exact',data={exact:[],similar:[]},keepers=new Map(),selected=new Set(),focus=null,viewing=[],viewIndex=0;
 const groups=()=>data[mode];
 function refresh(){
  const total=selected.size;count.textContent=total?'已選 '+total+' 張待移除':'未選取相片';remove.disabled=!total||Boolean(session?.loading);remove.textContent=total?'檢查並移除 '+total+' 張':'檢查並移除';clear.disabled=!total;suggest.disabled=mode!=='exact'||!groups().length||Boolean(session?.loading);
  for(const card of results.querySelectorAll('.duplicate-card')){const kept=keepers.get(card.dataset.group)===card.dataset.src;card.classList.toggle('is-kept',kept);card.classList.toggle('is-selected',selected.has(card.dataset.src));card.querySelector('input[type=radio]').checked=kept;const check=card.querySelector('input[type=checkbox]');check.disabled=kept;check.checked=selected.has(card.dataset.src);card.querySelector('.duplicate-decision').textContent=kept?'保留':'可選擇移除';}
 }
 function recommend(){selected=recommendedDuplicateSources(groups(),keepers);refresh();}
 function paintPhoto(){const item=viewing[viewIndex];if(!item)return;photo.src=uploadedImageSource(new URL(item.src,site).href);photo.alt=item.label||filename(item.src);document.getElementById('duplicate-photo-caption').textContent=(viewIndex+1)+' / '+viewing.length+' · '+(keepers.get(item.groupId)===item.src?'保留':'待核對')+' · '+filename(item.src);document.getElementById('duplicate-photo-previous').disabled=viewIndex===0;document.getElementById('duplicate-photo-next').disabled=viewIndex===viewing.length-1;}
 function enlarge(group,item){viewing=group.items.map(value=>({...value,groupId:group.id}));viewIndex=viewing.findIndex(value=>value.src===item.src);paintPhoto();viewer.showModal();}
 function render(){
  exactTab.setAttribute('aria-pressed',String(mode==='exact'));similarTab.setAttribute('aria-pressed',String(mode==='similar'));exactTab.textContent='完全相同 · '+data.exact.length+' 組';similarTab.textContent='疑似重複 · '+data.similar.length+' 組';results.replaceChildren();
  if(!groups().length){results.append(make('p','help-box',mode==='exact'?'未發現可確定完全相同嘅相片。可以再睇「疑似重複」。':'未發現符合比對條件嘅相似相片。呢個比對唔涵蓋大幅裁切、翻轉或大角度變化。'));refresh();return;}
  groups().forEach((group,index)=>{
   const section=make('section','duplicate-group'),head=make('div','duplicate-group-heading');head.append(make('h3','',String(index+1).padStart(2,'0')+' · '+(mode==='exact'?'內容完全相同':'畫面相似')+' · '+group.items.length+' 張'),make('p','small',mode==='exact'?'已建議保留解像度較高嘅一張；你可以改選。':'角度相近亦可能有用，請放大核對後自行勾選。'));section.append(head);
   const grid=make('div','duplicate-grid');section.append(grid);
   for(const item of group.items){
    const card=make('article','duplicate-card');card.dataset.group=group.id;card.dataset.src=item.src;const preview=action('',()=>enlarge(group,item),'duplicate-image-button');preview.setAttribute('aria-label','放大相片 '+filename(item.src));const image=make('img');image.src=uploadedImageSource(new URL(item.thumbnail||item.src,site).href);image.alt=item.label||filename(item.src);image.loading='lazy';preview.append(image,make('span','','放大比對'));card.append(preview);
    const info=item.fingerprint;card.append(make('p','duplicate-decision'),make('p','duplicate-filename',filename(item.src)),make('p','small',info.width+' × '+info.height+(info.bytes?' · '+(info.bytes/1024).toFixed(0)+' KB':'')),make('p','small',(item.projectNames||[]).slice(0,3).join('、')));
    const controls=make('div','duplicate-card-controls'),keepLabel=make('label'),keep=make('input');keep.type='radio';keep.name='duplicate-keep-'+index;keep.value=item.src;keepLabel.append(keep,document.createTextNode('保留呢張'));keep.addEventListener('change',()=>{keepers.set(group.id,item.src);selected.delete(item.src);if(mode==='exact'){for(const member of group.items)if(member.src!==item.src)selected.add(member.src);}refresh();});
    const removeLabel=make('label'),check=make('input');check.type='checkbox';check.setAttribute('aria-label','移除相片 '+filename(item.src));removeLabel.append(check,document.createTextNode('移除呢張'));check.addEventListener('change',()=>{if(check.checked)selected.add(item.src);else selected.delete(item.src);refresh();});controls.append(keepLabel,removeLabel);card.append(controls);grid.append(card);
   }
   results.append(section);
  });refresh();
 }
 async function run(){
  session?.controller.abort();const current={controller:new AbortController(),loading:true};session=current;data={exact:[],similar:[]};keepers=new Map();selected=new Set();results.replaceChildren();scan.disabled=true;scope.disabled=true;exactTab.disabled=similarTab.disabled=true;refresh();
  try{
   await read.prepare();if(session!==current||current.controller.signal.aborted)return;
   const items=getItems(scope.value,projectId).filter(isComparablePhoto),compared=[];let cursor=0,done=0,skipped=0;
   status.textContent='正在按畫面內容比對 '+items.length+' 張相片…';
   async function worker(){while(cursor<items.length&&session===current&&!current.controller.signal.aborted){const item=items[cursor++];try{const fingerprint=await read(item,{signal:current.controller.signal});compared.push({...item,fingerprint});}catch(error){if(error.name==='AbortError')return;skipped++;}done++;if(done%32===0||done===items.length){if(session!==current)return;status.textContent='已比對 '+done+' / '+items.length+' 張相片…';await new Promise(resolve=>setTimeout(resolve,0));}}}
   await Promise.all([worker(),worker(),worker()]);if(session!==current||current.controller.signal.aborted)return;
   data=findPhotoDuplicates(compared);mode='exact';for(const group of [...data.exact,...data.similar])keepers.set(group.id,group.keep);
   status.textContent='已比對 '+data.compared+' 張相片；'+data.exact.length+' 組完全相同，'+data.similar.length+' 組疑似重複。'+(skipped?'另有 '+skipped+' 張未能比對（可能係來源限制或網絡問題）。':'')+' 今次比對只顯示結果，未有更改草稿。';
   current.loading=false;render();recommend();
  }catch(error){if(session===current&&error.name!=='AbortError'){status.textContent='未能完成比對：'+error.message;current.loading=false;refresh();}}
  finally{if(session===current){scan.disabled=false;scope.disabled=false;exactTab.disabled=similarTab.disabled=false;}}
 }
 function close(){session?.controller.abort();session=null;if(viewer.open)viewer.close();if(dialog.open)dialog.close();if(focus?.isConnected)focus.focus({preventScroll:true});focus=null;}
 function open({projectId:id='',scope:initial='project',trigger=document.activeElement}={}){projectId=id;focus=trigger;const project=getProject(id);scope.replaceChildren();for(const [value,label]of [...(project?[['project','目前作品 · '+project.title]]:[]),['library','整個素材庫（會顯示跨作品使用情況）']]){const option=make('option','',label);option.value=value;scope.append(option);}scope.value=project&&initial==='project'?'project':'library';if(!dialog.open)dialog.showModal();void run();}
 find('duplicate-close').addEventListener('click',close);dialog.addEventListener('cancel',event=>{event.preventDefault();close();});dialog.addEventListener('close',()=>{session?.controller.abort();session=null;});scope.addEventListener('change',()=>void run());scan.addEventListener('click',()=>void run());suggest.addEventListener('click',recommend);clear.addEventListener('click',()=>{selected.clear();refresh();});
 for(const [tab,value]of [[exactTab,'exact'],[similarTab,'similar']])tab.addEventListener('click',()=>{mode=value;selected.clear();render();});
 remove.addEventListener('click',async()=>{try{const items=duplicateRemovalItems(groups(),keepers,selected);if(!items.length)return;remove.disabled=true;const done=await onRemove(items,projectId,scope.value==='library');if(done)close();else{status.textContent='未有移除相片，選取仍然保留。';refresh();}}catch(error){status.textContent=error.message;refresh();}});
 document.getElementById('duplicate-photo-close').addEventListener('click',()=>viewer.close());document.getElementById('duplicate-photo-previous').addEventListener('click',()=>{viewIndex--;paintPhoto();});document.getElementById('duplicate-photo-next').addEventListener('click',()=>{viewIndex++;paintPhoto();});viewer.addEventListener('close',()=>{photo.removeAttribute('src');viewing=[];});
 return{open,close};
}

return {mountPhotoDuplicateManager};
})();
const m21=(()=>{
const {uploadedVideoPlaybackPath}=m7;

const {NATIVE_VIDEO_FILES}=m12;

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
const m22=(()=>{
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
const m20=(()=>{
const {isDriveVideo,mountDriveVideo}=m5;

const {uploadedImageSource}=m19;

const {videoPlaybackSource}=m21;

const {safeMediaUrl}=m8;

const {mountVimeoPlayer,createVimeoPlayer,normalizeVimeoEmbedUrl}=m22;

function mountAdminVideoPreview(dialog,{site,document:doc=dialog.ownerDocument,createVimeo=mountVimeoPlayer,createPlayer=createVimeoPlayer}={}){
 const find=id=>dialog.querySelector('#'+id),video=find('preview-native'),slot=find('preview-vimeo'),status=find('video-preview-status');
 const previous=find('video-preview-previous'),next=find('video-preview-next');
 const drive=mountDriveVideo(slot,{document:doc});
 let playlist=[],index=0,context='',active=null,serial=0,returnFocus=null,vimeoPlayer=null;
 const message=(session,copy,phase)=>{if(active!==session)return;status.textContent=copy;dialog.dataset.playback=phase;};
 const offerPlay=session=>{if(!doc.hidden&&dialog.dataset.playback!=='error')message(session,'撳播放器內嘅播放鍵開始預覽。','ready');};
 const vimeo=createVimeo(slot,{document:doc,createPlayer:iframe=>{vimeoPlayer=createPlayer(iframe);return vimeoPlayer;},onStatus:state=>{
  const session=active;if(!session||session.type!=='vimeo'||state.src!==session.normalized)return;
  if(state.status==='loading')message(session,'正在載入 Vimeo 影片…','loading');
  if(state.status==='ready'&&!doc.hidden&&dialog.dataset.playback!=='playing')message(session,'影片已就緒，可以播放、拖時間軸或全螢幕。','ready');
  if(state.status==='error')message(session,'Vimeo 影片未能載入。'+state.message,'error');
 },onPlay:()=>{if(active?.type==='vimeo'){video.pause();message(active,'播放中','playing');}}});
 function release(){
  serial++;const session=active;active=null;
  if(session?.removeListeners)session.removeListeners();
  video.pause();video.removeAttribute('src');video.removeAttribute('poster');video.load();video.hidden=true;
  drive.close();void vimeo.close();vimeoPlayer=null;slot.hidden=true;
 }
 function close(){release();playlist=[];dialog.dataset.playback='closed';if(dialog.open)dialog.close();if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});returnFocus=null;}
 function validate(film){
  if(!film||!['video','vimeo'].includes(film.type)||!safeMediaUrl(film.src))throw Error('影片預覽需要有效嘅影片網址');
  if(film.type==='vimeo')normalizeVimeoEmbedUrl(film.src);
 }
 function show(target){
  if(target<0||target>=playlist.length)return;const film=playlist[target];validate(film);release();index=target;
  const session={id:++serial,type:film.type,normalized:film.type==='vimeo'?normalizeVimeoEmbedUrl(film.src):''};active=session;
  const path=new URL(film.src,site).pathname;let filename=path.split('/').at(-1)||'';try{filename=decodeURIComponent(filename);}catch{}
  find('video-preview-title').textContent=film.label||film.alt||('影片 '+(index+1));
  find('video-preview-context').textContent=context;
  find('video-preview-filename').textContent=film.type==='vimeo'?'Vimeo · '+path:filename;
  find('video-preview-count').textContent=(index+1)+' / '+playlist.length+' 條影片';previous.disabled=index===0;next.disabled=index===playlist.length-1;
  message(session,'正在載入影片…','loading');
  if(isDriveVideo(film.src)){drive.open(film.src,film.label||'Google Drive 影片');message(session,'Google Drive 預覽 · 如未能播放，請確認分享權限為知道連結嘅任何人可查看。','ready');}
  else if(film.type==='vimeo'){
   slot.hidden=false;
   const opening=vimeo.open({src:film.src,title:film.label||'影片預覽'}),player=vimeoPlayer;
   void Promise.resolve(opening).then(result=>{
    if(active!==session||doc.hidden||result.status!=='ready'||!player?.play)return;
    return Promise.resolve(player.play()).catch(()=>offerPlay(session));
   }).catch(()=>message(session,'影片未能載入，請稍後重試。','error'));
  }else{
   video.hidden=false;video.controls=true;video.playsInline=true;video.preload='metadata';const local=uploadedImageSource(film.src);video.src=new URL(local!==film.src?local:videoPlaybackSource(film.src,site),site).href;
   if(film.poster&&safeMediaUrl(film.poster))video.poster=uploadedImageSource(new URL(film.poster,site).href);
   const events={loadedmetadata:()=>{if(!video.paused)return;const seconds=Number.isFinite(video.duration)?Math.floor(video.duration):0;message(session,'影片已就緒'+(seconds?' · '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'):'')+'，可以播放或拖時間軸。','ready');},play:()=>message(session,'播放中','playing'),pause:()=>message(session,'已暫停，可以拖時間軸辨認影片。','paused'),ended:()=>message(session,'影片已播完，可切換下一條。','ended'),error:()=>message(session,'影片未能載入。請檢查來源網址，或稍後重試。','error')};
   for(const [name,handler]of Object.entries(events))video.addEventListener(name,handler);
   session.removeListeners=()=>{for(const [name,handler]of Object.entries(events))video.removeEventListener(name,handler);};
   try{void Promise.resolve(video.play()).catch(()=>offerPlay(session));}catch{offerPlay(session);}
  }
 }
 function open(items,{src,context:label='',trigger=doc.activeElement}={}){
  const films=items.filter(item=>item.type==='video'||item.type==='vimeo'),target=films.findIndex(item=>item.src===src);
  if(target<0)throw Error('搵唔到要預覽嘅影片');validate(films[target]);playlist=films;context=label;returnFocus=trigger;
  if(!dialog.open)dialog.showModal();show(target);
 }
 find('video-preview-close').addEventListener('click',close);previous.addEventListener('click',()=>show(index-1));next.addEventListener('click',()=>show(index+1));
 dialog.addEventListener('cancel',event=>{event.preventDefault();close();});dialog.addEventListener('close',()=>{if(active)close();});
 dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const bounds=dialog.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)close();});
 doc.addEventListener('visibilitychange',()=>{if(!doc.hidden||!active)return;video.pause();void vimeo.pause();message(active,'已暫停，返回後可以繼續播放。','paused');});
 doc.defaultView?.addEventListener('pagehide',close);
 return {open,close};
}

return {mountAdminVideoPreview};
})();
const m24=(()=>{
const {mediaRank,orderedMedia,normalizeMedia,mediaForEditor}=m8;

// Move each selected set within its category; keep the owner's video/photo/design order.
function moveMediaSelection(items,selected,action,position=1){
 const chosen=new Set(selected),result=[];
 for(const rank of [0,1,2]){
  const group=items.filter(item=>mediaRank(item)===rank).map(item=>({...item}));
  if(action==='up'){for(let i=1;i<group.length;i++)if(chosen.has(group[i].src)&&!chosen.has(group[i-1].src))[group[i-1],group[i]]=[group[i],group[i-1]];}
  else if(action==='down'){for(let i=group.length-2;i>=0;i--)if(chosen.has(group[i].src)&&!chosen.has(group[i+1].src))[group[i],group[i+1]]=[group[i+1],group[i]];}
  else{
   const moving=group.filter(item=>chosen.has(item.src)),rest=group.filter(item=>!chosen.has(item.src));
   const at=action==='first'?0:action==='last'?rest.length:Math.max(0,Math.min(rest.length,Math.trunc(Number(position)||1)-1));
   rest.splice(at,0,...moving);group.splice(0,group.length,...rest);
  }
  result.push(...group);
 }
 return result;
}
function rememberLibrary(doc,items){
 doc.library??={items:[],removed:[]};
 const records=new Map(doc.library.items.map(item=>[item.src,item]));for(const item of items)records.set(item.src,normalizeMedia(item));
 doc.library.items=orderedMedia([...records.values()]);
}
function removeProjectMedia(doc,project,selected){
 const chosen=new Set(selected),items=mediaForEditor(project);rememberLibrary(doc,items.filter(item=>chosen.has(item.src)));
 doc.overrides[project.id]??={};doc.overrides[project.id].media=items.filter(item=>!chosen.has(item.src)).map(item=>{for(const key of ['poster','thumbnail'])if(chosen.has(item[key]))delete item[key];return item;});
}
function removeLibraryMedia(doc,items){rememberLibrary(doc,items);doc.library.removed=[...new Set([...doc.library.removed,...items.map(item=>item.src)])];}
function restoreLibraryMedia(doc,sources){const chosen=new Set(sources);if(doc.library)doc.library.removed=doc.library.removed.filter(src=>!chosen.has(src));}
function selectionDescription(items){const counts=[items.filter(m=>m.type!=='image').length,items.filter(m=>m.type==='image'&&m.mediaKind!=='graphic').length,items.filter(m=>m.type==='image'&&m.mediaKind==='graphic').length];return counts.map((count,i)=>count?count+[' 條影片',' 張相片',' 張設計圖'][i]:'').filter(Boolean).join('、');}
function createLongPress({onSelect,schedule=globalThis.setTimeout,cancel=globalThis.clearTimeout,now=()=>Date.now(),delay=480}={}){
 let timer=null,start=null,suppressUntil=0;
 const clear=()=>{if(timer!==null)cancel(timer);timer=null;start=null;};
 return {start(event){clear();if(event.button!==undefined&&event.button!==0)return;start={x:event.clientX,y:event.clientY};timer=schedule(()=>{timer=null;start=null;suppressUntil=now()+800;onSelect();},delay);},move(event){if(start&&Math.hypot(event.clientX-start.x,event.clientY-start.y)>10)clear();},cancel:clear,suppressClick(){return now()<suppressUntil;}};
}

return {moveMediaSelection,rememberLibrary,removeProjectMedia,removeLibraryMedia,restoreLibraryMedia,selectionDescription,createLongPress};
})();
const m23=(()=>{
const {mediaForEditor,mediaRank,safeMediaUrl,normalizeVimeoInput}=m8;

const {moveMediaSelection,selectionDescription,createLongPress}=m24;

const {uploadedImageSource}=m19;

const make=(tag,cls='',text)=>{const el=document.createElement(tag);el.className=cls;if(text!==undefined)el.textContent=text;return el;};
const action=(text,handler,cls='')=>{const button=make('button',cls,text);button.type='button';button.addEventListener('click',handler);return button;};
function mountMediaManager(container,project,{state,site,getProject,onChange,onRemove,onNotice,onPreview}={}){
 const items=mediaForEditor(project),available=new Set(items.map(item=>item.src));
 if(state.projectId!==project.id){state.projectId=project.id;state.selected=new Set();state.anchor=null;state.mode=false;}
 state.selected=new Set([...state.selected].filter(src=>available.has(src)));state.layout??='grid';
 container.className='media-manager';
 const toolbar=make('div','media-bulk-bar'),summary=make('span','media-selection-count');summary.setAttribute('role','status');
 const top=make('div','media-bulk-top'),selectActions=make('div','media-bulk-actions');top.append(summary,selectActions);toolbar.append(top);
 const rows=new Map(),moves=[],canDrag=matchMedia('(hover: hover) and (pointer: fine)').matches;
 const chosen=()=>items.filter(item=>state.selected.has(item.src));
 function refresh(){
  summary.textContent=state.selected.size?'已選 '+selectionDescription(chosen()):'未選取素材';container.classList.toggle('is-selecting',state.mode);
  for(const [src,{row,check}]of rows){check.checked=state.selected.has(src);row.classList.toggle('is-selected',check.checked);}
  remove.disabled=!state.selected.size;clear.disabled=!state.selected.size;at.disabled=position.disabled=!state.selected.size;
  for(const [button,direction]of moves){const moved=moveMediaSelection(items,state.selected,direction);button.disabled=!state.selected.size||moved.every((item,i)=>item.src===items[i].src);}
 }
 function toggle(src,event={},force){
  const index=items.findIndex(item=>item.src===src);state.mode=true;
  if(event.shiftKey&&state.anchor!==null){const anchor=items.findIndex(item=>item.src===state.anchor);for(let i=Math.min(index,anchor<0?index:anchor);i<=Math.max(index,anchor<0?index:anchor);i++)state.selected.add(items[i].src);}
  else{const select=force??!state.selected.has(src);if(select)state.selected.add(src);else state.selected.delete(src);}
  state.anchor=src;refresh();
 }
 selectActions.append(action('全選相片',()=>{state.mode=true;state.selected=new Set(items.filter(item=>item.type==='image'&&mediaRank(item)===1).map(item=>item.src));refresh();}),action('全選本作品',()=>{state.mode=true;state.selected=new Set(items.map(item=>item.src));refresh();}));
 const clear=action('取消選取',()=>{state.selected.clear();state.mode=false;refresh();});selectActions.append(clear,action(state.layout==='grid'?'顯示詳細資料':'顯示縮圖',()=>{state.layout=state.layout==='grid'?'detail':'grid';onChange(null,{uiOnly:true});}));
 const moveActions=make('div','media-bulk-actions');toolbar.append(moveActions);
 for(const [label,direction]of [['上移一格','up'],['下移一格','down'],['移到最前','first'],['移到最後','last']]){const button=action(label,()=>onChange(moveMediaSelection(mediaForEditor(getProject()),state.selected,direction)));moves.push([button,direction]);moveActions.append(button);}
 const position=make('input','media-position');position.type='number';position.min='1';position.max=String(Math.max(1,items.length));position.value='1';position.setAttribute('aria-label','同類素材目標位置');
 const positionLabel=make('label','media-position-label','同類第 ');positionLabel.append(position,document.createTextNode(' 位'));
 const at=action('移到指定位置',()=>{if(!position.checkValidity()){position.reportValidity();return;}onChange(moveMediaSelection(mediaForEditor(getProject()),state.selected,'position',position.value));});
 const remove=action('刪除已選素材',()=>onRemove(chosen()),'danger-action');moveActions.append(positionLabel,at,remove);
 toolbar.append(make('p','small','長按縮圖進入多選，亦可勾選、Shift 連選。批量移動會保留相片先後次序；影片、相片、設計圖分組排序。'));
 container.append(toolbar);
 if(!items.length){container.append(make('p','help-box','呢個 Project 暫時未有相片。撳「上載相片」直接揀相，亦可以加入影片網址。'));refresh();return;}
 for(const rank of [0,1,2]){
  const members=items.filter(item=>mediaRank(item)===rank);if(!members.length)continue;
  const section=make('section','media-group'),heading=make('h4','media-group-title',`${['影片','相片','設計圖'][rank]} · ${members.length}`),grid=make('div','media-items '+(state.layout==='grid'?'media-grid':'media-detail'));section.append(heading,grid);container.append(section);
  for(const item of members){
   const index=items.findIndex(value=>value.src===item.src),row=make('article','media-row');row.draggable=canDrag;row.tabIndex=0;row.dataset.mediaSrc=item.src;
   const preview=make('div','media-preview'),check=make('input','media-select');check.type='checkbox';check.setAttribute('aria-label','選取素材 '+(index+1));check.addEventListener('click',event=>{event.stopPropagation();toggle(item.src,event,check.checked);});preview.append(check);
   const source=item.type==='image'?(item.thumbnail||item.src):item.poster;
   if(source&&safeMediaUrl(source)){const image=make('img','media-thumb');image.src=uploadedImageSource(new URL(source,site).href);image.alt=item.label||`素材 ${index+1}`;image.loading='lazy';image.draggable=false;image.addEventListener('contextmenu',event=>event.preventDefault());preview.append(image);}else preview.append(make('div','media-thumb media-placeholder',item.type==='image'?'IMAGE':'FILM'));
   if(item.type!=='image'&&onPreview){const play=action('預覽播放',event=>{event.stopPropagation();onPreview(item,event.currentTarget);},'media-preview-play');play.setAttribute('aria-label','預覽影片 '+(index+1)+(item.label?' · '+item.label:''));preview.append(play);}
   row.append(preview);const info=make('div','media-fields');info.append(make('p','small',`${String(index+1).padStart(2,'0')} / ${item.type==='vimeo'?'VIMEO':['FILM','PHOTO','DESIGN'][rank]}`));
   const label=make('input','media-name');label.value=item.label||item.alt||'';label.placeholder='素材名稱／說明';label.setAttribute('aria-label','素材 '+(index+1)+' 名稱');label.addEventListener('input',()=>{const all=mediaForEditor(getProject());const live=all.find(value=>value.src===item.src);if(!live)return;live.label=label.value;if(item.type==='image')live.alt=label.value;onChange(all,{render:false,list:false});});info.append(label);
   const url=make('input');url.value=item.src;url.setAttribute('aria-label','素材 '+(index+1)+' 網址');url.addEventListener('change',()=>{try{const value=item.type==='vimeo'?normalizeVimeoInput(url.value):url.value.trim();if(!safeMediaUrl(value))throw Error('請用有效 HTTPS 網址或現有 assets 路徑');const all=mediaForEditor(getProject()),live=all.find(value=>value.src===item.src);if(!live)return;live.src=value;if(state.selected.delete(item.src))state.selected.add(live.src);onChange(all);}catch(error){url.value=item.src;onNotice(error.message,true);}});info.append(url);
   if(item.type!=='image'){const cover=make('input');cover.value=item.poster||'';cover.placeholder='封面圖片網址（選填）';cover.setAttribute('aria-label','素材 '+(index+1)+' 封面');cover.addEventListener('change',()=>{if(cover.value&&!safeMediaUrl(cover.value.trim())){onNotice('封面需要有效 HTTPS 網址',true);return;}const all=mediaForEditor(getProject()),live=all.find(value=>value.src===item.src);if(live){live.poster=cover.value.trim();onChange(all);}});info.append(cover);}row.append(info);
   const controls=make('div','media-controls');
   for(const [label,direction,delta]of [['上移','up',-1],['下移','down',1]]){const move=action(label,()=>onChange(moveMediaSelection(mediaForEditor(getProject()),[item.src],direction)));move.setAttribute('aria-label',label+'素材 '+(index+1));move.disabled=!items[index+delta]||mediaRank(items[index+delta])!==rank;controls.append(move);}
   controls.append(action('刪除',()=>onRemove([item]),'remove-media'));row.append(controls);
   const gesture=createLongPress({onSelect:()=>toggle(item.src,{},true)});
   row.addEventListener('pointerdown',event=>{row.draggable=canDrag&&event.pointerType==='mouse';if(!event.target.closest('input,button,label'))gesture.start(event);});row.addEventListener('pointermove',gesture.move);row.addEventListener('pointerup',gesture.cancel);row.addEventListener('pointercancel',gesture.cancel);
   row.addEventListener('click',event=>{if(event.target.closest('input,button,label')||gesture.suppressClick()||Date.now()<(state.dragUntil||0))return;if(state.mode||event.ctrlKey||event.metaKey||event.shiftKey)toggle(item.src,event);else toggle(item.src,{},true);});
   row.addEventListener('keydown',event=>{if(event.target===row&&(event.key===' '||event.key==='Enter')){event.preventDefault();toggle(item.src,event);}});
   row.addEventListener('dragstart',event=>{gesture.cancel();if(event.target.closest('input,button')){event.preventDefault();return;}state.dragSources=state.selected.has(item.src)?[...state.selected]:[item.src];state.dragUntil=Date.now()+1000;event.dataTransfer.setData('text/plain',item.src);event.dataTransfer.effectAllowed='move';});
   row.addEventListener('dragover',event=>{event.preventDefault();row.classList.add('drag-over');});row.addEventListener('dragleave',()=>row.classList.remove('drag-over'));
   row.addEventListener('drop',event=>{event.preventDefault();row.classList.remove('drag-over');const sources=state.dragSources||[];state.dragSources=[];if(!sources.length||sources.includes(item.src))return;const all=mediaForEditor(getProject());if(all.some(value=>sources.includes(value.src)&&mediaRank(value)!==rank)){onNotice('請喺同一類素材之間拖動排序。');return;}const rest=all.filter(value=>mediaRank(value)===rank&&!sources.includes(value.src)),at=rest.findIndex(value=>value.src===item.src)+1;onChange(moveMediaSelection(all,sources,'position',at));});
   row.addEventListener('dragend',()=>{state.dragSources=[];state.dragUntil=Date.now()+500;});rows.set(item.src,{row,check});grid.append(row);
  }
 }
 container.addEventListener('keydown',event=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='a'&&!event.target.closest('input,textarea,select')){event.preventDefault();state.selected=new Set(items.map(item=>item.src));state.mode=true;refresh();}});
 refresh();
}

return {mountMediaManager};
})();
const m25=(()=>{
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
const m26=(()=>{
const {canonical}=m8;

const {assertNoDeletedMediaRestore}=m11;

const {uploadedRepoPath,referencedMediaSources,uploadedDeletionPaths,uploadedMediaUrl}=m7;

const REPOSITORY='ankertam-cyber/anker-portfolio';
const API='https://api.github.com/repos/'+REPOSITORY;
const encodeContent=text=>{const bytes=new TextEncoder().encode(text);let binary='';for(const b of bytes)binary+=String.fromCharCode(b);return btoa(binary);};
const decodeContent=value=>new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(value.replace(/\s/g,'')),c=>c.charCodeAt(0)));
async function encodeBinaryContent(blob){const bytes=new Uint8Array(await blob.arrayBuffer()),chunks=[];for(let index=0;index<bytes.length;index+=32768)chunks.push(String.fromCharCode(...bytes.subarray(index,index+32768)));return btoa(chunks.join(''));}
function createGitHubPublisher({request=globalThis.fetch}={}){
 let credential='',sha=null,baseline='';
 async function api(route,{timeoutMs=25000,...options}={}){
  const response=await request(API+route,{...options,redirect:'error',signal:AbortSignal.timeout(timeoutMs),headers:{Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',...(credential?{Authorization:'Bearer '+credential}:{}),...(options.body?{'Content-Type':'application/json'}:{})}});
  if(!response.ok){if(response.status===401)throw Error('GitHub 權限已失效，請重新連接');if(response.status===403)throw Error('GitHub 權限不足或暫時達到請求限制；請確認 Contents: Read and write、Actions: Read-only');if([409,422].includes(response.status))throw Error('GitHub 已有其他更新，請先重新載入正式內容，草稿仍保留');throw Error('GitHub 請求未完成（'+response.status+'），草稿仍保留');}return response.json();
 }
 async function remoteContent(){const file=await api('/contents/site/content.json?ref=main');if(file.encoding!=='base64'||!file.content||!file.sha)throw Error('無法讀取 GitHub 內容檔');return {sha:file.sha,doc:JSON.parse(decodeContent(file.content))};}
 async function commitPhotos(doc,published,{uploads=[],entries=[],onProgress=()=>{}}={}){
  const ref=await api('/git/ref/heads/main'),head=ref.object.sha,commit=await api('/git/commits/'+head),tree=await api('/git/trees/'+commit.tree.sha+'?recursive=1');if(tree.truncated)throw Error('素材清單太大，請先下載草稿備份');
  const existing=new Map(tree.tree.map(item=>[item.path,item]));if(existing.get('site/content.json')?.sha!==sha)throw Error('GitHub 已有其他更新，請重新載入正式內容，草稿仍保留');
  const used=referencedMediaSources(doc),files=new Map();for(const upload of uploads){if(uploadedRepoPath(upload.src)!==upload.path||uploadedRepoPath(uploadedMediaUrl(upload.thumbnailPath))!==upload.thumbnailPath)throw Error('上載檔案路徑不正確');if(!used.has(upload.src)||doc.library?.purged?.includes(upload.src))continue;files.set(upload.path,{blob:upload.blob,name:upload.name});files.set(upload.thumbnailPath,{blob:upload.thumbnailBlob,name:upload.name+' · 預覽'});}
  for(const src of used){const path=uploadedRepoPath(src);if(path&&!existing.has(path)&&!files.has(path))throw Error('草稿有未上載素材，但呢個裝置未有原檔。請重新揀相上載，草稿已保留。');}
  const changes=[];let completed=0;for(const [path,file]of files){onProgress({phase:'upload',completed,total:files.size,name:file.name});const result=await api('/git/blobs',{method:'POST',timeoutMs:120000,body:JSON.stringify({content:await encodeBinaryContent(file.blob),encoding:'base64'})});changes.push({path,mode:'100644',type:'blob',sha:result.sha});completed++;onProgress({phase:'upload',completed,total:files.size,name:file.name});}
  for(const path of uploadedDeletionPaths(published,doc,entries))if(existing.has(path))changes.push({path,mode:'100644',type:'blob',sha:null});
  const content=await api('/git/blobs',{method:'POST',body:JSON.stringify({content:JSON.stringify(doc,null,2)+'\n',encoding:'utf-8'})});changes.push({path:'site/content.json',mode:'100644',type:'blob',sha:content.sha});
  const updated=await api('/git/trees',{method:'POST',body:JSON.stringify({base_tree:commit.tree.sha,tree:changes})}),created=await api('/git/commits',{method:'POST',body:JSON.stringify({message:'Publish portfolio projects and media uploads',tree:updated.sha,parents:[head]})});
  await api('/git/refs/heads/main',{method:'PATCH',body:JSON.stringify({sha:created.sha,force:false})});sha=content.sha;baseline=canonical(doc);return {sha:created.sha,url:'https://github.com/'+REPOSITORY+'/commit/'+created.sha,revision:doc.revision,uploadedSources:uploads.filter(u=>used.has(u.src)).map(u=>u.src)};
 }
 return {
  async latest(){return (await remoteContent()).doc;},
  async connect(token,published){credential=token.trim();sha=null;if(!credential)throw Error('請先輸入 GitHub token');try{const repo=await api('');if(repo.full_name!==REPOSITORY||!repo.permissions?.push)throw Error('呢個 token 未有本網站嘅寫入權限');const remote=await remoteContent();if(canonical(remote.doc)!==canonical(published))throw Error('GitHub 有較新內容，請下載草稿備份後重新載入正式內容');sha=remote.sha;baseline=canonical(published);return true;}catch(error){credential='';throw error;}},
  disconnect(){credential='';sha=null;baseline='';},
  connected(){return Boolean(credential&&sha);},
  async publish(doc,published,options={}){if(!credential||!sha)throw Error('請先連接 GitHub');if(canonical(published)!==baseline)throw Error('正式內容版本已改變，請重新連接 GitHub');assertNoDeletedMediaRestore(published,doc);const current=await remoteContent();if(current.sha!==sha)throw Error('GitHub 已有其他更新，請下載草稿備份後重新載入正式內容');if(options.uploads?.length||[...referencedMediaSources(doc)].some(uploadedRepoPath)||uploadedDeletionPaths(published,doc,options.entries).length)return commitPhotos(doc,published,options);const result=await api('/contents/site/content.json',{method:'PUT',body:JSON.stringify({message:'Update portfolio content from owner back office',branch:'main',sha,content:encodeContent(JSON.stringify(doc,null,2)+'\n')})});sha=result.content.sha;baseline=canonical(doc);return {sha:result.commit.sha,url:'https://github.com/'+REPOSITORY+'/commit/'+result.commit.sha,revision:doc.revision};},
  async deployment(commit){const data=await api('/actions/workflows/pages.yml/runs?head_sha='+encodeURIComponent(commit)+'&per_page=5');let run=data.workflow_runs?.find(r=>r.head_sha===commit);if(!run){const recent=await api('/actions/workflows/pages.yml/runs?per_page=20');run=recent.workflow_runs?.find(r=>r.head_sha===commit);}return run?{status:run.status,conclusion:run.conclusion,url:run.html_url}:null;}
 };
}

return {REPOSITORY,encodeContent,decodeContent,encodeBinaryContent,createGitHubPublisher};
})();
const m27=(()=>{
const {uploadedMediaUrl}=m7;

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
const m0=(()=>{
const {filmChannels,filmChannel}=m1;

const {frameComparison}=m2;

const {defaultComparisons}=m3;

const {defaultPosters}=m4;

const {normalizeDriveVideoInput,isDriveVideo}=m5;

const {prepareVideoUpload}=m6;

const {resetProjectEdits,linkedPosters,changedProjectIds,pendingDeletionSources,publicationIsLive}=m10;

const {validateEditorDraft,restoreOwnerDraft,ownerDraftStatus}=m13;

const {readPublishedContent,readSiteJson}=m15;

const {mountPhotoDuplicateManager}=m16;

const {mountAdminVideoPreview}=m20;

const {mountMediaManager}=m23;

const {rememberLibrary,removeProjectMedia,removeLibraryMedia,restoreLibraryMedia,selectionDescription,createLongPress}=m24;

const {DRAFT_KEY,PROFILE_DEFAULTS,emptyContent,clone,canonical,validateContent,applyContent,editableEntries,mediaForEditor,orderedMedia,mediaRank,normalizeVimeoInput,normalizeStory,safeMediaUrl,changeSummary,libraryInventory,normalizeMedia}=m8;

const {projectStoryFor}=m25;

const {createGitHubPublisher}=m26;

const {permanentlyRemoveMedia,assertNoDeletedMediaRestore}=m11;

const {ownerUploads,uploadedImageSource}=m19;

const {preparePhotoUpload}=m27;

const $=id=>document.getElementById(id),SITE=new URL('../',location.href),PENDING_KEY='anker-portfolio-pending-v1';
const RECOVERY_PREFIX=DRAFT_KEY+'-recovery-';
let conflictSnapshot=null;
const publisher=createGitHubPublisher();
const videoPreview=mountAdminVideoPreview($('video-preview-dialog'),{site:SITE});
const photoDuplicates=mountPhotoDuplicateManager($('duplicate-dialog'),{site:SITE,getProject:id=>projectById(id),getItems:(scope,id)=>{const names=new Map(currentEntries().map(p=>[p.id,p.title])),inventory=libraryInventory(entries,draft),bySource=new Map(inventory.map(item=>[item.src,item]));const items=scope==='project'?mediaForEditor(projectById(id)||{}):inventory.filter(item=>!item.removed);return items.map(item=>({...item,projectNames:(bySource.get(item.src)?.projectIds||[]).map(id=>names.get(id)).filter(Boolean)}));},onRemove:removeMedia});
let entries=[],published=emptyContent(),draft=emptyContent(),selected='',view='projects',ready=false,loadError=false,busy=false,storageOK=true,stale=false,undo=[],redo=[],dragProject='',dragMedia=-1,fieldId=0,monitorId=0;
const node=(tag,cls='',copy)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(copy!==undefined)el.textContent=copy;return el;};
const currentEntries=()=>editableEntries(entries,draft);
const projectById=id=>currentEntries().find(p=>p.id===id);
const mediaUI={selected:new Set(),layout:'grid'},libraryUI={selected:new Set(),filter:'active',query:'',page:0};
let uploadTarget='',staging=false;
let removalResolve=null;
let confirmResolve=null;
let connectResolve=null;
function requireGitHub(){if(publisher.connected())return Promise.resolve(true);$('connect-error').hidden=true;$('connect-dialog').showModal();return new Promise(resolve=>connectResolve=resolve);}
function ask(copy,accept="確認",cancel="返回",title="確認草稿操作"){$('confirm-title').textContent=title;$('confirm-accept').textContent=accept;$('confirm-cancel').textContent=cancel;$('confirm-copy').textContent=copy;$('confirm-dialog').showModal();return new Promise(resolve=>confirmResolve=resolve);}
function answer(value){$('confirm-dialog').close();const resolve=confirmResolve;confirmResolve=null;resolve?.(value);}
$('confirm-cancel').addEventListener('click',()=>answer(false));$('confirm-accept').addEventListener('click',()=>answer(true));$('confirm-dialog').addEventListener('cancel',event=>{event.preventDefault();answer(false);});
function mobileFeedback(copy,error=false){const status=$('mobile-status');if(status.textContent!==copy)status.textContent=copy;status.classList.toggle('error',error);}
function notice(message,error=false){$('notice').hidden=!message;$('notice').textContent=message;$('notice').classList.toggle('error',error);}
function button(copy,onClick,cls=''){const el=node('button',cls,copy);el.type='button';el.addEventListener('click',onClick);return el;}
function save(){
 try{localStorage.setItem(DRAFT_KEY,JSON.stringify({draft,baseline:canonical(published),savedAt:new Date().toISOString()}));storageOK=true;$('draft-status').textContent='草稿已自動儲存 · 尚未發佈';}
 catch{storageOK=false;$('draft-status').textContent='瀏覽器無法儲存草稿，請下載備份';notice('草稿未能儲存。請先下載備份，並檢查瀏覽器儲存空間。',true);}
 updateToolbar();
}
function setConflict(reason,original){if(!stale){conflictSnapshot=original??JSON.stringify({draft,baseline:canonical(published)});}stale=reason;}
function updateToolbar(){
 const changed=canonical(draft)!==canonical(published);
 const pendingProjects=ready?changedProjectIds(entries,published,draft):[];
 $('publish-open').textContent=changed?'檢查並發佈'+(pendingProjects.length?'（'+pendingProjects.length+' 個作品）':''):'檢查並發佈';
 const projectStatus=document.querySelector('.project-save-status');if(projectStatus)projectStatus.textContent=pendingProjects.includes(selected)?'呢個 Project 嘅草稿已保留 · 尚未發佈':'呢個 Project 與已提交版本一致';
 for(const id of ['export-draft','import-draft','reload-published','preview','add-project'])$(id).disabled=!ready||busy;
 $('leave-editor').disabled=!ready||busy||!!stale;
 $('undo').disabled=!undo.length||busy||stale;$('redo').disabled=!redo.length||busy||stale;
 $('publish-open').disabled=!ready||busy||!changed||stale;
 $('project-search').disabled=$('project-filter').disabled=!ready||busy;
 $('connect-open').disabled=!ready||busy;
 $('review-preview').disabled=busy;
 document.querySelector('[data-close="review-dialog"]').disabled=busy;
 $('connect-open').textContent=publisher.connected()?'管理連接':'連接 GitHub';
 $('editor').inert=busy||stale;$('project-list').inert=busy||stale;$('comparisons-tab').disabled=$('posters-tab').disabled=$('projects-tab').disabled=$('profile-tab').disabled=$('library-tab').disabled=!ready||busy;
 if(stale)for(const id of ['preview','add-project','import-draft'])$(id).disabled=true;
 $('office').setAttribute('aria-busy',String(!ready||busy));
 $('connection-status').textContent=publisher.connected()?'GitHub 已連接':'GitHub 未連接';$('connection-status').classList.toggle('connected',publisher.connected());
 $('draft-status').textContent=ready&&!busy&&!stale&&storageOK&&changed?'草稿已儲存 · 只有你睇到修改':ownerDraftStatus({ready,busy,stale,changed,storageOK,loadError});
 $('mobile-office-bar').hidden=!ready||loadError;
 $('mobile-save').disabled=!ready||busy||stale;
 $('mobile-publish').disabled=$('publish-open').disabled;
 $('mobile-projects').disabled=!ready||busy;
 $('draft-recovery').hidden=!stale;
 $('mobile-recovery').hidden=!stale;
 $('resume-published').disabled=busy;
 if(stale)$('draft-recovery-copy').textContent=stale==='other-tab'?'另一個分頁已儲存草稿。可以先重開後台讀返嗰份草稿，唔使清除資料。':stale==='invalid'?'原有草稿未能讀取。可以保留原始備份，再用正式版本繼續。':'呢份草稿用緊較舊嘅正式版本。可以先保留備份，再用最新正式版本繼續。';
 mobileFeedback(stale?'作品暫停編輯 · 舊草稿仍保留':busy?'處理中…':!storageOK?'草稿未能儲存，請先下載備份。':changed?'草稿已儲存 · 尚未發佈':'未有待發佈改動',stale||!storageOK);
}
function mutate(action,{render=true,list=true}={}){
 if(busy||stale)return;const before=clone(draft);action();if(canonical(before)===canonical(draft))return;
 undo.push(before);if(undo.length>40)undo.shift();redo=[];notice('');
 if(render)renderEditor();
 save();
 if(list||$('project-filter').value==='pending')renderList();
}
function patchProject(id,key,value){draft.overrides[id]??={};draft.overrides[id][key]=value;}
function assertDraft(){
 const hidden=new Set(currentEntries().filter(p=>p.hidden).map(p=>p.id));
 const purged=new Set(draft.library?.purged||[]);
 if(draft.comparisons?.some(row=>hidden.has(row.target)||purged.has(row.before)||purged.has(row.after)))throw Error('對照圖連結到已隱藏作品或待刪除圖片，請先到「左右對照」更新。');
 const broken=(draft.posters??defaultPosters).find(poster=>hidden.has(poster.target));
 if(broken)throw Error('海報「'+broken.title+'」連結到已隱藏作品。請更改海報連結或重新顯示作品。');
 if(stale)throw Error('草稿版本已過期，請先下載備份並重新載入正式內容');
 assertNoDeletedMediaRestore(published,draft);
 applyContent(entries,draft);
 if(!storageOK)throw Error('請先解決草稿儲存問題或下載備份');
}
function renderList(){
 const cinemaLabels={c1:'新增已完成作品',c2:'新增概念作品',c3:'新增 App 或工具',c4:'新增影片'};
 $('add-project').textContent=cinemaLabels[$('project-filter').value]||'新增作品';
 const all=currentEntries(),query=$('project-search').value.trim().toLocaleLowerCase(),filter=$('project-filter').value;
 $('project-count').textContent=all.filter(p=>!p.hidden).length+' 顯示中 / '+all.length+' 個作品';
 const list=$('project-list'),scrollTop=list.scrollTop;list.replaceChildren();
 const pending=filter==='pending'?new Set(changedProjectIds(entries,published,draft)):null;
 const visible=all.filter(project=>{
  if(query&&![project.title,project.year,project.category].join(' ').toLocaleLowerCase().includes(query))return false;
  if(pending)return pending.has(project.id);
  if(filter==='hidden')return project.hidden;
  if(filter==='empty')return !mediaForEditor(project).length;
  return filter==='all'||project.cinema===filter;
 });
 if(query||filter!=='all')$('project-count').textContent='找到 '+visible.length+' 個作品';
 const sortable=!query&&['all','c1','c2','c3','c4'].includes(filter);
 $('project-order-help').textContent=sortable?'撳上移或下移，調整目前清單嘅次序。':'排序前請清除搜尋，並揀「全部作品」或其中一個 Cinema。';
 const allowDrag=sortable&&matchMedia('(hover: hover) and (pointer: fine)').matches;
 if(!all.some(p=>p.id===selected))selected=visible[0]?.id||all[0]?.id||'';
 for(const [index,p] of visible.entries()){
  const row=node('div','project-row'+(p.hidden?' hidden-project':''));row.draggable=allowDrag;row.dataset.project=p.id;
  const select=button('',()=>{selected=p.id;view='projects';renderView();if(matchMedia('(max-width: 760px)').matches)$('editor').scrollIntoView({block:'start'});},'project-select');select.setAttribute('aria-current',String(selected===p.id));const media=mediaForEditor(p),first=media.find(m=>m.type==='image'),cover=first?.thumbnail||first?.src||media.find(m=>m.poster)?.poster;if(cover){const image=node('img','project-folder-thumb');image.src=uploadedImageSource(new URL(cover,SITE).href);image.alt='';image.loading='lazy';select.append(image);}else select.append(node('span','project-folder-placeholder','PROJECT'));const copy=node('span','project-folder-copy');copy.append(node('span','project-name',p.title),node('span','small',('CINEMA '+(p.cinema||'c1').slice(1).padStart(2,'0'))+(p.year?' · '+p.year:'')+(p.hidden?' · 已隱藏':'')),node('span','project-media-count',media.filter(m=>m.type==='image').length+' 張相片 · '+media.filter(m=>m.type!=='image').length+' 條影片'));select.append(copy);
  const moves=node('div','row-moves');
  for(const [label,delta] of [['上移',-1],['下移',1]]){
   const target=visible[index+delta]?.id;
   const move=button(label,()=>{moveProject(p.id,target);list.querySelector('[data-project="'+CSS.escape(p.id)+'"] [data-step="'+delta+'"]:not(:disabled)')?.focus({preventScroll:true});});
   move.dataset.step=delta;move.setAttribute('aria-label',label+'作品 '+p.title);move.disabled=!sortable||!target;moves.append(move);
  }
  const toggle=button(p.hidden?'顯示':'隱藏',()=>toggleProject(p.id),'visibility-toggle');
  toggle.setAttribute('aria-label',(p.hidden?'重新顯示作品 ':'隱藏作品 ')+p.title);
  const remove=button('刪除',()=>deleteProject(p.id),'danger');
  remove.setAttribute('aria-label','刪除作品 '+p.title);
  moves.append(toggle,remove);row.append(select,moves);
  if(allowDrag){
   row.addEventListener('dragstart',event=>{dragProject=p.id;event.dataTransfer.effectAllowed='move';event.dataTransfer.setData('text/plain',p.id);});
   row.addEventListener('dragover',event=>{event.preventDefault();row.classList.add('drag-over');});
   row.addEventListener('dragleave',()=>row.classList.remove('drag-over'));
   row.addEventListener('dragend',()=>{dragProject='';row.classList.remove('drag-over');});
   row.addEventListener('drop',event=>{event.preventDefault();row.classList.remove('drag-over');if(!dragProject||dragProject===p.id)return;
    const ids=visible.map(item=>item.id),from=ids.indexOf(dragProject),to=ids.indexOf(p.id);
    if(from>=0){ids.splice(to,0,...ids.splice(from,1));saveScopedOrder(visible,ids);}dragProject='';
   });
  }
  list.append(row);
 }
 if(!list.children.length)list.append(node('p','small','搵唔到符合條件嘅作品。'));
 list.scrollTop=scrollTop;
}
function saveScopedOrder(visible,ids){
 const scope=new Set(visible.map(p=>p.id));
 let next=0;
 mutate(()=>draft.order=currentEntries().map(p=>scope.has(p.id)?ids[next++]:p.id),{render:false});
}
function moveProject(id,target){
 if(!target)return;
 const all=currentEntries(),filter=$('project-filter').value;
 if($('project-search').value.trim()||!['all','c1','c2','c3','c4'].includes(filter))return;
 const visible=all.filter(p=>filter==='all'||p.cinema===filter),ids=visible.map(p=>p.id),from=ids.indexOf(id),to=ids.indexOf(target);
 if(from<0||to<0||Math.abs(from-to)!==1)return;
 [ids[from],ids[to]]=[ids[to],ids[from]];
 saveScopedOrder(visible,ids);
}
async function deleteProject(id){
 const p=projectById(id);
 if(!p||busy||stale)return;
 if(!p.hidden&&currentEntries().filter(item=>!item.hidden).length===1){notice('至少需要保留一個顯示中嘅作品。',true);return;}
 if(!await ask('刪除作品「'+p.title+'」？連到呢個作品嘅海報同對照會一併移除。素材原檔會保留，發佈後先影響正式網站。'))return;
 mutate(()=>{
  const posters=draft.posters??defaultPosters;
  const comparisons=draft.comparisons??defaultComparisons(currentEntries(),mediaForEditor);
  if(posters.some(row=>row.target===id))draft.posters=posters.filter(row=>row.target!==id);
  if(comparisons.some(row=>row.target===id))draft.comparisons=comparisons.filter(row=>row.target!==id);
  rememberLibrary(draft,mediaForEditor(p));
  draft.order=draft.order.filter(value=>value!==id);
  delete draft.overrides[id];
  if(draft.additions.some(item=>item.id===id))draft.additions=draft.additions.filter(item=>item.id!==id);
  else (draft.deletedProjects??=[]).push(id);
  if(selected===id)selected=currentEntries()[0]?.id||'';
 });
 if(storageOK)notice('已從草稿刪除「'+p.title+'」。可以撤銷。');
}
function toggleProject(id){
 const p=projectById(id);
 if(!p||busy||stale)return;
 const active=document.activeElement;
 mutate(()=>patchProject(id,'hidden',!p.hidden),{render:selected===id});
 if(active?.classList.contains('visibility-toggle'))(document.querySelector('[data-project="'+CSS.escape(id)+'"] .visibility-toggle')||$('project-filter')).focus({preventScroll:true});
 if(storageOK)notice((p.hidden?'已重新顯示':'已隱藏')+'「'+p.title+'」 · 只改草稿，未發佈。');
}
function field(parent,label,value,onInput,{area=false,type='text',help='',options=null}={}){
 const id='field-'+(++fieldId),wrap=node('div'),caption=node('label','',label);caption.htmlFor=id;wrap.append(caption);
 const input=node(options?'select':area?'textarea':'input');input.id=id;if(!options&&!area)input.type=type;
 if(options)for(const [value,copy]of options){const option=node('option','',copy);option.value=value;input.append(option);}input.value=value??'';
 input.addEventListener(options?'change':'input',()=>onInput(input.value));wrap.append(input);if(help)wrap.append(node('p','small',help));parent.append(wrap);return input;
}
function titleBlock(title,sub){const head=node('div','editor-heading'),copy=node('div');copy.append(node('p','eyebrow',view==='profile'?'BEHIND THE IDEAS':'THE PROGRAMME'),node('h2','',title),node('p','small',sub));head.append(copy);$('editor').append(head);return head;}
function renderView(){
 $('comparisons-tab').setAttribute('aria-pressed',String(view==='comparisons'));
 $('posters-tab').setAttribute('aria-pressed',String(view==='posters'));
 $('projects-tab').setAttribute('aria-pressed',String(view==='projects'));$('profile-tab').setAttribute('aria-pressed',String(view==='profile'));$('project-tools').hidden=view!=='projects';$('profile-note').hidden=view!=='profile';$('library-note').hidden=view!=='library';$('library-tab').setAttribute('aria-pressed',String(view==='library'));renderList();renderEditor();updateToolbar();
}
function renderEditor(){
 const editor=$('editor');editor.replaceChildren();fieldId=0;
 if(!ready)return;
 if(view==='comparisons'){renderComparisons();return;}
 if(view==='posters'){renderPosters();return;}
 if(view==='profile'){renderProfile();return;}
 if(view==='library'){renderLibrary();return;}
 const p=projectById(selected);if(!p){titleBlock('新增你嘅下一個作品。','由左邊揀作品，或者撳「新增作品」。');return;}
 const head=titleBlock(p.title,p.hidden?'已隱藏 · 正式網站唔會顯示':'顯示中 · 改動會先存入草稿');
 const actions=node('div','editor-actions');actions.append(button('複製作品',()=>duplicate(projectById(p.id))),button(p.hidden?'重新顯示':'隱藏作品',()=>toggleProject(p.id)));head.append(actions);const saveStatus=node('p','small project-save-status','草稿會自動保留；儲存唔會更新公開網站。');saveStatus.setAttribute('role','status');editor.append(saveStatus);
 field(editor,'作品名稱',p.title,value=>{mutate(()=>patchProject(p.id,'title',value),{render:false});head.querySelector('h2').textContent=value;});
 const grid=node('div','field-grid');editor.append(grid);
 for(const [key,label]of [['year','年份'],['category','類別'],['location','地點']])field(grid,label,p[key]||'',value=>mutate(()=>patchProject(p.id,key,value),{render:false,list:key==='year'||key==='category'}));
 field(grid,'影院',p.cinema||'c1',value=>mutate(()=>patchProject(p.id,'cinema',value),{render:true}),{options:[['c3','Cinema 03 · Apps & tools'],['c4','Cinema 04 · Films'],['c1','Cinema 01 · Executed projects'],['c2','Cinema 02 · Concepts & design']]});
 if(p.cinema==='c3'){
 field(grid,'作品類型',p.originalType||'app',value=>mutate(()=>patchProject(p.id,'originalType',value)),{options:[['app','App'],['tool','工具']]});
 if(p.originalType!=='tool')field(editor,'App Store 網址（選填）',p.storeUrl||'',value=>mutate(()=>patchProject(p.id,'storeUrl',value),{render:false,list:false}));
 editor.append(node('p','small','第一張圖片會釘喺展示櫃。其餘相片會加入介紹頁，可以用素材排序調整。'));
 }
 if(p.cinema==='c4'){
   field(editor,'播放位置',filmChannel(p),value=>mutate(()=>patchProject(p.id,'filmChannel',value)),{options:[['','獨立座位'],...filmChannels],help:'同一頻道嘅影片會放喺同一張座位。要移除其中一條，可喺作品列表刪除該影片，再發佈。'});
   const link=field(editor,'YouTube 影片連結',p.youtubeId?'https://youtu.be/'+p.youtubeId:'',()=>{},{type:'url',help:'貼上後按套用。留空並套用，即會播放作品內第一條上載影片。第一張相會用作自訂封面。'});
   editor.append(button('套用影片連結',()=>{
     let id='';
     if(link.value.trim()){
       try{const u=new URL(link.value.trim());if(u.protocol==='https:'&&['www.youtube.com','youtube.com','m.youtube.com','youtu.be'].includes(u.hostname)){id=u.hostname==='youtu.be'?u.pathname.slice(1):u.pathname==='/watch'?u.searchParams.get('v'):u.pathname.match(/^\/(?:shorts|live|embed)\/([^/]+)\/?$/)?.[1]}}catch{}
       if(!id||!/^[a-zA-Z0-9_-]{11}$/.test(id)){notice('請貼有效嘅 YouTube 影片連結。',true);return}
     }
     mutate(()=>patchProject(p.id,'youtubeId',id));notice('已更新影片來源草稿。')
   }));
 }
 field(editor,'作品 Description',p.description||'',value=>mutate(()=>patchProject(p.id,'description',value),{render:false,list:false}),{area:true,help:'顯示喺作品詳細頁面。留空會移除你自行加入嘅 Description。'});
 const storySection=node('details'),summary=node('summary','','編輯 Case study／創作故事');storySection.append(summary);editor.append(storySection);
 const story=projectStoryFor(p.id,p),storyLabel=node('label','visibility-label'),storyCheck=node('input');storyCheck.type='checkbox';storyCheck.checked=Boolean(story);storyLabel.append(storyCheck,document.createTextNode('顯示 Case study／創作故事'));storySection.append(storyLabel);
 storyCheck.addEventListener('change',()=>mutate(()=>patchProject(p.id,'story',storyCheck.checked?{eyebrow:'CREATIVE CASE STUDY',intro:'',challenge:'',approach:'',role:'',outcome:'',stage:projectById(p.id).cinema==='c2'?'pitch-concept-only':'executed',spotlight:false}:null)));
 if(story){
  for(const [key,label]of [['eyebrow','小標題'],['intro','故事簡介'],['challenge','The challenge'],['approach','The idea'],['role','My role'],['outcome','The result']])field(storySection,label,story[key]||'',value=>mutate(()=>{const live=normalizeStory(projectStoryFor(p.id,projectById(p.id)));live[key]=value;patchProject(p.id,'story',live);},{render:false,list:false}),{area:key!=='eyebrow'});
  field(storySection,'故事重點（每行一項）',(story.highlights||[]).join('\n'),value=>mutate(()=>{const live=normalizeStory(projectStoryFor(p.id,projectById(p.id)));live.highlights=value.split('\n').map(s=>s.trim()).filter(Boolean);patchProject(p.id,'story',live);},{render:false,list:false}),{area:true});
 }
 const mediaHead=node('div','section-title');mediaHead.append(node('h3','','相片與影片'),button('上載相片',()=>pickPhotos(p.id),'primary'),button('上載影片',()=>pickVideos(p.id),'primary'),button('貼影片連結 / 素材網址',()=>openMedia()),button('找重複相片',event=>photoDuplicates.open({projectId:p.id,trigger:event.currentTarget})));editor.append(mediaHead,node('p','small','影片可由電腦直接上載 MP4，每條最多 50 MB、每批最多 3 條。先存草稿，發佈時一併上載；大型影片可貼 Vimeo 網址。'));
 const drop=node('div','photo-upload-dropzone');drop.tabIndex=0;drop.setAttribute('role','button');drop.setAttribute('aria-label','上載相片到 '+p.title);drop.append(node('strong','','揀選手機或電腦入面嘅相片'),node('span','small','可以一次揀多張，或將相片拖到呢度。原相解像度會保留；確認發佈時一併上載。'));drop.addEventListener('click',()=>pickPhotos(p.id));drop.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();pickPhotos(p.id);}});drop.addEventListener('dragover',event=>{if([...event.dataTransfer.types].includes('Files')){event.preventDefault();drop.classList.add('drag-over');}});drop.addEventListener('dragleave',()=>drop.classList.remove('drag-over'));drop.addEventListener('drop',event=>{event.preventDefault();event.stopPropagation();drop.classList.remove('drag-over');void stagePhotos(p.id,[...event.dataTransfer.files]);});editor.append(drop,node('p','small','長按縮圖或勾選多個素材，再一批移動或刪除。影片、相片、設計圖會保持分組。'));
 const mediaList=node('div','media-list');editor.append(mediaList);renderMedia(mediaList,p);
 const restore=node('div','section-title');restore.append(node('p','small','修改會自動儲存，可以直接編輯下一個作品。'),button('還原呢個作品',async()=>{if(await ask('還原呢個作品嘅所有草稿修改？其他作品唔受影響。'))mutate(()=>resetProjectEdits(draft,published,p.id));}));editor.append(restore);
 if(draft.additions.some(x=>x.id===p.id))editor.append(button('移除呢個新增作品',async()=>{const posters=linkedPosters(draft,p.id);
  if(posters.length){
   notice('請先喺海報牆更改或移除連結到呢個作品嘅海報：'+posters.map(item=>item.title).join('、'),true);
   return;
  }
  if(await ask('從草稿移除呢個新增作品？可以用「復原」還原。'))mutate(()=>{draft.additions=draft.additions.filter(x=>x.id!==p.id);delete draft.overrides[p.id];draft.order=draft.order.filter(id=>id!==p.id);selected=currentEntries()[0]?.id||'';});},'text-action'));
}
function renderMedia(list,p){mountMediaManager(list,p,{state:mediaUI,site:SITE,getProject:()=>projectById(p.id),onChange:(items,options={})=>{if(options.uiOnly){renderEditor();updateToolbar();return;}mutate(()=>patchProject(p.id,'media',items),{list:false,...options});},onRemove:items=>removeMedia(items,p.id),onNotice:notice,onPreview:(item,trigger)=>videoPreview.open(mediaForEditor(projectById(p.id)),{src:item.src,context:projectById(p.id).title,trigger})});}
function askMediaRemoval(items,projectId,libraryOnly=false){
 const inventory=libraryInventory(entries,draft),sources=new Set(items.map(item=>item.src)),affected=new Set(inventory.filter(item=>sources.has(item.src)).flatMap(item=>item.projectIds));
 $('remove-media-summary').textContent='已選 '+selectionDescription(items)+'。移除或刪除先記入草稿，最後檢查並發佈先更新網站。';
 const thumbs=$('remove-media-thumbnails');thumbs.replaceChildren();for(const item of items.slice(0,8)){const src=item.type==='image'?(item.thumbnail||item.src):item.poster;if(src&&safeMediaUrl(src)){const image=node('img');image.src=uploadedImageSource(new URL(src,SITE).href);image.alt=item.label||'選取素材';thumbs.append(image);}}
 $('remove-media-file-details').open=items.length<=3;$('remove-media-files').replaceChildren(...items.map(item=>node('li','',(item.label?item.label+' — ':'')+item.src.split('/').at(-1))));
 $('remove-project-option').hidden=libraryOnly;
 const projectOption=document.querySelector('input[name="removal-policy"][value="project"]'),libraryOption=document.querySelector('input[name="removal-policy"][value="purge"]');projectOption.checked=!libraryOnly;libraryOption.checked=libraryOnly;
 const describe=()=>{const global=libraryOption.checked,names=currentEntries().filter(p=>affected.has(p.id)).map(p=>p.title);$('remove-media-confirm').textContent=global?'加入待刪除草稿':'確認從作品移除';$('remove-media-impact').textContent=global?'發佈時會永久刪除原檔，並從所有作品同素材庫移除；發佈前可復原。影響 '+affected.size+' 個作品'+(names.length?'：'+names.slice(0,8).join('、')+(names.length>8?'，以及其他 '+(names.length-8)+' 個作品':''):'。'):'只從「'+(projectById(projectId)?.title||'目前作品')+'」移除，其他作品同素材庫保留；呢個選項只改草稿。';};
 projectOption.onchange=libraryOption.onchange=describe;describe();$('remove-media-dialog').showModal();return new Promise(resolve=>removalResolve=resolve);
}
$('remove-media-confirm').addEventListener('click',()=>{const resolve=removalResolve;removalResolve=null;const scope=document.querySelector('input[name="removal-policy"]:checked').value;$('remove-media-dialog').close();resolve?.(scope);});
$('remove-media-dialog').addEventListener('close',()=>{if(removalResolve){const resolve=removalResolve;removalResolve=null;resolve(null);}});
async function removeMedia(items,projectId,libraryOnly=false){
 if(!items.length||busy||stale||removalResolve)return false;const snapshot=items.map(normalizeMedia),scope=await askMediaRemoval(snapshot,projectId,libraryOnly);if(!scope||busy||stale)return false;
 if(scope==='purge')return permanentlyDelete(snapshot);
 mutate(()=>{removeProjectMedia(draft,projectById(projectId),snapshot.map(item=>item.src));mediaUI.selected.clear();libraryUI.selected.clear();});
 notice('已將 '+selectionDescription(snapshot)+(scope==='library'?'移到素材庫回收區，原檔保留。':'從目前作品移除，素材庫及原檔保留。')+' 改動尚未發佈，可撳「復原」。');return true;
}
async function permanentlyDelete(items){
 if(busy||stale)return false;
 try{
  const sources=items.map(item=>item.src),known=new Set(libraryInventory(entries,draft).map(item=>item.src));
  if(sources.some(src=>!known.has(src)))throw Error('素材清單已改變，請重新選取要刪除嘅檔案');
  mutate(()=>{draft=permanentlyRemoveMedia(draft,sources);mediaUI.selected.clear();libraryUI.selected.clear();});
  notice('已加入待刪除草稿。原檔暫時保留，可撳「復原」；最後確認「檢查並發佈」先永久刪除。');return true;
 }catch(error){notice(error.message,true);return false;}
}

function renderLibrary(){
 const heading=titleBlock('素材庫','選取唔再需要嘅素材，先加入待刪除草稿，最後檢查並發佈。');heading.append(button('找重複相片',event=>photoDuplicates.open({projectId:selected,scope:'library',trigger:event.currentTarget})));
 const editor=$('editor'),inventory=libraryInventory(entries,draft),known=new Set(inventory.map(item=>item.src));libraryUI.selected=new Set([...libraryUI.selected].filter(src=>known.has(src)));
 const filters=node('div','library-filters'),search=node('input'),filter=node('select');search.type='search';search.placeholder='搜尋素材名稱、網址或作品…';search.value=libraryUI.query;search.setAttribute('aria-label','搜尋素材庫');
 for(const [value,label]of [['active','素材庫'],['unused','暫時冇作品使用'],['removed','回收區']]){const option=node('option','',label);option.value=value;filter.append(option);}filter.value=libraryUI.filter;filter.setAttribute('aria-label','素材庫範圍');filters.append(search,filter);editor.append(filters);
 const bar=node('div','library-bulk-bar'),count=node('span','media-selection-count');count.setAttribute('role','status');bar.append(count);
 const projectSelect=node('select');projectSelect.setAttribute('aria-label','加入素材嘅目標作品');for(const p of currentEntries()){const option=node('option','',p.title+(p.hidden?'（已隱藏）':''));option.value=p.id;projectSelect.append(option);}if(projectById(selected))projectSelect.value=selected;
 const choose=()=>inventory.filter(item=>libraryUI.selected.has(item.src)),names=new Map(currentEntries().map(p=>[p.id,p.title]));
 let filtered=[];
 const selectAll=button('全選篩選結果',()=>{libraryUI.selected=new Set(filtered.map(item=>item.src));refresh();});
 const clear=button('取消選取',()=>{libraryUI.selected.clear();refresh();});
 const add=button('加入目標作品',()=>{const target=projectById(projectSelect.value),items=choose().filter(item=>!item.removed);if(!target||!items.length)return;mutate(()=>{const merged=new Map(mediaForEditor(target).map(item=>[item.src,item]));for(const item of items)merged.set(item.src,normalizeMedia(item));patchProject(target.id,'media',orderedMedia([...merged.values()]));rememberLibrary(draft,items);libraryUI.selected.clear();});notice('已加入「'+target.title+'」嘅草稿，尚未發佈。');});
 const restore=button('還原已選素材',async()=>{const items=choose().filter(item=>item.removed);if(!items.length||!await ask('將 '+selectionDescription(items)+' 從回收區還原？原有作品引用亦會恢復。'))return;mutate(()=>{restoreLibraryMedia(draft,items.map(item=>item.src));libraryUI.selected.clear();});});
 const remove=button('將已選素材加入待刪除',()=>removeMedia(choose(),selected,true),'danger-action');bar.append(selectAll,clear,projectSelect,add,restore,remove);editor.append(bar);
 const results=node('p','small'),grid=node('div','library-grid'),pages=node('div','library-pages');editor.append(results,grid,pages);
 function refresh(){const items=choose();count.textContent=items.length?'已選 '+selectionDescription(items):'未選取素材';clear.disabled=!items.length;add.disabled=!items.some(item=>!item.removed);remove.disabled=!items.length;restore.disabled=!items.some(item=>item.removed);for(const card of grid.children){const check=card.querySelector('input');if(!check)continue;check.checked=libraryUI.selected.has(card.dataset.src);card.classList.toggle('is-selected',check.checked);}}
 function renderCards(){
  const query=libraryUI.query.trim().toLocaleLowerCase();filtered=inventory.filter(item=>(libraryUI.filter==='removed'?item.removed:!item.removed&&(libraryUI.filter!=='unused'||!item.projectIds.length))&&(!query||[item.label,item.src,...item.projectIds.map(id=>names.get(id)||'')].join(' ').toLocaleLowerCase().includes(query)));
  const pageCount=Math.max(1,Math.ceil(filtered.length/60));libraryUI.page=Math.max(0,Math.min(pageCount-1,libraryUI.page));results.textContent=filtered.length+' 個素材 · 第 '+(libraryUI.page+1)+' / '+pageCount+' 頁';grid.replaceChildren();
  for(const item of filtered.slice(libraryUI.page*60,(libraryUI.page+1)*60)){
   const card=node('article','library-card');card.tabIndex=0;card.dataset.src=item.src;const check=node('input','media-select');check.type='checkbox';check.setAttribute('aria-label','選取素材庫 '+(item.label||item.src));
   const toggle=()=>{if(libraryUI.selected.has(item.src))libraryUI.selected.delete(item.src);else libraryUI.selected.add(item.src);refresh();};check.addEventListener('click',event=>{event.stopPropagation();toggle();});card.append(check);
   const src=item.type==='image'?(item.thumbnail||item.src):item.poster;if(src&&safeMediaUrl(src)){const image=node('img','library-thumb');image.src=uploadedImageSource(new URL(src,SITE).href);image.alt=item.label||'素材';image.loading='lazy';image.draggable=false;image.addEventListener('contextmenu',event=>event.preventDefault());card.append(image);}else card.append(node('div','library-thumb media-placeholder','FILM'));
   if(item.type!=='image'){const play=button('預覽播放',event=>{event.stopPropagation();videoPreview.open(filtered,{src:item.src,context:'素材庫',trigger:event.currentTarget});},'library-preview-play');play.setAttribute('aria-label','預覽素材庫影片 '+(item.label||item.src));card.append(play);}
   card.append(node('p','library-label',item.label||item.src.split('/').at(-1)),node('p','small',item.removed?'回收區 · 原檔保留':item.projectIds.length?'由 '+item.projectIds.length+' 個作品使用':'暫時冇作品使用'));
   const gesture=createLongPress({onSelect:()=>{libraryUI.selected.add(item.src);refresh();}});card.addEventListener('pointerdown',event=>{if(!event.target.closest('input,button,label'))gesture.start(event);});card.addEventListener('pointermove',gesture.move);card.addEventListener('pointerup',gesture.cancel);card.addEventListener('pointercancel',gesture.cancel);card.addEventListener('click',event=>{if(!event.target.closest('input,button,label')&&!gesture.suppressClick())toggle();});card.addEventListener('keydown',event=>{if(event.target===card&&(event.key===' '||event.key==='Enter')){event.preventDefault();toggle();}});grid.append(card);
  }
  if(!filtered.length)grid.append(node('p','help-box','呢個範圍暫時未有素材。'));
  pages.replaceChildren();const previous=button('上一頁',()=>{libraryUI.page--;renderCards();}),next=button('下一頁',()=>{libraryUI.page++;renderCards();});previous.disabled=libraryUI.page===0;next.disabled=libraryUI.page>=pageCount-1;pages.append(previous,node('span','small',(libraryUI.page+1)+' / '+pageCount),next);refresh();
 }
 search.addEventListener('input',()=>{libraryUI.query=search.value;libraryUI.page=0;libraryUI.selected.clear();renderCards();});filter.addEventListener('change',()=>{libraryUI.filter=filter.value;libraryUI.page=0;libraryUI.selected.clear();renderCards();});renderCards();
}
function renderProfile(){
 titleBlock('個人簡介與聯絡資料','修改後可以預覽整個網站，再確認發佈。');const values={...PROFILE_DEFAULTS,...draft.profile};
 for(const [key,label] of Object.entries({"caseMarquee":"燈箱標題","caseProgramme":"節目表標題","caseSection":"節目表分類","caseBack":"返回按鈕","caseDownload":"下載按鈕"}))field($('editor'),'Cinema 03 · '+label,values[key],value=>mutate(()=>draft.profile[key]=value,{render:false,list:false}));
 for(const [key,label,area]of [['name','姓名'],['role','職銜'],['location','所在地'],['aboutTitle','About 標題（可換行）',true],['aboutIntro','個人簡介第一段',true],['aboutBody','個人簡介第二段',true],['email','聯絡電郵'],['linkedin','LinkedIn 網址'],['contactTitle','Box Office 標題（可換行）',true],['metaDescription','網站簡介',true]])field($('editor'),label,values[key],value=>mutate(()=>draft.profile[key]=value,{render:false,list:false}),{area});
}
function addProject(){if(busy||stale)return;$('project-name').value='';$('project-year').value='';$('project-description').value='';$('project-cinema').value=['c1','c2','c3','c4'].includes($('project-filter').value)?$('project-filter').value:'c1';$('project-create-error').hidden=true;$('new-project-photos').value='';$('project-dialog').showModal();$('project-name').focus();}
function pickVideos(id){if(busy||stale)return;uploadTarget=id;$('video-files').value='';$('video-files').click();}
function pickPhotos(id){if(busy||stale)return;uploadTarget=id;$('photo-files').value='';$('photo-files').click();}
function uploadProgress(copy){$('upload-status').hidden=false;$('upload-status').textContent=copy;if(busy){
  $('draft-status').textContent=copy;
  mobileFeedback(copy);
 }}
function stagePhotos(projectId,files){
 return stageUploads(projectId,files,{name:'相片',limit:100,megabytes:250,prepare:preparePhotoUpload});
}
function stageVideos(projectId,files){
 return stageUploads(projectId,files,{name:'影片',limit:3,megabytes:150,prepare:prepareVideoUpload});
}
async function stageUploads(projectId,files,{name,limit,megabytes,prepare}){
 const project=projectById(projectId);
 if(!files.length||busy||stale||!project)return;
 $('upload-status').hidden=true;
 if(files.length>limit||files.reduce((sum,file)=>sum+file.size,0)>megabytes*1024*1024){
  notice('每批最多 '+limit+' 個'+name+'檔案、合共 '+megabytes+' MB；請分批上載。',true);
  return;
 }
 const staged=[],errors=[];
 busy=true;
 staging=true;
 updateToolbar();
 try{
  for(const [index,file] of files.entries()){
   if(stale)break;
   uploadProgress('準備'+name+' '+(index+1)+' / '+files.length+' · '+file.name);
   try{
    const record=await prepare(file,projectId);
    await ownerUploads.put(record);
    staged.push(record.media);
   }catch(error){errors.push(file.name+'：'+error.message);}
  }
 }finally{
  staging=false;
  busy=false;
  updateToolbar();
  $('upload-status').hidden=true;
 }
 if(staged.length){
  try{
   if(stale)throw Error('另一個分頁已更新草稿。請重開後台再揀檔案。');
   const candidate=clone(draft);
   rememberLibrary(candidate,staged);
   candidate.overrides[projectId]??={};
   candidate.overrides[projectId].media=orderedMedia([...mediaForEditor(project),...staged]);
   validateEditorDraft(candidate,entries);
   mutate(()=>{draft=candidate;selected=projectId;view='projects';},{render:false,list:false});
  }catch(error){
   notice('未能加入'+name+'：'+error.message,true);
   await ownerUploads.forget(staged.map(item=>item.src),{revoke:true}).catch(()=>notice('暫存檔案未能清理，請檢查瀏覽器儲存空間。',true));
   return;
  }
  renderView();
  if(!storageOK)return;
 }
 const summary='已加入 '+staged.length+' / '+files.length+' 個'+name+'檔案到「'+project.title+'」草稿。';
 notice([summary,...errors].join('\n'),!!errors.length);
 mobileFeedback(summary,!!errors.length);
}
$('video-files').addEventListener('change',()=>{const files=[...$('video-files').files];$('video-files').value='';void stageVideos(uploadTarget,files);});
$('photo-files').addEventListener('change',()=>{const files=[...$('photo-files').files];$('photo-files').value='';void stagePhotos(uploadTarget,files);});
$('project-create').addEventListener('click',async()=>{try{const title=$('project-name').value.trim();if(!title)throw Error('請輸入 Project 名稱');const id='owner-'+crypto.randomUUID(),project={id,title,year:$('project-year').value.trim(),cinema:$('project-cinema').value,description:$('project-description').value.trim(),hidden:false,media:[],story:null},candidate=clone(draft);candidate.additions.push(project);validateEditorDraft(candidate,entries);const photos=[...$('new-project-photos').files];mutate(()=>{draft.additions.push(project);draft.order=[...currentEntries().map(p=>p.id).filter(value=>value!==id),id];selected=id;view='projects';},{render:false,list:false});$('project-dialog').close();showNewProject();notice('Project 已建立；加入相片後可以預覽及發佈。');if(photos.length)await stagePhotos(id,photos);}catch(error){$('project-create-error').textContent=error.message;$('project-create-error').hidden=false;}});
function showNewProject(){
 $('project-search').value='';
 $('project-filter').value='all';
 renderView();
 $('project-list').querySelector('[aria-current="true"]')?.scrollIntoView({block:'nearest'});
 if(matchMedia('(max-width: 760px)').matches)$('editor').scrollIntoView({block:'start'});
}
function duplicate(p){
 const id='owner-'+crypto.randomUUID(),copy={id,title:p.title+' — Copy',year:p.year||'',category:p.category||'',location:p.location||'',cinema:p.cinema||'c1',description:p.description||'',hidden:true,media:mediaForEditor(p),story:normalizeStory(projectStoryFor(p.id,p))};
 const candidate=clone(draft);
 if(p.cinema==='c4'){copy.filmChannel=filmChannel(p);if(p.youtubeId)copy.youtubeId=p.youtubeId}
 candidate.additions.push(copy);
 try{validateEditorDraft(candidate,entries);}catch(error){notice(error.message,true);return;}
 mutate(()=>{draft=candidate;selected=id;},{render:false,list:false});
 showNewProject();
 notice('作品已複製到草稿，暫時隱藏。');
}
function openMedia(){for(const id of ['media-url','media-label','media-poster'])$(id).value='';$('media-error').hidden=true;$('media-dialog').showModal();}
$('media-submit').addEventListener('click',()=>{try{const kind=$('media-type').value,raw=$('media-url').value.trim(),drive=kind==='drive'||kind==='video'&&isDriveVideo(raw),vimeo=kind==='vimeo'||kind==='video'&&/^https:\/\/(?:www\.)?(?:player\.)?vimeo\.com\//i.test(raw),src=drive?normalizeDriveVideoInput(raw):vimeo?normalizeVimeoInput(raw):raw;const item={type:kind==='photo'||kind==='graphic'?'image':vimeo?'vimeo':'video',mediaKind:kind==='graphic'?'graphic':kind==='photo'?'photo':'video',src,label:$('media-label').value.trim()};if($('media-poster').value.trim())item.poster=$('media-poster').value.trim();const media=orderedMedia([...mediaForEditor(projectById(selected)),item]);const candidate=clone(draft);candidate.overrides[selected]??={};candidate.overrides[selected].media=media;validateEditorDraft(candidate,entries);mutate(()=>{rememberLibrary(draft,[item]);restoreLibraryMedia(draft,[item.src]);patchProject(selected,'media',media);});$('media-dialog').close();}catch(error){$('media-error').textContent=error.message;$('media-error').hidden=false;}});
function preview(){try{assertDraft();save();if(!storageOK)return;const url=new URL(SITE);url.searchParams.set('owner-preview','1');url.searchParams.set('draft',crypto.randomUUID());if(view==='projects'&&projectById(selected)?.cinema==='c3'){url.searchParams.set('cinema','03');}else if(view==='comparisons')url.hash='comparisons';else if(view==='profile')url.hash='about';else if(view==='projects'&&selected&&!projectById(selected)?.hidden)url.hash='project='+encodeURIComponent(selected);else url.hash='work';const opened=window.open(url.href,'anker-owner-preview');if(!opened)notice('瀏覽器阻止咗預覽視窗，請允許呢個網站開新視窗。',true);}catch(error){notice(error.message,true);}}
function recoveryKeys(){
 const found=[];try{for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(key?.startsWith(RECOVERY_PREFIX))found.push(key);}}catch{}return found.sort();
}
function showSavedRecovery(){
 const keys=recoveryKeys().reverse();$('saved-recovery').hidden=!keys.length;
 $('saved-recovery-list').replaceChildren(...keys.map((key,i)=>button('下載備份 '+(i+1)+' · '+key.slice(RECOVERY_PREFIX.length,RECOVERY_PREFIX.length+10),()=>{
  try{const raw=localStorage.getItem(key);if(raw!==null)downloadRaw(raw);}catch{notice('未能讀取備份。原有資料未改動。',true);}
 })));
}
function downloadRaw(raw){
 let bytes=raw,ext='txt';
 try{const parsed=JSON.parse(raw);if(parsed&&typeof parsed==='object'&&!Array.isArray(parsed)){bytes=JSON.stringify({format:'anker-portfolio-draft-v1',...parsed},null,2);ext='json';}}catch{}
 const url=URL.createObjectURL(new Blob([bytes],{type:ext==='json'?'application/json':'text/plain'})),link=node('a');
 link.href=url;link.download='anker-portfolio-draft-'+new Date().toISOString().slice(0,10)+'.'+ext;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
}
function download(){downloadRaw(stale&&conflictSnapshot!==null?conflictSnapshot:JSON.stringify({baseline:canonical(published),draft,savedAt:new Date().toISOString()}));}
async function startFromPublished(){
 if(!ready||busy||!await ask('會先喺呢個瀏覽器備份舊草稿，再用正式版本繼續編輯。唔會改公開網站，亦唔會刪除待上載相片。繼續？'))return;
 busy=true;updateToolbar();
 try{
  const data=await readPublished();
  const old=localStorage.getItem(DRAFT_KEY),stamp=new Date().toISOString();
  const inMemory=stale?conflictSnapshot:JSON.stringify({baseline:canonical(published),draft});
  const copies=new Set([old,inMemory].filter(value=>value!==null));
  try{const a=JSON.parse(old),b=JSON.parse(inMemory);if(a?.baseline===b?.baseline&&canonical(a?.draft)===canonical(b?.draft))copies.delete(inMemory===old?null:inMemory);}catch{}
  let n=0;
  for(const raw of copies)localStorage.setItem(RECOVERY_PREFIX+stamp+'-'+crypto.randomUUID()+'-'+(++n),raw);
  if(localStorage.getItem(DRAFT_KEY)!==old)throw Error('另一個分頁啱啱儲存咗草稿；未取代你原有資料。請重開後台再試。');
  localStorage.setItem(DRAFT_KEY,JSON.stringify({baseline:canonical(data.content),draft:data.content,savedAt:stamp}));
  entries=data.entries;published=data.content;draft=clone(published);stale=false;conflictSnapshot=null;storageOK=true;undo=[];redo=[];publisher.disconnect();
  if(!projectById(selected))selected=currentEntries()[0]?.id||'';
  renderView();showSavedRecovery();
  notice('舊草稿已備份。你而家可以繼續編輯；正式網站未改動。');
 }catch(error){notice('未能轉用正式版本，舊草稿仍保留。'+error.message,true);mobileFeedback('未能繼續，舊草稿仍保留。',true);}
 finally{busy=false;updateToolbar();}
}
async function readPublished(){
 const [data,latest]=await Promise.all([readPublishedContent(SITE,{onStatus:copy=>{if(!ready)$('draft-status').textContent=copy;}}),publisher.latest().catch(()=>null)]);
 if(latest){validateContent(latest, data.entries);data.content=latest;}return data;
}
async function initialize(){
 try{const data=await readPublished();try{await ownerUploads.restore();}catch{notice('待上載相片未能讀取，原有資料保留。請用一般瀏覽模式重新載入。',true);}entries=data.entries;published=data.content;draft=clone(published);let saved=null,raw=null;try{raw=localStorage.getItem(DRAFT_KEY);saved=JSON.parse(raw||'null');}catch{setConflict('invalid',raw);}
  if(saved?.draft)try{const restored=restoreOwnerDraft(saved,published,entries);draft=restored.draft;if(restored.state==='incomplete'){
   try{validateContent(draft,entries);}catch(error){notice('已保留未填完嘅草稿。預覽或發佈前請修正：'+error.message,true);}
  }else if(restored.state==='purged'){save();notice('已同步確認嘅永久刪除；其他未發佈草稿修改保留。');}else if(restored.state==='merged'){save();notice('已同步最新提交，並保留你未發佈嘅草稿修改。');}else if(restored.state==='refreshed'){save();notice('已讀取最新正式內容；原有草稿冇未發佈改動。');}else if(restored.state==='conflict'){setConflict('published',raw);}else if(restored.state==='restored')notice('已還原你上次喺呢個瀏覽器未發佈嘅草稿。');}catch{setConflict('invalid',raw);}
  showSavedRecovery();ready=true;if(location.search.includes('cinema=03'))$('project-filter').value='c3';selected=currentEntries().find(p=>p.cinema===$('project-filter').value)?.id||currentEntries()[0]?.id||'';renderView();$('office').dataset.loadState='ready';dispatchEvent(new Event('anker-admin-ready'));let pending=null;try{pending=JSON.parse(localStorage.getItem(PENDING_KEY)||'null');}catch{}if(pending?.sha)void monitorDeployment(pending);
 }catch(error){loadError=true;updateToolbar();notice(error.message,true);$('draft-status').textContent='網站內容未能載入';$('office').dataset.loadState='error';$('office').setAttribute('aria-busy','false');dispatchEvent(new CustomEvent('anker-admin-error',{detail:error.message+'。原有草稿仍保留。'}));}
}
async function review(){
 try{
  if(busy||stale||!ready||$('connect-dialog').open||$('review-dialog').open)return;
  assertDraft();
  let changes=changeSummary(published,draft,entries);
  if(!changes.length){
   notice('未有待發佈改動。');
   mobileFeedback('未有待發佈改動。');
   return;
  }
  if(!publisher.connected()&&!await requireGitHub())return;
  assertDraft();changes=changeSummary(published,draft,entries);
  if(!changes.length)return;
  $('review-list').replaceChildren(...changes.map(copy=>node('li','',copy)));
  $('publish-error').hidden=true;$('review-dialog').showModal();
 }catch(error){notice(error.message,true);mobileFeedback(error.message,true);}
}
$('review-dialog').addEventListener('cancel',event=>{if(busy)event.preventDefault();});
async function publish(){
 if(busy||!$('review-dialog').open)return;
 try{assertDraft();const snapshot=clone(draft);snapshot.revision=crypto.randomUUID();snapshot.updatedAt=new Date().toISOString();busy=true;updateToolbar();$('publish-confirm').disabled=true;$('publish-error').hidden=true;
  const sources=pendingDeletionSources(published,snapshot);
  const removed=(snapshot.deletedProjects||[]).filter(id=>!published.deletedProjects?.includes(id));
  if(sources.length||removed.length){
   const impact=[];
   if(removed.length)impact.push('由正式網站移除 '+removed.length+' 個作品');
   if(sources.length)impact.push('永久刪除 '+sources.length+' 個素材原檔，發佈後無法喺後台復原');
   if(!await ask('今次發佈會'+impact.join('，並')+'。取消會保留草稿。','確認刪除並發佈','取消','刪除警告'))return;
   assertDraft();
  }
  const pending={...await publisher.publish(snapshot,published,{entries,uploads:ownerUploads.referenced(snapshot),onProgress:progress=>{uploadProgress('正在上載 '+progress.completed+' / '+progress.total+' 個素材檔案 · '+progress.name);$('draft-status').textContent='正在上載素材 '+progress.completed+' / '+progress.total+'…';}}),sources,kind:sources.length?'purge':'publish'};published=clone(snapshot);draft=clone(snapshot);undo=[];redo=[];save();try{localStorage.setItem(PENDING_KEY,JSON.stringify(pending));}catch{}$('review-dialog').close();renderList();notice('已提交 GitHub，正式網站正等待部署。你可以繼續編輯下一份草稿。');void monitorDeployment(pending);
 }catch(error){$('publish-error').textContent=error.message;$('publish-error').hidden=false;notice(error.message,true);}finally{
  busy=false;
  $('upload-status').hidden=true;
  $('publish-confirm').disabled=false;
  updateToolbar();
 }
}
async function monitorDeployment(pending){
 const run=++monitorId,start=Date.now(),status=$('deployment');status.hidden=false;let lastUrl=pending.url;
 const show=(copy,url,retry=false)=>{status.replaceChildren(document.createTextNode(copy+' '));if(url){const link=node('a','','查看發佈記錄');link.href=url;link.target='_blank';link.rel='noopener noreferrer';status.append(link);}if(retry)status.append(button('重新檢查狀態',()=>void monitorDeployment(pending)));};
 while(run===monitorId&&Date.now()-start<15*60*1000){
  try{
   const live=await readSiteJson(new URL('content.json?revision='+encodeURIComponent(pending.revision)+'&check='+Date.now(),SITE),{attempts:1});
   const receipt=live.revision===pending.revision&&pending.sources?.length?await readSiteJson(new URL('storage-cleanup.json?revision='+encodeURIComponent(pending.revision),SITE),{attempts:1}):null;
   if(run!==monitorId)return;
   if(publicationIsLive(pending,live,receipt)){
    await ownerUploads.forget(pending.uploadedSources||[]);show('正式網站已更新。你可以繼續編輯下一批草稿。',lastUrl);
    const link=node('a','','開啟正式網站');link.href=new URL('?v='+encodeURIComponent(pending.revision),SITE).href;link.target='_blank';link.rel='noopener';status.append(document.createTextNode(' · '),link);
    try{const stored=JSON.parse(localStorage.getItem(PENDING_KEY)||'null');if(stored?.sha===pending.sha)localStorage.removeItem(PENDING_KEY);}catch{}return;
   }
   const state=await publisher.deployment(pending.sha);if(run!==monitorId)return;if(state?.url)lastUrl=state.url;
   if(state?.status==='completed'&&state.conclusion!=='success'){
    show('內容已儲存，但網站發佈失敗。公開網站仍是上一版；唔需要重新輸入或下載備份，可以繼續編輯草稿。',lastUrl,true);return;
   }
   const minutes=Math.floor((Date.now()-start)/60000);
   show((state?.conclusion==='success'?'網站已建置，等候上線確認。':state?'已提交，網站正排隊或更新中。':'已提交，等候網站開始更新。')+(minutes?' 已等候 '+minutes+' 分鐘。':'')+' 唔使停喺呢度，可以繼續編輯其他 Project。',lastUrl);
  }catch(error){show('暫時未能查詢發佈進度；已提交嘅內容仍保留。可以繼續編輯，稍後再查。',lastUrl,true);return;}
  await new Promise(resolve=>setTimeout(resolve,12000));
 }
 if(run===monitorId)show('內容已提交，暫時未確認網站更新。可以繼續編輯草稿，唔需要重複提交。',lastUrl,true);
}

$('connect-open').addEventListener('click',()=>{$('connect-error').hidden=true;$('connect-dialog').showModal();});
$('connect-submit').addEventListener('click',async()=>{$('connect-submit').disabled=true;$('connect-error').hidden=true;try{await publisher.connect($('github-token').value,published);const resume=connectResolve;connectResolve=null;$('connect-dialog').close();if(resume)resume(true);else notice('GitHub 已連接。完成預覽後，撳「檢查並發佈」。');updateToolbar();}catch(error){$('connect-error').textContent=error.message;$('connect-error').hidden=false;}finally{$('github-token').value='';$('connect-submit').disabled=false;updateToolbar();}});
$('disconnect').addEventListener('click',()=>{publisher.disconnect();$('github-token').value='';$('connect-dialog').close();updateToolbar();notice('已斷開 GitHub；草稿仍保留。');});
for(const close of document.querySelectorAll('[data-close]'))close.addEventListener('click',()=>$(close.dataset.close).close());
$('connect-dialog').addEventListener('close',()=>{$('github-token').value='';if(connectResolve){const resolve=connectResolve;connectResolve=null;resolve(false);}});
$('comparisons-tab').onclick=()=>{view='comparisons';renderView()};
function renderComparisons(){
 const projects=currentEntries().filter(p=>!p.hidden&&['c1','c2'].includes(p.cinema));
 const options=projects.map(p=>[p.id,p.title]);
 const rows=draft.comparisons??defaultComparisons(currentEntries(),mediaForEditor);
 const change=fn=>mutate(()=>{draft.comparisons??=clone(rows);fn(draft.comparisons)});
 const head=titleBlock('左右對照','揀作品，再上傳兩張相。訪客可以左右拉，或者撳圖打開作品。');
 const add=button('新增對照',()=>change(items=>items.push({target:projects[0].id,before:'',after:''})));
 add.disabled=!projects.length;head.append(add);
 rows.forEach((row,i)=>{
  const card=node('section','poster-edit-row');
  field(card,'作品名稱',row.target,id=>change(items=>items[i].target=id),{options});
  for(const key of ['before','after']){
   const label=node('label','',key==='before'?'Before · 之前':'After · 之後');
   if(row[key]){const img=node('img');img.src=ownerUploads.resolve(row[key]);img.alt=label.textContent;img.width=96;img.loading='lazy';label.append(img)}
   const input=node('input');input.type='file';input.accept='image/*';
   input.onchange=async()=>{
    const file=input.files[0];if(!file||busy||stale)return;
    busy=true;staging=true;updateToolbar();
    try{const record=await preparePhotoUpload(file,row.target);await ownerUploads.put(record);
     if(stale)throw Error('請重開後台再揀相。');
     busy=false;change(items=>items[i][key]=record.src);
     if(storageOK)notice((key==='before'?'Before':'After')+' 圖片已加入草稿。撳「發佈」後先會更新正式網站。');
    }catch(error){notice(error.message,true)}finally{busy=false;staging=false;updateToolbar();input.value=''}
   };
   label.append(input);card.append(label)
  }
  if(row.before && row.after){
   const preview=node('div');Object.assign(preview.style,{position:'relative',aspectRatio:'16/9',overflow:'hidden'});
   const images={};
   for(const key of ['after','before']){
    const layer=node('div');Object.assign(layer.style,{position:'absolute',inset:'0',overflow:'hidden'});
    if(key==='before')layer.style.clipPath='inset(0 50% 0 0)';
    const image=node('img');image.alt=key;image.src=ownerUploads.resolve(row[key]);frameComparison(image,row[key+'Frame']);images[key]=image;layer.append(image);preview.append(layer)
   }
   card.append(preview);
   for(const key of ['before','after']){
    const frame={...(row[key+'Frame']||{})};
    for(const [axis,title,min,max,step] of [['zoom','縮放',1,3,.01],['x','左右',0,100,1],['y','上下',0,100,1]]){
     const label=node('label','',key+' · '+title),slider=node('input');slider.type='range';slider.min=min;slider.max=max;slider.step=step;slider.value=frame[axis]??(axis==='zoom'?1:50);
     slider.oninput=()=>{frame[axis]=Number(slider.value);frameComparison(images[key],frame)};
     slider.onchange=()=>change(items=>items[i][key+'Frame']={...frame});
     label.append(slider);card.append(label)
    }
   }
  }
  card.append(button('移除對照',()=>change(items=>items.splice(i,1))));$('editor').append(card)
 });
}
$('posters-tab').onclick=()=>{view='posters';renderView()};
function renderPosters(){
 const items=draft.posters??defaultPosters;
 const targets=[['originals','The Originals'],...currentEntries().filter(p=>!p.hidden).map(p=>[p.id,p.title])];
 const head=titleBlock('海報牆','拖動手柄或用上下移按鈕排列。每張海報都有自己嘅燈箱。');
 function change(fn,options){mutate(()=>{draft.posters??=clone(defaultPosters);fn(draft.posters)},options)}
 head.append(button('新增海報',()=>change(rows=>rows.push({title:'新海報',image:'',status:'upcoming',target:'originals'}))));
 const strip=node('div','poster-order-strip');
 $('editor').append(strip);
 let dragged=null;
 items.forEach((item,index)=>{
  const chip=node('button','',item.title);chip.type='button';chip.draggable=true;
  chip.onclick=()=>document.querySelectorAll('.poster-edit-row')[index]?.scrollIntoView({block:'start'});
  chip.ondragstart=event=>{dragged=index;event.dataTransfer.setData('text/plain',String(index))};
  chip.ondragend=()=>{dragged=null};
  chip.ondragover=event=>event.preventDefault();
  chip.ondrop=event=>{
   event.preventDefault();const from=dragged;dragged=null;
   if(from!==null&&from!==index)change(rows=>rows.splice(index,0,rows.splice(from,1)[0]))
  };
  strip.append(chip)
 });
 items.forEach((poster,i)=>{
  const row=node('section','poster-edit-row'),handle=node('span','','拖動排序');handle.draggable=true;
  const move=to=>change(rows=>rows.splice(to,0,rows.splice(i,1)[0]));
  handle.ondragstart=e=>{dragged=i;e.dataTransfer.setData('text/plain',String(i))};
  handle.ondragend=()=>{dragged=null};
  row.ondragover=e=>{if(dragged!==null)e.preventDefault()};
  row.ondrop=e=>{e.preventDefault();if(dragged===null||dragged===i)return;const from=dragged;dragged=null;change(rows=>rows.splice(i,0,rows.splice(from,1)[0]))};
  const up=button('上移',()=>move(i-1)),down=button('下移',()=>move(i+1));up.disabled=!i;down.disabled=i===items.length-1;
  row.append(handle,up,down,button('移除海報',()=>change(rows=>rows.splice(i,1))));
  const set=key=>value=>change(rows=>{rows[i][key]=value},{render:false,list:false});
  field(row,'海報名稱',poster.title,value=>{set('title')(value);strip.children[i].textContent=value;});field(row,'海報圖片網址',poster.image,set('image'));
  field(row,'燈牌',poster.status,set('status'),{options:[['encore','經典重溫'],['showing','正在上映'],['upcoming','即將上映']]});
  const available=targets.some(([id])=>id===poster.target);
  const options=available?targets:[[poster.target,'作品已隱藏或移除，請重新選擇'],...targets];
  field(row,'連結作品',poster.target,set('target'),{options});
  const mark=node('input');mark.type='checkbox';mark.checked=!!poster.wordmark;mark.onchange=()=>set('wordmark')(mark.checked);const label=node('label','','顯示 Routinu 字標 ');label.append(mark);row.append(label);
  $('editor').append(row)
 });
}
$('library-tab').addEventListener('click',()=>{view='library';renderView();});
$('projects-tab').addEventListener('click',()=>{view='projects';renderView();});$('profile-tab').addEventListener('click',()=>{view='profile';renderView();});
$('project-search').addEventListener('input',renderList);$('project-filter').addEventListener('change',renderList);$('add-project').addEventListener('click',addProject);
function restoreHistory(source,destination){
 if(!source.length||busy||stale)return;
 destination.push(clone(draft));
 draft=source.pop();
 notice('');
 save();
 renderView();
}
$('undo').addEventListener('click',()=>restoreHistory(undo,redo));
$('redo').addEventListener('click',()=>restoreHistory(redo,undo));
$('export-draft').addEventListener('click',download);$('import-draft').addEventListener('click',()=>$('draft-file').click());
$('draft-file').addEventListener('change',async()=>{try{const file=$('draft-file').files[0];if(!file)return;if(file.size>6000000)throw Error('草稿備份檔案太大');const imported=JSON.parse(await file.text());if(imported.format!=='anker-portfolio-draft-v1')throw Error('唔係本網站嘅草稿備份');validateEditorDraft(imported.draft,entries);assertNoDeletedMediaRestore(published,imported.draft);if(imported.baseline!==canonical(published))throw Error('呢份備份係較舊正式版本嘅草稿，請先核對版本，避免覆蓋較新內容');if(await ask('匯入備份會取代目前草稿。繼續？')){mutate(()=>draft=clone(imported.draft));renderView();notice('已匯入草稿備份，未發佈。');}}catch(error){notice(error.message,true);}finally{$('draft-file').value='';}});
$('leave-editor').addEventListener('click',async()=>{
 if(!ready||busy||stale)return;
 if(canonical(draft)!==canonical(published)){
  if(!await ask('保留今次修改，下次喺呢個瀏覽器繼續？','保留草稿並離開','繼續編輯'))return;
  if(stale||busy)return;
  save();
  if(!storageOK)return;
 }
 location.assign('../');
});
addEventListener('beforeunload',event=>{if(ready&&(staging||!storageOK)){event.preventDefault();event.returnValue='';}});
$('reload-published').addEventListener('click',startFromPublished);
$('resume-published').addEventListener('click',startFromPublished);
$('download-stale').addEventListener('click',download);
$('mobile-projects').addEventListener('click',()=>{if(view!=='projects'){view='projects';renderView();}$('section-tabs').scrollIntoView({block:'start'});$('section-tabs').focus({preventScroll:true});});
$('mobile-save').addEventListener('click',preview);
$('mobile-publish').addEventListener('click',review);
$('preview').addEventListener('click',preview);$('review-preview').addEventListener('click',preview);$('publish-open').addEventListener('click',review);$('publish-confirm').addEventListener('click',()=>void publish());
addEventListener('storage',event=>{if(event.key!==DRAFT_KEY||!ready||(busy&&!staging))return;try{const incoming=JSON.parse(event.newValue||'null');if(incoming?.baseline===canonical(published)&&canonical(incoming.draft)===canonical(draft))return;}catch{}setConflict('other-tab');updateToolbar();});
addEventListener('pagehide',()=>{publisher.disconnect();ownerUploads.release();});
addEventListener('pageshow',event=>{if(event.persisted)location.reload();});
updateToolbar();void initialize();

return {};
})();
}catch(error){console.error("Owner editor startup failed",error);dispatchEvent(new CustomEvent("anker-admin-error",{detail:"後台程式未能啟動，請重新載入。原有草稿仍保留。"}));}
})();
