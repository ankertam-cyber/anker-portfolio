import {mergeIndependentDraft} from './admin-workflow.mjs';
import {clone,canonical,validateContent} from './content-model.mjs';
import {rebaseLibraryCleanup} from './draft-rebase.mjs';
import {rebasePermanentDeletion} from './media-purge.mjs';

// Autosave can run between keystrokes. Only relax unfinished text fields in
// the editor. Preview and publication always validate the original document.
export function validateEditorDraft(doc,entries){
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

export function restoreOwnerDraft(saved,published,entries){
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

export function ownerDraftStatus({ready,busy,stale,changed,storageOK=true,loadError=false}){
 if(!ready)return loadError?'網站內容未能載入':'正在讀取網站內容…';
 if(!storageOK)return '瀏覽器無法儲存草稿，請下載備份';
 if(stale)return '內容已讀取 · 草稿版本需核對';
 if(busy)return '正在提交 GitHub…';
 return changed?'草稿已自動儲存 · 尚未發佈':'內容與已提交版本一致';
}
