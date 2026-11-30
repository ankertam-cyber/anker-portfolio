import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {spawnSync,execFileSync} from 'node:child_process';
import {inspectWebVideo} from '../scripts/web-video.mjs';
import {prepareUploadedVideo} from '../scripts/uploaded-video.mjs';
const ffmpeg=process.env.FFMPEG_PATH||'ffmpeg';
test('uploaded MP4 gets a verified fast-start H.264 browser copy, reuses cache, and preserves the original',{skip:spawnSync(ffmpeg,['-version'],{windowsHide:true}).error?.code==='ENOENT'},async()=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'anker-video-test-'));
 try{
  const source=path.join(root,'input.mp4'),output=path.join(root,'site'),cache=path.join(root,'cache');
  execFileSync(ffmpeg,['-hide_banner','-loglevel','error','-f','lavfi','-i','testsrc=size=160x90:rate=12','-t','1','-pix_fmt','yuv420p','-c:v','mpeg4',source],{windowsHide:true});
  const original=await fs.readFile(source),relative='project/video-fixture.mp4';
  const destination=await prepareUploadedVideo(source,{output,cache,relative,ffmpeg});assert.equal(inspectWebVideo(await fs.readFile(destination)).videoCodec,'h264');assert.deepEqual(await fs.readFile(source),original);
  const cached=path.join(cache,'web-v1/owner-uploads',relative),stamp=(await fs.stat(cached)).mtimeMs;
  await prepareUploadedVideo(source,{output,cache,relative,ffmpeg:'must-not-run'});assert.equal((await fs.stat(cached)).mtimeMs,stamp);
  await assert.rejects(()=>prepareUploadedVideo(source,{output,cache,relative:'../escape.mp4',ffmpeg}),/Unsafe/);
 }finally{await fs.rm(root,{recursive:true,force:true});}
});
