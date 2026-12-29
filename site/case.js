(async()=>{const copy={title:'The Originals',programme:'Studio programme',section:'Apps & studio tools',close:'Back to the board'};const el=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e};if(!window.originalProjects)await new Promise(ok=>window.addEventListener('originals-loaded',ok,{once:true}));copy.cards=window.originalProjects.map(p=>({name:p.title,description:p.description,app:p.originalType!=='tool',store:p.storeUrl,image:p.images[0],shots:p.images}));const profile=window.originalCopy||{};for(const [k,v] of Object.entries({title:'caseMarquee',programme:'caseProgramme',section:'caseSection',close:'caseBack',download:'caseDownload'}))copy[k]=profile[v]??copy[k];copy.download??='Download on the App Store';const uploaded=copy.cards.map(p=>p.shots);
const host=document.querySelector('#originals');host.classList.add('case-mode');
const boards=[];function addBoard(){const board=el('div');board.className='case-board';const paper=el('div');paper.className='case-paper';paper.append(el('small',copy.section),el('b',copy.programme));board.append(el('h3',copy.title),paper);host.append(board);boards.push(board);const start=new IntersectionObserver(([e])=>{if(e.isIntersecting){start.disconnect();import('./metal.js?v=stable7').then(m=>m.polish(board)).catch(()=>{})}});start.observe(board);
return board}
const board=addBoard();
const rows=Math.ceil(copy.cards.length/2),dense=rows>=4;
if(dense){board.classList.add('expanded');board.style.aspectRatio='820 / '+(1170+(rows-3)*235)}
const slots=[[25.7,0,18,-5],[54,0.23,16,5],[51,1.14,15,-3],[28.7,1.05,17,4],[25.4,2.1,16,-6],[54.7,2.24,16,3],[35,3,16,4],[56,3.22,16,-5]];
copy.cards.forEach((c,i)=>{const pin=el('button');pin.className='case-pin';pin.dataset.i=i;if(dense){const [x,row,width,angle]=slots[i]||[i%2?55:28,Math.floor(i/2)+(i%2?.18:0),16,i%2?3:-4];Object.assign(pin.style,{left:x+"%",top:(33+row*46/rows)+"%",width:width+"%"});pin.style.setProperty("--tilt",angle+"deg")}if(uploaded[i].length||c.image){const im=el('img');im.src=uploaded[i][0]||c.image;im.alt='';pin.append(im)}else{const proof=el('i');proof.className='proof proof-'+i;pin.append(proof)}pin.append(el('span',c.name));board.append(pin);pin.onclick=()=>openCard(i,pin)});
function openCard(index,pin){
 const d=el('dialog');d.className='case-detail';document.body.append(d);
 const back=el('button',copy.close);back.className='case-back';back.onclick=()=>d.close();
 const content=el('section');d.append(back,content);
 function render(){
 const c=copy.cards[index];content.replaceChildren();d.setAttribute('aria-label',c.name);content.append(el('h2',c.name));
 if(uploaded[index].length||c.image){
 const shots=uploaded[index];let pos=0;
 const rail=el('div');rail.className='device-rail';const phone=el('div');phone.className=c.app?'app-device':'tool-gallery';const im=el('img');phone.append(im);
 const count=el('small');count.className='shot-count';count.setAttribute('aria-live','polite');
 function show(delta){pos=(pos+delta+shots.length)%shots.length;im.src=shots[pos];im.alt=c.name+' '+(pos+1);count.textContent=(pos+1)+' / '+shots.length}
 function arrow(delta){const a=el('button',delta<0?'‹':'›');a.setAttribute('aria-label',c.name+' '+(delta<0?'←':'→'));a.onclick=()=>show(delta);return a}
 if(shots.length>1)rail.append(arrow(-1));rail.append(phone);if(shots.length>1)rail.append(arrow(1));
 let x;phone.ontouchstart=e=>x=e.touches[0].clientX;phone.ontouchend=e=>{const diff=e.changedTouches[0].clientX-x;if(Math.abs(diff)>40)show(diff<0?1:-1)};
 content.append(rail);if(shots.length>1)content.append(count);show(0);
 }
 content.append(el('p',c.description));
 if(c.store){try{const u=new URL(c.store);if(u.origin==='https://apps.apple.com'&&/\/id\d+/.test(u.pathname)){const a=el('a',copy.download);a.href=u.href;content.append(a)}}catch{}}
 if(c.app&&copy.cards.some((v,j)=>v.app&&j!==index)){const other=(copy.cards.slice(index+1).findIndex(v=>v.app)+index+1);const target=other===index?copy.cards.findIndex((v,j)=>v.app&&j!==index):other;const next=el('button',other?copy.cards[target].name+' →':'← '+copy.cards[target].name);next.className='switch-app';next.onclick=()=>{index=target;render();back.focus({preventScroll:true})};content.append(next)}
 d.scrollTop=0;
 }
 render();d.onclose=()=>{d.remove();pin.focus({preventScroll:true})};d.showModal()
}
if(location.search.includes('cinema=03')){const show=()=>{if(!document.querySelector('#cinema-map .seat'))return;observer.disconnect();document.querySelector('#third').click();requestAnimationFrame(()=>boards[0]?.scrollIntoView({behavior:'instant',block:'center'}))};const observer=new MutationObserver(show);observer.observe(document.body,{childList:true,subtree:true});show()}
})()
