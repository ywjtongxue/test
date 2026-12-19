(()=>{
const q=x=>document.querySelector(x),all=x=>Array.from(document.querySelectorAll(x)), pages=all('article.page'), menu=q('#menu'), sidebar=q('#sidebar'), search=q('#search');
const storeKey='travel20261225_R2';
function readId(x){try{return decodeURIComponent(x.slice(1))}catch{return ''}}
const nav=all('.nav-link'),data=nav.map(n=>[n,[n.textContent,' ',document.getElementById(readId(n.hash))?.textContent].join(" ").toLowerCase()]);
function toggleMenu(b){sidebar.classList.toggle('open',b);menu.setAttribute('aria-expanded',String(b));menu.textContent=b?'收起目录':'全部目录'}
function filter(txt){
 const words=txt.toLowerCase().trim().split(/\s+/);
 data.forEach(([n,t])=>n.hidden=(!txt&&n.closest(".book-hits"))||!words.every(k=>t.includes(k)));
 all('.nav-group').forEach(g=>g.hidden=![...g.querySelectorAll('a')].some(n=>!n.hidden));
 q('#empty').hidden=!txt||nav.some(n=>!n.hidden);if(txt)toggleMenu(true)
}
menu.onclick=()=>{if(sidebar.classList.contains('open')){search.value='';filter('');toggleMenu(false)}else toggleMenu(true)};
search.oninput=()=>filter(search.value);
search.onkeydown=e=>{if(e.key==='Enter')nav.find(n=>!n.hidden)?.click();else if(e.key==='Escape'){search.value='';filter('');toggleMenu(false)}};
function show(){
 if(q('#viewer').open)q('#viewer').close();const id=readId(location.hash),page=pages.find(p=>p.id===id)||pages[0];
 pages.forEach(p=>p.classList.toggle('active',p===page));
 nav.forEach(a=>a.classList.toggle('active',readId(a.hash)===page.id||(page.id.startsWith('read-')&&readId(a.hash)==='discover')));
 all('.dates a').forEach(a=>a.classList.toggle('current',readId(a.hash)===page.id||(page.id.startsWith('read-')&&readId(a.hash)==='discover')));
 search.value='';filter('');toggleMenu(false);document.title=(page.dataset.title||'圣诞跨年旅行手册')+' · 2026 / 2027';
 window.scrollTo(0,0);if(page.id==='discover')findStories()
}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return; e.preventDefault();if(a.closest('.daypaint')){
 const day=all('.daypaint').indexOf(a.closest('.daypaint'));
 const archived=all('#sketches .oldmaps .photo')[day];
 if(archived&&q('#viewer').showModal){items=all('#sketches .oldmaps .photo');render(day);gallery.showModal();return}
 }if(readId(a.hash)!==readId(location.hash)){try{history.pushState({},'',a.hash)}catch{location.hash=a.hash}}show()});
window.addEventListener('popstate',show);window.addEventListener('hashchange',show);
const checks=all('input[data-item]'),gifts=all('#吉隆坡伴手礼 input[data-item]');
let state={},warn=()=>q('#stateinfo').textContent='当前浏览器限制保存，勾选只在本次打开期间有效。';
try{localStorage.setItem(storeKey+'_test','1');localStorage.removeItem(storeKey+'_test');state=JSON.parse(localStorage.getItem(storeKey)||'{}')||{}}catch{warn()}
function sync(){
 checks.forEach(n=>n.checked=!!(state[n.dataset.item]??n.defaultChecked));
 let p=q('.progress progress');p.max=gifts.length;p.value=gifts.filter(n=>n.checked).length;q('#progtext').textContent='已完成 '+p.value+' / '+p.max
}
checks.forEach(n=>n.onchange=()=>{state[n.dataset.item]=n.checked;sync();try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{warn()}});
// Assets are linked relative to index.html, including under a Pages project URL.
const gallery=q('#viewer'),frame=q('#frame'),next=q('#nextpic'),prev=q('#prevpic');
let items=[],index=0;
function render(i) {
 index=(i+items.length)%items.length;
 const a=items[index], img=a.querySelector('img').cloneNode(false);
 img.loading='eager';
 frame.replaceChildren(img);
 q('#caption').textContent=img.alt+(a.closest('.oldmaps')?' · 时间与路线请看新版正文':'');
 q('#openpic').href=a.getAttribute('href');
 q('#photocount').textContent=(index+1)+' / '+items.length;
 next.hidden=prev.hidden=items.length<2;
}
all('a.photo').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!gallery.showModal)return;
 e.preventDefault();
 items=Array.from(a.closest('.page').querySelectorAll('a.photo'));
 render(items.indexOf(a));gallery.showModal();
}));
next.onclick=()=>render(index+1);
prev.onclick=()=>render(index-1);
q('#closepic').onclick=()=>gallery.close();
gallery.addEventListener('click',e=>{if(e.target===gallery)gallery.close()});
gallery.addEventListener('close',()=>frame.replaceChildren());
gallery.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft')render(index-1);
 if(e.key==='ArrowRight')render(index+1);
});
let touchX;
frame.addEventListener('touchstart',e=>{touchX=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
frame.addEventListener('touchend',e=>{
 if(touchX==null || e.touches.length || window.visualViewport?.scale>1.01)return;
 const distance=e.changedTouches[0].clientX-touchX;
 if(Math.abs(distance)>58)render(index-Math.sign(distance));
 touchX=null;
},{passive:true});
const share=q('#share');
if(/^https?:$/.test(location.protocol)){
 share.hidden=false;
 share.onclick=async()=>{
  try{
   await navigator.clipboard.writeText(location.href);
   share.textContent='链接已复制';
   setTimeout(()=>share.textContent='复制本页链接',1800)
  }catch{window.prompt('复制本页链接',location.href)}
 }
}

const primerText={"香港": "在中环街市找一段旧楼梯，到轩尼诗道等一辆叮叮车，再坐天星小轮看两岸的天色慢慢暗下来。", "槟城": "升旗山上看港口，下来沿骑楼走进乔治市。留意侨生博物馆的餐桌、蓝屋的天井和邱公司的戏台，想象家族怎样在这里生活和相聚。", "吉隆坡": "从两河交汇的旧城走到双子塔，再在博物馆里靠近一件器物。三次停留，看见城市的三种尺度。", "马六甲": "从荷兰红屋走到鸡场街，沿途有教堂、庙宇和娘惹宅邸。自由活动时间短的话，留在河边与老街也很值得。", "全部": "在日期里看当天的路线，在这里读街区与建筑的故事。点开卡片查看组图和拍摄建议。", "深圳": "先放好行李，吃顿顺德菜，留足进场的时间。", "布城": "跟团短暂停留，在湖畔看粉红穹顶的轮廓。"};
const stories=all('#discover .storycard');
const wordlist=stories.map(card=>(card.textContent+' '+document.getElementById(readId(card.hash)).textContent).toLowerCase());
const query=q('#findQuery');
function findStories(){
 const city=q('#cityPick [aria-pressed="true"]').textContent;
 const kind=q('#kindPick [aria-pressed="true"]').textContent;
 const words=query.value.trim().toLowerCase().split(/\s+/);
 let count=0;
 stories.forEach((card,i)=>{
  const d=card.dataset;
  card.hidden=!( (city==='全部'||city===d.city) && (kind==='全部'||kind===d.kind||(kind==='本次安排'&&d.pick==='1')) && words.every(w=>wordlist[i].includes(w)) );
  if(!card.hidden)count++
 });
 q('#foundCount').textContent=count+' 篇';
 q('#nothing').hidden=count!==0;
 q('#primer').textContent=primerText[city];
}
query.oninput=findStories;
all('#discover .pills button').forEach(b=>b.onclick=()=>{
 b.parentNode.querySelectorAll('button').forEach(s=>s.setAttribute('aria-pressed',String(b===s)));findStories();
});
findStories();

sync();show();
})();
