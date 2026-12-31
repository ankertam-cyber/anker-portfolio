import {filmChannels,filmChannel} from './film-channels.mjs';
import {frameComparison} from './compare-frame.mjs';
import {defaultComparisons} from './comparison-defaults.mjs';
import {defaultPosters} from './poster-defaults.mjs';
import {normalizeDriveVideoInput,isDriveVideo} from './drive-video.mjs';
import {prepareVideoUpload} from './video-upload.mjs';
import {resetProjectEdits,linkedPosters,changedProjectIds,pendingDeletionSources,publicationIsLive} from './admin-workflow.mjs';
import {validateEditorDraft,restoreOwnerDraft,ownerDraftStatus} from './admin-draft-state.mjs';
import {readPublishedContent,readSiteJson} from './admin-data.mjs';
import {mountPhotoDuplicateManager} from './photo-duplicate-manager.mjs?v=duplicates2';
import {mountAdminVideoPreview} from './admin-video-preview.mjs?v=video2';
import {mountMediaManager} from './media-manager.mjs?v=video1';
import {rememberLibrary,removeProjectMedia,removeLibraryMedia,restoreLibraryMedia,selectionDescription,createLongPress} from './media-actions.mjs';
import {DRAFT_KEY,PROFILE_DEFAULTS,emptyContent,clone,canonical,validateContent,applyContent,editableEntries,mediaForEditor,orderedMedia,mediaRank,normalizeVimeoInput,normalizeStory,safeMediaUrl,changeSummary,libraryInventory,normalizeMedia} from './content-model.mjs?v=bulk1';
import {projectStoryFor} from './project-stories.mjs';
import {createGitHubPublisher} from './github-publisher.mjs';
import {permanentlyRemoveMedia,assertNoDeletedMediaRestore} from './media-purge.mjs';
import {ownerUploads,uploadedImageSource} from './upload-store.mjs';
import {preparePhotoUpload} from './photo-upload.mjs';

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
