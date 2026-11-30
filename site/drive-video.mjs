export function normalizeDriveVideoInput(value){
 let url;try{url=new URL(String(value).trim());}catch{throw Error('請貼上 Google Drive 影片分享網址');}
 if(url.protocol!=='https:'||url.hostname!=='drive.google.com'||url.port||url.username||url.password)throw Error('請使用 drive.google.com 影片分享網址');
 const match=url.pathname.match(/^\/file\/d\/([\w-]{10,200})(?:\/(?:view|preview|edit))?\/?$/);
 const id=match?.[1]||(/^\/(?:open|uc)$/.test(url.pathname)?url.searchParams.get('id'):null);
 if(!id||!/^[-\w]{10,200}$/.test(id))throw Error('請貼單一影片嘅分享網址，唔係資料夾網址');
 const result=new URL('https://drive.google.com/file/d/'+id+'/preview'),key=url.searchParams.get('resourcekey');
 if(key){if(!/^[-\w]{1,200}$/.test(key))throw Error('Drive 分享網址不正確');result.searchParams.set('resourcekey',key);}return result.href;
}
export function isDriveVideo(src){try{normalizeDriveVideoInput(src);return true;}catch{return false;}}
export function mountDriveVideo(slot,{document:doc=slot?.ownerDocument||globalThis.document}={}){
 let frame=null;
 return {
  open(src,title='Google Drive video'){
   const url=normalizeDriveVideoInput(src);this.close();if(!slot)throw Error('Missing video slot');
   frame=doc.createElement('iframe');frame.src=url;frame.title=title;frame.allow='autoplay; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='no-referrer';frame.style.cssText='width:100%;height:100%;min-height:240px;border:0';slot.hidden=false;slot.append(frame);
  },
  close(){if(frame){frame.removeAttribute('src');frame.remove();frame=null;}}
 };
}
