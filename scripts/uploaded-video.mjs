import fs from 'node:fs/promises';
import {createReadStream} from 'node:fs';
import {createHash} from 'node:crypto';
import {spawn} from 'node:child_process';
import path from 'node:path';
import {inspectWebVideo} from './web-video.mjs';
async function hash(file){const h=createHash('sha256');for await(const chunk of createReadStream(file))h.update(chunk);return h.digest('hex');}
function run(executable,args){return new Promise((resolve,reject)=>{let errors='';const child=spawn(executable,args,{stdio:['ignore','ignore','pipe'],timeout:900000,windowsHide:true});child.stderr.on('data',data=>{errors=(errors+data).slice(-4000);});child.on('error',reject);child.on('close',code=>code===0?resolve():reject(Error('Playback encoding failed: '+errors)));});}
const encodingOptions=(compact=false)=>['-map','0:v:0','-map','0:a?','-sn','-dn','-vf',"scale=w='min(1280,iw)':h='min(1280,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2,setsar=1,fps=30",'-c:v','libx264','-preset','fast','-crf',compact?'28':'25','-maxrate',compact?'650k':'1000k','-bufsize',compact?'1300k':'2000k','-profile:v','main','-level:v','4.0','-pix_fmt','yuv420p','-tag:v','avc1','-g','60','-threads','2','-c:a','aac','-b:a','96k','-ac','2','-ar','48000','-movflags','+faststart','-map_metadata','-1'];

export async function prepareUploadedVideo(source,{output,cache,relative,ffmpeg=process.env.FFMPEG_PATH||'ffmpeg'}={}){
 if(!/^[A-Za-z0-9_-]{1,90}\/[A-Za-z0-9_-]{5,120}\.mp4$/.test(relative))throw Error('Unsafe uploaded video path');
 const target=path.join(cache,'web-v1','owner-uploads',relative),receipt=target+'.json',sourceSha256=await hash(source);let valid=false;
 try{const record=JSON.parse(await fs.readFile(receipt,'utf8'));valid=record.sourceSha256===sourceSha256&&record.sha256===await hash(target);if(valid)inspectWebVideo(await fs.readFile(target));}catch{}
 if(!valid){await fs.mkdir(path.dirname(target),{recursive:true});const partial=target+'.partial.mp4';await run(ffmpeg,['-hide_banner','-loglevel','error','-nostdin','-y','-i',source,...encodingOptions(false),partial]);inspectWebVideo(await fs.readFile(partial));await fs.rename(partial,target);await fs.writeFile(receipt,JSON.stringify({sourceSha256,sha256:await hash(target)}));}
 const destination=path.join(output,'assets/uploaded-video-v1',relative);await fs.mkdir(path.dirname(destination),{recursive:true});await fs.copyFile(target,destination);return destination;
}
