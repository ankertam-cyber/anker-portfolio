import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeDriveVideoInput,isDriveVideo,mountDriveVideo} from '../site/drive-video.mjs';
import {emptyContent,validateContent} from '../site/content-model.mjs';
test('Drive share URLs normalize to the same embedded film while preserving its resource key',()=>{
 const id='16w-Jm6n7sb3ktxj9mfci2HjOAukiKsVW';
 assert.equal(normalizeDriveVideoInput('https://drive.google.com/file/d/'+id+'/view?usp=sharing'),'https://drive.google.com/file/d/'+id+'/preview');
 const draft=emptyContent();draft.additions.push({id:'owner-drive-project',title:'Drive project',media:[{type:'video',mediaKind:'video',src:normalizeDriveVideoInput('https://drive.google.com/file/d/'+id+'/view')}]});validateContent(draft);
 assert.equal(normalizeDriveVideoInput('https://drive.google.com/open?id='+id+'&resourcekey=0-key'),'https://drive.google.com/file/d/'+id+'/preview?resourcekey=0-key');
 for(const src of ['https://drive.google.com.evil.test/file/d/'+id+'/view','http://drive.google.com/file/d/'+id+'/view','https://user:pass@drive.google.com/file/d/'+id+'/view','https://drive.google.com/drive/folders/'+id,'https://example.com/a.mp4'])assert.equal(isDriveVideo(src),false);
});
test('switching and closing a Drive preview detaches its iframe to stop playback',()=>{
 const frames=[],slot={hidden:true,append(frame){frames.push(frame);}},document={createElement:()=>({style:{},removeAttribute(name){delete this[name];},remove(){this.removed=true;}})};
 const player=mountDriveVideo(slot,{document}),src='https://drive.google.com/file/d/1234567890abcdef/view';player.open(src,'Film');assert.equal(frames[0].src,normalizeDriveVideoInput(src));assert.equal(slot.hidden,false);
 player.open(src,'Film again');assert.equal(frames[0].removed,true);assert.equal(frames[0].src,undefined);player.close();assert.equal(frames[1].removed,true);player.close();
});
