import test from 'node:test';
import assert from 'node:assert/strict';
import {emptyContent,clone,canonical} from '../site/content-model.mjs';
import {restoreOwnerDraft} from '../site/admin-draft-state.mjs';
import {changedProjectIds,pendingDeletionSources,publicationIsLive} from '../site/admin-workflow.mjs';
import {permanentlyRemoveMedia} from '../site/media-purge.mjs';
import {pruneFingerprints} from '../scripts/prune-fingerprints.mjs';
const entries=['one','two'].map(id=>({id,title:id,publicationStatus:'published',images:['assets/'+id+'.jpg'],videos:[],graphics:[],imageInfo:{}}));

test('independent project edits merge without backups; same-field conflicts retain the local draft',()=>{
 const base=emptyContent(),remote=clone(base),local=clone(base);remote.overrides.one={title:'Published name'};local.overrides.two={title:'Local name'};
 const saved={draft:local,baseline:canonical(base)},result=restoreOwnerDraft(saved,remote,entries);
 assert.equal(result.state,'merged');assert.equal(result.draft.overrides.one.title,'Published name');assert.equal(result.draft.overrides.two.title,'Local name');
 local.overrides.one={title:'Conflicting name'};const conflict=restoreOwnerDraft(saved,remote,entries);assert.equal(conflict.state,'conflict');assert.deepEqual(conflict.draft,local);
});
test('multiple saved project drafts stay distinct and batch deletion leaves submitted data intact',()=>{
 const published=emptyContent(),draft=clone(published);draft.overrides.one={title:'Edit 1'};draft.overrides.two={title:'Edit 2'};
 assert.deepEqual(changedProjectIds(entries,published,draft),['one','two']);
 const staged=permanentlyRemoveMedia(draft,['assets/one.jpg']);assert.deepEqual(pendingDeletionSources(published,staged),['assets/one.jpg']);assert.equal(published.library?.purged?.length||0,0);
 assert.deepEqual(pendingDeletionSources(published,draft),[]); // undo returns the pre-deletion draft
 const reloaded=restoreOwnerDraft({draft:staged,baseline:canonical(published)},published,entries);assert.deepEqual(reloaded.draft,staged);
});
test('a later repair can complete an old failed publication, but deletion requires its receipt',()=>{
 const pending={revision:'saved-revision',sources:['assets/one.jpg']},live={revision:'saved-revision'};
 assert.equal(publicationIsLive(pending,live,null),false);
 assert.equal(publicationIsLive(pending,live,{completed:true,revision:'old',purged:pending.sources}),false);
 assert.equal(publicationIsLive(pending,live,{completed:true,revision:live.revision,purged:pending.sources}),true);
 assert.equal(publicationIsLive({revision:live.revision},live,null),true);
 assert.equal(publicationIsLive({revision:'other'},live,null),false);
});
test('fingerprint validation omits confirmed deleted files, retaining every active file for checksum verification',()=>{
 const src='https://ankertam-cyber.github.io/anker-portfolio/media-uploads/o5/deleted.jpg';
 const index={version:1,records:{[src]:{sha256:'deleted'},'assets/keep.jpg':{sha256:'keep'}}};
 assert.deepEqual(pruneFingerprints(index,{library:{purged:[src]}}).records,{'assets/keep.jpg':{sha256:'keep'}});
 assert.equal(Object.keys(index.records).length,2);assert.deepEqual(pruneFingerprints(index,emptyContent()),index);
});
