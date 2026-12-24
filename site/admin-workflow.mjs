import {clone,canonical,validateContent,editableEntries} from './content-model.mjs';
import {assertNoDeletedMediaRestore,permanentlyRemoveMedia} from './media-purge.mjs';

// Merge independent edits; arrays and edits to the same field require review.
export function mergeIndependentDraft(baseline,remote,local,entries){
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

export function changedProjectIds(entries,before,after){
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

export function pendingDeletionSources(before,after){
 const old=new Set(before.library?.purged||[]);return (after.library?.purged||[]).filter(src=>!old.has(src));
}

// Check the live receipt before an old workflow run: a later repair deployment
// can publish the same content revision even when the original run failed.
export function publicationIsLive(pending,live,receipt){
 if(live?.revision!==pending.revision)return false;
 if(!pending.sources?.length)return true;
 return Boolean(receipt?.completed&&receipt.revision===live.revision&&pending.sources.every(src=>receipt.purged?.includes(src)));
}

// Keep saved overrides and any global media deletions while resetting one project.
export function resetProjectEdits(draft,published,id){
 const saved=published.overrides[id];
 if(!saved){
  delete draft.overrides[id];
  return;
 }
 const purged=draft.library?.purged||[];
 const source=purged.length?permanentlyRemoveMedia(published,purged):published;
 draft.overrides[id]=clone(source.overrides[id]);
}

export function linkedPosters(doc,id){
 return (doc.posters||[]).filter(poster=>poster.target===id);
}
