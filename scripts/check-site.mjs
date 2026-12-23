import fs from 'node:fs/promises';
import path from 'node:path';
import {assertPortfolioImage,imageDimensions} from './image-dimensions.mjs';
import {projectMedia} from '../site/project-media.mjs';
import {applyContent} from '../site/content-model.mjs';
import {inspectWebVideo} from './web-video.mjs';
import {NATIVE_VIDEO_FILES} from '../site/native-video-files.mjs';
import {checkImageFingerprints} from './check-image-fingerprints.mjs';
import {loadMediaPurge} from './load-media-purge.mjs';
import {uploadedRepoPath,uploadedVideoPlaybackPath,referencedMediaSources} from '../site/upload-paths.mjs';
const root=path.resolve('_site'),data=JSON.parse(await fs.readFile(path.join(root,'projects.v28.json'),'utf8'));
const imageFile=src=>{const upload=uploadedRepoPath(src);if(upload)return path.resolve(upload);if(!src.startsWith('assets/')||src.includes('..'))throw Error('Unexpected project image source');return path.join(root,src);};
const rules=JSON.parse(await fs.readFile(path.join(root,'portfolio-curation.json'),'utf8'));
const manifest=JSON.parse(await fs.readFile('media-sources.json','utf8'));
if(JSON.stringify(NATIVE_VIDEO_FILES)!==JSON.stringify(manifest.videos.map(v=>[v.path,v.archiveName])))throw Error('Playback source index differs from original archive');
const purge=await loadMediaPurge();for(const film of purge.activeManifest.videos)inspectWebVideo(await fs.readFile(path.join(root,'assets/web-video-v1',film.archiveName)));
for(const file of purge.files){try{await fs.access(path.join(root,file));}catch(error){if(error.code==='ENOENT')continue;throw error;}throw Error('Permanently deleted media was republished: '+file);}
const ownerContent=JSON.parse(await fs.readFile(path.join(root,'content.json'),'utf8'));
for(const src of ownerContent.library?.purged||[]){const file=uploadedRepoPath(src);if(!file)continue;try{await fs.access(path.resolve(file));}catch(error){if(error.code==='ENOENT')continue;throw error;}throw Error('Permanently deleted uploaded photo still exists: '+file);}
for(const src of referencedMediaSources(ownerContent)){const playback=uploadedVideoPlaybackPath(src);if(playback&&!ownerContent.library?.purged?.includes(src))inspectWebVideo(await fs.readFile(path.join(root,playback)));}
for(const src of ownerContent.library?.purged||[]){const playback=uploadedVideoPlaybackPath(src);if(playback){try{await fs.access(path.join(root,playback));}catch(error){if(error.code==='ENOENT')continue;throw error;}throw Error('Deleted uploaded video was republished');}}
await checkImageFingerprints(root,data);
applyContent(data.entries,ownerContent);
if(data.previewOnly||!data.entries.length||data.entries.some(p=>p.publicationStatus!=='published'))throw Error('Invalid public catalogue');
if(data.entries.length!==rules.expectedPublishedProjects)throw Error('The owner-selected programme changed');
if(JSON.stringify(data.entries.slice(0,3).map(p=>p.id))!==JSON.stringify(rules.pinnedProjectIds))throw Error('The three confirmed featured projects moved');
if(data.entries.some(p=>rules.excludedProjectIds.includes(p.id)))throw Error('An excluded project was reintroduced');
const names=new Set(manifest.videos.map(v=>v.archiveName)),files=new Set();let movies=0,vimeo=0;
for(const project of data.entries){
 const programme=projectMedia(project);let rank=-1;
 for(const item of programme){const next=item.type==='video'||item.type==='vimeo'?0:['graphic','graphics','rendering','render','design'].includes(item.mediaKind)?2:1;if(next<rank)throw Error('Media sequence changed: '+project.title);rank=next;if(/\.psd(?:$|\?)/i.test(item.src))throw Error('PSD cannot be published');}
 for(const graphic of project.graphics||[]){const file=typeof graphic==='string'?graphic:graphic.src;files.add(file);assertPortfolioImage(await fs.readFile(imageFile(file)),file,typeof graphic==='object'?graphic:project.imageInfo[file]);}
 for(const file of project.images){files.add(file);assertPortfolioImage(await fs.readFile(imageFile(file)),file,project.imageInfo[file]);}
 for(const info of Object.values(project.imageInfo||{}))if(info.thumbnail)files.add(info.thumbnail);
 for(const movie of project.videos){const url=new URL(movie.src);if(movie.type==='vimeo'){vimeo++;if(url.origin!=='https://player.vimeo.com'||!/^\/video\/\d+$/.test(url.pathname))throw Error('Invalid remote Vimeo player');}else{movies++;if(url.origin!=='https://github.com'||!url.pathname.startsWith('/ankertam-cyber/anker-portfolio/releases/download/portfolio-media-v1/')||!names.has(url.pathname.split('/').at(-1)))throw Error('Unexpected public film destination');}if(movie.poster)files.add(movie.poster);}
}
for(const file of files){const bytes=await fs.readFile(imageFile(file));if(uploadedRepoPath(file)&&/-preview\.jpg$/.test(file)){const size=imageDimensions(bytes);if(size.width<2||size.height<2)throw Error('Invalid uploaded thumbnail');}else assertPortfolioImage(bytes,file);}
if(movies!==purge.activeManifest.videos.length)throw Error('Film manifest count differs from the published programme');
const archive=JSON.parse(await fs.readFile('media-archive-checks.json','utf8'));if(archive.verified!==movies)throw Error('Film archive has not been verified');
if(archive.playback?.films!==movies)throw Error('Browser playback files are missing');
let bytes=0;async function count(folder){for(const entry of await fs.readdir(folder,{withFileTypes:true})){const file=path.join(folder,entry.name);if(entry.isDirectory())await count(file);else bytes+=(await fs.stat(file)).size;}}await count(root);
if(bytes>990000000)throw Error('The published site exceeds its GitHub Pages image budget');
const html=await fs.readFile(path.join(root,'index.html'),'utf8');if(html.includes('PRIVATE DESIGN PREVIEW')||html.includes('noindex,nofollow'))throw Error('Preview-only metadata remains');
const entry=html.match(/id="portfolio-entry"[^>]*src="([^"]+)"/)?.[1];if(!entry)throw Error('Missing browser entry');await fs.access(path.join(root,entry));
const admin=await fs.readFile(path.join(root,'admin/index.html'),'utf8'),adminEntry=admin.match(/id="admin-entry"[^>]*src="\.\.\/([^"]+)"/)?.[1];
if(!adminEntry||!/^browser-admin\.[a-f0-9]{12}\.js$/.test(adminEntry))throw Error('Missing bundled owner editor');
await fs.access(path.join(root,adminEntry));await fs.access(path.join(root,'admin-startup.js'));
if(/[\p{Extended_Pictographic}]/u.test(html.replaceAll('©','')))throw Error('Emoji-capable glyph in the website UI');
const report={projects:data.entries.length,images:data.entries.reduce((n,p)=>n+p.images.length,0),graphics:data.entries.reduce((n,p)=>n+p.graphics.length,0),videos:movies+vimeo,githubFilms:movies,vimeoEmbeds:vimeo,checkedImageFiles:files.size,bytes,verifiedAt:new Date().toISOString()};
await fs.writeFile('deployment-checks.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));

for(const name of ['index.html','app.mjs','premiere.js','cinema-lobby.html']){
  const source=await fs.readFile('site/'+name,'utf8');
  if(/[\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u20E3]/u.test(source.replaceAll('©','')))throw Error('Emoji in public UI: '+name);
}
