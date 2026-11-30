import test from 'node:test';
import assert from 'node:assert/strict';
import {prepareVideoUpload,videoFileKind,MAX_VIDEO_BYTES} from '../site/video-upload.mjs';
import {uploadedRepoPath,uploadedMediaUrl,uploadedVideoPlaybackPath,uploadedDeletionPaths} from '../site/upload-paths.mjs';
import {videoPlaybackSource} from '../site/video-delivery.mjs';
import {emptyContent,validateContent} from '../site/content-model.mjs';
import {permanentlyRemoveMedia} from '../site/media-purge.mjs';
import {planMediaPurge} from '../scripts/media-purge-plan.mjs';
const file=new Blob([new Uint8Array([0,0,0,24]),'ftypisom0000000000000000'],{type:'video/mp4'});
Object.defineProperty(file,'name',{value:'Launch film.mp4'});
test('local MP4 retains its original bytes and stores a separate poster for draft preview',async()=>{
 const record=await prepareVideoUpload(file,'project',{id:()=> 'test-video',decode:async()=>({width:1920,height:1080,thumbnail:new Blob(['poster'])})});
 assert.equal(record.blob,file);assert.equal(record.media.type,'video');assert.equal(record.media.poster,uploadedMediaUrl(record.thumbnailPath));assert.equal(uploadedRepoPath(record.src),record.path);
 const content=emptyContent();content.library={items:[record.media],removed:[]};validateContent(content);
 assert.equal(videoPlaybackSource(record.src,'https://example.test/portfolio/'),'https://example.test/portfolio/assets/uploaded-video-v1/project/test-video.mp4');
 assert.equal(videoPlaybackSource('blob:local-preview','https://example.test/'),'blob:local-preview');
 assert.equal(uploadedVideoPlaybackPath(record.src+'?bad=1'),null);
});
test('invalid, empty and oversized video files reject before decoding or saving',async()=>{
 const decode=()=>{throw Error('should not decode');};
 await assert.rejects(()=>prepareVideoUpload({size:MAX_VIDEO_BYTES+1},'project',{decode}),/50 MB/);
 await assert.rejects(()=>prepareVideoUpload(new Blob([]),'project',{decode}),/50 MB/);
 await assert.rejects(()=>prepareVideoUpload(file,'../escape',{decode}),/Project/);
 assert.throws(()=>videoFileKind(new TextEncoder().encode('<html>not video')),/MP4/);
 assert.throws(()=>videoFileKind(new Uint8Array([0,0,0,24,...new TextEncoder().encode('ftypavif')])) ,/MP4/);
});
test('video deletion removes its original, poster, published playback and encoding cache only',async()=>{
 const record=await prepareVideoUpload(file,'project',{id:()=> 'test-video',decode:async()=>({width:1920,height:1080,thumbnail:new Blob(['poster'])})});
 const before=emptyContent();before.library={items:[record.media],removed:[]};const after=permanentlyRemoveMedia(before,[record.src]);
 assert.deepEqual(uploadedDeletionPaths(before,after),[record.path,record.thumbnailPath]);
 const plan=planMediaPurge({content:after,catalogue:{entries:[]},manifest:{videos:[]},checksums:{files:[]}});
 assert.ok(plan.files.includes('assets/uploaded-video-v1/project/test-video.mp4'));
 assert.ok(plan.cacheFiles.includes('web-v1/owner-uploads/project/test-video.mp4'));assert.equal(plan.films.length,0);
});
