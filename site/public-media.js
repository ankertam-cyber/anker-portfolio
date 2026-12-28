document.addEventListener('contextmenu',event=>{
  if(!event.target.closest('input,textarea,[contenteditable=true]'))event.preventDefault();
});
function hideDownload(video){video.setAttribute('controlslist','nodownload')}
document.querySelectorAll('video').forEach(hideDownload);
document.addEventListener('loadstart',event=>{if(event.target instanceof HTMLVideoElement)hideDownload(event.target)},true);
