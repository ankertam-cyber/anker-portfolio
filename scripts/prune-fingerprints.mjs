import fs from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

export function pruneFingerprints(index,content){
 const purged=new Set(content.library?.purged||[]);
 return {...index,records:Object.fromEntries(Object.entries(index.records).filter(([src])=>!purged.has(src)))};
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===process.argv[1]){
 const file='site/image-fingerprints.json';
 const [index,content]=await Promise.all([file,'site/content.json'].map(async path=>JSON.parse(await fs.readFile(path,'utf8'))));
 await fs.writeFile(file,JSON.stringify(pruneFingerprints(index,content)));
}
