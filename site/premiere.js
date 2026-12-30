(()=>{
const $=id=>document.getElementById(id), stage=$('top'), voice=$('announcement'), sound=$('soundtrack')
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motion==='off'
const score=new Audio("velvet-bounce.mp3")
score.loop=true;score.preload="none"
let heartbeat,timer,enabled=false,mutedByFilm=false
let ctx,master
function tone(freq,duration,level,delay=0){
  if(!enabled||mutedByFilm||heartbeat)return
  if(!ctx){
    ctx=new AudioContext();master=ctx.createGain();master.gain.value=.21
    master.connect(ctx.destination)
  }
  const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+delay
  o.frequency.value=freq
  g.gain.setValueAtTime(0,t)
  g.gain.linearRampToValueAtTime(level,t+Math.min(.09,duration*.2))
  g.gain.exponentialRampToValueAtTime(.0001,t+duration)
  o.connect(g).connect(master);o.start(t);o.stop(t+duration+.02)
}
function level(){
  score.volume=voice.paused ? .32 : .09
  score.muted=mutedByFilm || Boolean(heartbeat)
}
voice.addEventListener('pause',level)
voice.addEventListener('playing',level)
function music(on){
  enabled=on
  sound.textContent=on?'Mute':'Play my score'
  sound.setAttribute('aria-pressed',String(on))
  if(on){
    score.play().then(()=>{pending=false}).catch(()=>{
      if(enabled){pending=true;music(false)}
    })
  }else{
    voice.pause();score.pause()
  }
  level()
}
let pending=false,muted=false,intro=false
function finish(){
  clearTimeout(timer);intro=false
  stage.classList.remove('rising')
}
function startAudio(){
  pending=false
  if(!navigator.maxTouchPoints && intro&&voice.paused&&!voice.ended)voice.play().catch(()=>{})
  music(true)
}
const film=$('opening-film')
const mobileScene=matchMedia('(max-width:760px), (hover:none) and (pointer:coarse)')
const frames=new Image(), canvas=$('opening-canvas'), brush=canvas.getContext('2d')
let frameTimer,frameNumber=54,direction=1,workPasses=0
let canvasMode=false
function drawFrame(){
  if(!frames.naturalWidth || document.hidden || !canvasMode || reduced())return
  brush.clearRect(0,0,464,288)
  brush.drawImage(frames,(frameNumber%8)*464,Math.floor(frameNumber/8)*288,464,288,0,0,464,288)
  canvas.hidden=false
  $('opening-still').style.visibility='hidden'
  if(frameNumber===125)direction=-1
  if(direction<0 && frameNumber===108){
    direction=1
    if(++workPasses===5){frameNumber=40;workPasses=0}
  }
  frameNumber+=direction
}
frames.onload=drawFrame
function useFrames(){
  clearInterval(frameTimer)
  canvasMode=true;film.hidden=true;film.pause()
  if(!frames.src)frames.src='opening-frames.webp'
  drawFrame();frameTimer=setInterval(drawFrame,1000/12)
}
function playOpening(){
  canvasMode=false;frameNumber=54;direction=1;workPasses=0
  clearInterval(frameTimer)
  canvas.hidden=true
  $('opening-still').style.visibility=''
  film.hidden=true
  film.pause()
  if(reduced()){ $('opening-still').src='anker-v12.png';return }
  const mobile=matchMedia('(max-width:760px), (hover:none) and (pointer:coarse)').matches
  if(mobile){useFrames();return}
  if(!film.src)film.src='anker-v15.webm'
  film.currentTime=4.5
  film.play().catch(()=>{if(!reduced()&&!canvasMode)useFrames()})
}
// Some browsers decode VP9 but render its transparent pixels black.
film.addEventListener('playing',()=>{
  const probe=document.createElement('canvas').getContext('2d')
  probe.drawImage(film,0,0,1,1,0,0,1,1)
  if(probe.getImageData(0,0,1,1).data[3]>10){useFrames();return}
  film.hidden=false
})
// The catch and swivel play once. Frame 80 starts the seated cycle.
// End on a neutral typing pose before replaying the seated greeting.
film.addEventListener('timeupdate',()=>{
  if(!film.hidden&&!film.paused&&film.currentTime>=560/24)film.currentTime=80/24
})
film.addEventListener('ended',()=>{
  if(reduced()||film.hidden)return
  film.currentTime=80/24
  film.play().catch(()=>{})
})
film.addEventListener('error',()=>{if(!reduced())useFrames()})
new MutationObserver(playOpening).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']})
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',playOpening)
function begin(){
  stage.classList.remove('reading-intro');playOpening()
  finish();intro=true
  voice.currentTime=0
  if(!reduced())stage.classList.add('rising')
  timer=setTimeout(finish,2050)
  if(!muted)startAudio()
}
sound.hidden=false
sound.onclick=()=>{
  if(heartbeat)stopPulse()
  pending=false;muted=enabled
  if(muted)music(false)
  else startAudio()
}
function unlock(event){
  if(!pending||muted||event.target.closest('#soundtrack')||mutedByFilm)return
  startAudio()
}
document.addEventListener('click',unlock,true)
document.addEventListener('touchend',unlock,{capture:true,passive:true})
document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')unlock(e)},true)
if((!location.hash||location.hash==='#top')&&scrollY<5)begin()
else {playOpening();pending=true;music(false)}
let travelling=0
function travel(to,ms,done){
  cancelAnimationFrame(travelling)
  const from=scrollY,start=performance.now()
  function step(t){
    const u=Math.max(0,Math.min(1,(t-start)/ms))
    window.scrollTo({top:from+(to-from)*(1-Math.cos(Math.PI*u))/2,behavior:'instant'})
    if(u<1)travelling=requestAnimationFrame(step)
    else done?.()
  }
  travelling=requestAnimationFrame(step)
}
for(const type of ['wheel','touchstart','keydown'])addEventListener(type,()=>cancelAnimationFrame(travelling),{passive:true})
$('begin-show').addEventListener('click',e=>{
  e.stopImmediatePropagation();finish()
  const panel=stage.querySelector('.opening-stage'),reveal=stage.querySelector('.opening-reveal')
  const focusIntro=()=>reveal.focus({preventScroll:true})
  if(reduced()){stage.classList.add('reading-intro');focusIntro();return}
  travel(stage.getBoundingClientRect().top+scrollY+(stage.offsetHeight-panel.offsetHeight)*.36,800,focusIntro)
},true)
$('replay-opening').addEventListener('click',e=>{
  e.stopImmediatePropagation()
  window.scrollTo({top:0,behavior:'instant'});begin()
},true)
window.addEventListener('scroll',()=>{if(scrollY>innerHeight*.32&&intro)finish()},{passive:true})
function watchFilm(){
  if(heartbeat&&document.querySelector('dialog[open]'))stopPulse()
  mutedByFilm=document.hidden||!!document.querySelector('dialog[open]')||[...document.querySelectorAll('video')].some(v=>!v.paused&&!v.muted)
  if(mutedByFilm)voice.pause()
  level()
}
new MutationObserver(watchFilm).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']})
for(const ev of ['visibilitychange','play','pause','volumechange'])document.addEventListener(ev,watchFilm,true)

const originals=$('originals'),third=$('third'),tabs=[...document.querySelectorAll('[data-cinema-category]')]
const appTabs=originals.querySelectorAll('.app-tabs button')
const pulse=$('pulse-play')
function stopPulse(){
  clearInterval(heartbeat);heartbeat=null
  originals.classList.remove('listening')
  pulse.textContent='▷  Hear the heartbeat demo'
  level()
}
pulse.onclick=()=>{
  if(heartbeat)return stopPulse()
  const demoCtx=pulse.audioContext ||= new AudioContext()
  demoCtx.resume()
  function beat(){
    for(const delay of [0,.21]){
      const t=demoCtx.currentTime+delay,o=demoCtx.createOscillator(),g=demoCtx.createGain()
      o.frequency.setValueAtTime(108,t);o.frequency.exponentialRampToValueAtTime(54,t+.15)
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(delay ? .1 : .16,t+.024);g.gain.exponentialRampToValueAtTime(.0001,t+.22)
      o.connect(g).connect(demoCtx.destination);o.start(t);o.stop(t+.24)
    }
  }
  beat();heartbeat=setInterval(beat,960);level()
  originals.classList.add('listening');pulse.textContent='Ⅱ  Stop heartbeat demo'
}
appTabs.forEach((el,i)=>el.onclick=()=>{
  stopPulse()
  appTabs.forEach((t,j)=>t.setAttribute('aria-pressed',String(i===j)))
  $('log-demo').hidden=!!i;$('sound-demo').hidden=!i
  originals.classList.toggle('music-view',!!i)
  originals.querySelector('.original-copy h3').textContent=i?'PawRelax':'Routinu'
  originals.querySelector('.original-copy > p').textContent=i?'I built PawRelax to keep pets company with music, from quiet afternoons at home to car rides.':'I designed and built Routinu myself to keep track of Meme’s walks, daily care and health.'
})
const zoom=$('screen-zoom')
originals.querySelector('.log-phone').onclick=()=>{
  const copy=zoom.querySelector('img')
  copy.src=$('log-screen').src;copy.alt=$('log-screen').alt
  zoom.showModal()
}
originals.querySelector('.sound-phone').onclick=()=>{
  const copy=zoom.querySelector('img')
  copy.src='routinu/pawrelax.jpg';copy.alt='PawRelax music player'
  zoom.showModal()
}
const storeUrls={Routinu:'',PawRelax:''}
for(const entry of originals.querySelectorAll('[data-store]')){
  const url=storeUrls[entry.dataset.store]
  if(url){
    const link=document.createElement('a')
    link.href=url;link.className='store-entry';link.textContent='Download on the App Store'
    entry.replaceWith(link)
  }
}
zoom.onclick=()=>zoom.close()
const captions={
  4:$('screen-context').textContent,
  32:'On a walk, I can mark a meeting with a friend or a stop to sniff, without recording a GPS route.',
  11:'After a walk, one small entry keeps the photo, duration and a note together.',
  13:'The health passport keeps identity details, vaccinations, vet contacts and records in one place.'
}
const shots=originals.querySelectorAll('[data-shot]')
shots.forEach(el=>el.onclick=()=>{
  shots.forEach(t=>t.setAttribute('aria-pressed',String(t===el)))
  $('screen-context').textContent=captions[el.dataset.shot]
  $('log-screen').src='routinu/'+el.dataset.shot+'.png'
  $('log-screen').alt='Routinu — '+el.textContent
})
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting&&heartbeat)stopPulse()}).observe(originals)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&heartbeat)stopPulse()})
$('routinu-poster').onclick=()=>{
  third.click();appTabs[0].click()
  document.querySelector('.cinema-category-switch').scrollIntoView({behavior:reduced()?'instant':'smooth',block:'start'})
}
function thirdRoom(on){
  if(!on&&heartbeat)stopPulse()

  $('fourth').setAttribute('aria-pressed','false')
  originals.hidden=!on
  $('work').classList.toggle('show-originals',on)
  third.setAttribute('aria-pressed',String(on))
  if(on)tabs.forEach(el=>el.setAttribute('aria-pressed','false'))
}
third.onclick=()=>thirdRoom(true)

tabs.forEach(el=>el.addEventListener('click',()=>{thirdRoom(false);tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===el))) }))
// One continuous pool of reflected light, centred at the bottom of the screen.
const shell=document.querySelector('.screen-shell'),map=$('cinema-map')
const wash=document.createElement('div')
wash.className='auditorium-light'
wash.setAttribute('aria-hidden','true')
$('work').prepend(wash)
function alignRows(){
  const rows=[...map.querySelectorAll('.seat-row')]
  const centres=rows.map(row=>{
    const label=row.querySelector('.row-letter')
    return row.offsetTop+label.offsetTop+label.offsetHeight/2
  })
  rows.slice(0,-1).forEach((row,i)=>{
    const gap=(centres[i]+centres[i+1])/2-row.offsetTop
    row.style.setProperty('--aisle-y',gap+'px')
  })
}
new MutationObserver(alignRows).observe(map,{childList:true})
document.fonts.ready.then(alignRows)
function alignLight(){
  alignRows()
  if(!shell.offsetHeight)return
  const edge=shell.offsetTop+shell.offsetHeight-20
  const reach=map.offsetTop-edge+map.offsetHeight*.76
  wash.style.top=(edge-reach*.35/.65)+'px'
  wash.style.height=reach/.65+'px'
}
const sizes=new ResizeObserver(alignLight)
for(const el of [shell,map,$('work')])sizes.observe(el)
alignLight()
const image=$('screen-image'),sample=document.createElement('canvas')
sample.width=sample.height=5
function light(){
  if(!image.naturalWidth)return
  try{
    const c=sample.getContext('2d',{willReadFrequently:true})
    c.drawImage(image,0,0,5,5)
    const data=c.getImageData(0,0,5,5).data,rgb=[0,0,0]
    for(let i=0;i<data.length;i+=4)rgb.forEach((_,k)=>rgb[k]+=data[i+k]/25)
    $('work').style.setProperty('--spill','rgba('+rgb.map(v=>Math.min(255,Math.round(v*1.55+12))).join(',')+',.31)')
  }catch{}
}
image.addEventListener('load',light);light()

const output=$('ticket-output')
let current,seen=false,requested=false,observer
$('reprint').onclick=()=>$('issue-ticket').click()
$("issue-ticket").addEventListener("click",()=>{requested=true},true)
function attach(){
  const card=output.querySelector('article:not([inert])')
  if(!card||current===card)return
  observer?.disconnect()
  current=card;card.classList.remove('issuing')
  const link=card.querySelector('a')
  link.href='mailto:ankertam@gmail.com?subject=Project%20enquiry'
  link.textContent='EMAIL ANKER'
  // Subdivide the printed face so the free edge can curl independently.
  let strips=[]
  function surface(){
    if(strips.length)return

    for(let i=0;i<12;i++){
      const strip=card.cloneNode(true)
      strip.inert=true;strip.setAttribute('aria-hidden','true')
      strip.style.cssText='position:absolute;margin:0;pointer-events:none;left:'+card.offsetLeft+'px;top:'+card.offsetTop+'px;width:'+card.offsetWidth+'px;height:'+card.offsetHeight+'px;clip-path:inset('+(100*i/12)+'% 0 '+Math.max(0,100-(i+1)*100/12-.38)+'% 0);transform-origin:center '+(i/12*100)+'%'
      output.append(strip);strips.push(strip)
    }
    card.style.opacity='0'
  }
  let y=0,v=0,drag=null,target=0,frame=0,last=0,start=0
  function run(t){
    if(!card.isConnected)return
    const dt=Math.min(.025,(t-last)/1000);last=t
    const u=Math.min(1,(t-start)/2500)
    const feed=u*u*(3-2*u)
    const length=card.offsetHeight
    const rest=drag===null?0:target
    v+=((rest-y)*145-v*15)*dt;y+=v*dt
    const bend=Math.sin(feed*Math.PI)*14+y*.22+Math.sin(17*u)*Math.pow(u,3)*(1-u)*30
    card.style.transform='translateY('+(-(1-feed)*(length+20)+Math.min(0,y*.25))+'px) rotateX('+bend+'deg) skewX('+(y*.012)+'deg)'
    surface()
    let top=-(1-feed)*(length+20)
    strips.forEach((strip,i)=>{
      const f=i/11,angle=(bend*2.1+v*.018)*f*f
      const scale=Math.cos(angle*Math.PI/180)
      strip.style.transform='translateY('+(top-i*length/12)+'px) scaleY('+scale+')'
      strip.style.filter='brightness('+(1-angle*.004)+')'
      top+=length/12*scale
    })
    if(u<1||Math.abs(y-rest)>.04||Math.abs(v)>.05)frame=requestAnimationFrame(run)
    else {
      frame=0;strips.forEach(el=>el.remove());strips=[]
      card.style.opacity='';card.style.transform=''
    }
  }
  function wake(){if(!frame){last=performance.now();frame=requestAnimationFrame(run)}}
  function print(){
    if(reduced()){card.style.opacity=String(1);return}
    start=performance.now();wake()
    for(let i=0;i<27;i++)tone(87+14*Math.sin(i/9),.075,.028,i*.054)
  }
  card.onpointerdown=e=>{
    if(reduced()||e.target.closest('a')||e.button!==0)return
    drag=e.clientY;card.setPointerCapture(e.pointerId)
  }
  card.onpointermove=e=>{
    if(drag===null)return
    target=Math.max(-90,Math.min(120,e.clientY-drag));wake()
  }
  card.onlostpointercapture=()=>{drag=null;wake()}
  if(reduced()||seen&&!requested){requested=false;return}
  requested=false
  card.style.opacity='0'
  observer=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting&&current===card){
      observer.disconnect();seen=true
      if(reduced())card.style.opacity=''
      else print()
    }
  },{threshold:.7})
  observer.observe(output)
}
new MutationObserver(attach).observe(output,{childList:true});attach()
})()
