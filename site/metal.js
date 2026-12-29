import * as T from './three.module.min.js';
function printFace(pin,index){
 const w=pin.offsetWidth,h=pin.offsetHeight,scale=4,c=document.createElement('canvas');c.width=w*scale;c.height=h*scale;
 const g=c.getContext('2d');g.scale(scale,scale);g.fillStyle='#f1ecdf';g.fillRect(0,0,w,h);
 const media=pin.firstElementChild,label=pin.lastElementChild,x=media.offsetLeft,y=media.offsetTop,mw=media.offsetWidth,mh=media.offsetHeight;
 if(media.tagName==='IMG'){const im=media,f=Math.max(mw/im.naturalWidth,mh/im.naturalHeight);g.save();g.beginPath();g.rect(x,y,mw,mh);g.clip();g.drawImage(im,x+(mw-im.naturalWidth*f)/2,y+(mh-im.naturalHeight*f)*.25,im.naturalWidth*f,im.naturalHeight*f);g.restore()}
 else{g.fillStyle=index===3?'#45566a':'#cbd2ca';g.fillRect(x,y,mw,mh);g.strokeStyle='#909d9b';g.lineWidth=.6;for(let j=4;j<mh;j+=4){g.beginPath();g.moveTo(x+2,y+j);g.lineTo(x+mw-2,y+j);g.stroke()}if(index===2||index===5)for(let j=5;j<mw;j+=12){g.beginPath();g.moveTo(x+j,y);g.lineTo(x+j,y+mh);g.stroke()}}
 const size=parseFloat(getComputedStyle(label).fontSize);g.font=size+'px Georgia';g.fillStyle='#192632';g.textAlign='center';g.textBaseline='top';
 const lines=[];let line='';for(const word of label.textContent.split(/\s+/)){const next=line?line+' '+word:word;if(line&&g.measureText(next).width>w-5){lines.push(line);line=word}else line=next}lines.push(line);
 lines.forEach((s,i)=>g.fillText(s,w/2,label.offsetTop+i*size*1.08,w-4));
 let seed=317;for(let i=0;i<w*h/3;i++){seed=(seed*16807)%2147483647;const xx=seed%w;seed=(seed*16807)%2147483647;g.fillStyle='rgba(87,70,47,.10)';g.fillRect(xx,seed%h,.55,.23)}
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return map;
}
export async function polish(board){
 const pins=[...board.querySelectorAll('.case-pin')];await Promise.all(pins.flatMap(p=>[...p.querySelectorAll('img')].map(i=>i.decode())));
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});renderer.setClearColor(0,0);renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 const layer=renderer.domElement;layer.className='case-metal paper-render';layer.setAttribute('aria-hidden','true');board.append(layer);
 let lastWidth=0,lastHeight=0;
 function draw(){const w=board.clientWidth,h=board.clientHeight;if(!w||!h||(w===lastWidth&&h===lastHeight))return;lastWidth=w;lastHeight=h;renderer.setSize(w,h,false);
 const scene=new T.Scene(),camera=new T.OrthographicCamera(0,w,h,0,.1,1500);camera.position.z=600;
 const sun=new T.DirectionalLight(0xfff8ea,1.45);sun.position.set(w*.5-100,h*.5+160,180);sun.target.position.set(w*.5,h*.5,0);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-w,right:w,top:h,bottom:-h,far:1200});sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.15;scene.add(sun,sun.target,new T.AmbientLight(0xffffff,1.55));
 const wall=new T.Mesh(new T.PlaneGeometry(w,h),new T.ShadowMaterial({opacity:.37}));wall.position.set(w/2,h/2,0);wall.receiveShadow=true;scene.add(wall);
 for(const [i,p] of pins.entries()){const pw=p.offsetWidth,ph=p.offsetHeight,geom=new T.PlaneGeometry(pw,ph,28,26);const a=geom.attributes.position;
 for(let n=0;n<a.count;n++){const x=a.getX(n),y=a.getY(n),u=x/pw+.5,v=.5-y/ph,side=i%2?u:1-u;const corner=Math.pow(v,2.6)*Math.pow(side,2.8);a.setXYZ(n,x+(i%2?-1:1)*corner*pw*.035,y+corner*ph*.058,.6+corner*pw*.14+v*v*1.7)}
 geom.computeVertexNormals();const mesh=new T.Mesh(geom,new T.MeshStandardMaterial({map:printFace(p,i),roughness:.94,side:T.DoubleSide}));mesh.position.set(p.offsetLeft+pw/2,h-p.offsetTop-ph/2,0);mesh.rotation.z=-parseFloat(getComputedStyle(p).getPropertyValue('--tilt'))*Math.PI/180;mesh.castShadow=true;scene.add(mesh)}
 renderer.render(scene,camera);board.classList.add('paper-ready');scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});sun.shadow.map?.dispose()}
 new ResizeObserver(draw).observe(board);layer.addEventListener('webglcontextlost',()=>board.classList.remove('paper-ready'));draw()
}
