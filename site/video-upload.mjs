import {uploadedMediaUrl} from './upload-paths.mjs';
export const MAX_VIDEO_BYTES=50*1024*1024;
export function videoFileKind(bytes){
 const ascii=String.fromCharCode(...bytes.slice(4,12));
 if(ascii.startsWith('ftyp')&&!/avif|avis|heic|heif/.test(ascii))return {ext:'mp4',mime:'video/mp4'};
 throw Error('請選擇 MP4 影片；MOV 或其他格式請先匯出成 MP4（H.264）。');
}
export async function decodeVideo(blob,{document:doc=globalThis.document,URL:urls=globalThis.URL}={}){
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
export async function prepareVideoUpload(file,projectId,{id=()=>crypto.randomUUID(),decode=decodeVideo}={}){
 if(!/^[A-Za-z0-9_-]{1,90}$/.test(projectId))throw Error('請先選擇或建立 Project');
 if(!file?.size||file.size>MAX_VIDEO_BYTES)throw Error('每條影片最多 50 MB；較大影片請先壓縮，或使用 Vimeo 網址。');
 const kind=videoFileKind(new Uint8Array(await file.slice(0,64).arrayBuffer())),info=await decode(file),key=id();
 if(!/^[A-Za-z0-9_-]{5,100}$/.test(key))throw Error('上載檔案編號不正確');
 const path='media-uploads/'+projectId+'/'+key+'.mp4',thumbnailPath='media-uploads/'+projectId+'/'+key+'-preview.jpg',src=uploadedMediaUrl(path);
 const name=String(file.name||'新影片').replace(/[\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u200D\u20E3]/gu,'').slice(0,500).trim()||'新影片';
 return {src,path,thumbnailPath,mime:kind.mime,blob:file,thumbnailBlob:info.thumbnail,bytes:file.size,name,width:info.width,height:info.height,createdAt:new Date().toISOString(),media:{type:'video',mediaKind:'video',src,poster:uploadedMediaUrl(thumbnailPath),label:name}};
}
