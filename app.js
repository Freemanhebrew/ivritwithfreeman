const header=document.querySelector('header');const menu=document.querySelector('.menu');menu.addEventListener('click',()=>{const open=header.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Закрыть':'Меню'});document.addEventListener('keydown',event=>{if(event.key==='Escape'&&header.classList.contains('open')){header.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Меню';menu.focus()}});document.addEventListener('click',event=>{if(header.classList.contains('open')&&!header.contains(event.target)){header.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Меню'}});document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{header.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Меню'}));
document.querySelectorAll('[data-duration]').forEach(button=>button.addEventListener('click',()=>{const sixty=button.dataset.duration==='60';document.querySelectorAll('[data-duration]').forEach(b=>{b.classList.toggle('selected',b===button);b.setAttribute('aria-pressed',String(b===button))});document.querySelectorAll('.minutes').forEach(s=>s.textContent=sixty?'60':'45');document.querySelector('#plan1').textContent=sixty?'ФРИМАН СТАРТ':'ФРИМАН ЛАЙТ';document.querySelector('#plan2').textContent=sixty?'ФРИМАН ПРО':'ФРИМАН МЕДИУМ';document.querySelector('#price1').textContent=sixty?'1000':'800';document.querySelector('#price2').textContent=sixty?'1600':'1440';document.querySelector('#unit1').textContent=sixty?'250 ₪ за занятие':'200 ₪ за занятие';document.querySelector('#unit2').textContent=sixty?'200 ₪ за занятие':'180 ₪ за занятие'}));
const reviewCards=[...document.querySelectorAll('.quote-card')];
const reviewDialog=document.querySelector('#review-text');
const moreReviews=document.querySelector('.more-reviews');
let reviewType='all',showAll=false;
function renderReviews(){
 const matching=reviewCards.filter(card=>reviewType==='all'||card.dataset.category===reviewType);
 reviewCards.forEach(card=>{card.hidden=true;card.classList.remove('quote-featured');card.querySelector('.quote-watermark')?.remove()});
 matching.forEach((card,i)=>{card.hidden=!showAll&&i>=3;if(i===0){card.classList.add('quote-featured');const watermark=document.createElement('span');watermark.className='quote-watermark';watermark.setAttribute('aria-hidden','true');watermark.append(card.querySelector('.logo-mark').cloneNode(true));card.append(watermark)}});
 moreReviews.hidden=matching.length<=3;
 moreReviews.setAttribute('aria-expanded',String(showAll));
 moreReviews.textContent=showAll?'Свернуть отзывы ↑':'Показать ещё отзывы ↓';
}
document.querySelectorAll('[data-review]').forEach(button=>button.addEventListener('click',()=>{
 reviewType=button.dataset.review;showAll=false;
 document.querySelectorAll('[data-review]').forEach(tab=>{tab.classList.toggle('selected',tab===button);tab.setAttribute('aria-pressed',String(tab===button))});renderReviews();const grid=document.querySelector('#review-grid');if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){grid.classList.remove('filter-changing');requestAnimationFrame(()=>grid.classList.add('filter-changing'))}
}));
moreReviews.addEventListener('click',()=>{showAll=!showAll;renderReviews();if(!showAll)moreReviews.scrollIntoView({block:'nearest'})});
document.querySelector('#review-grid').addEventListener('click',event=>{
 const summary=event.target.closest('.quote-full summary');if(!summary)return;
 const card=summary.closest('.quote-card');const review=window.FREEMAN_REVIEWS.find(item=>item.id===card.dataset.id);if(!review)return;
 event.preventDefault();reviewDialog.querySelector('#review-text-title').textContent=review.category==='students'?'Об индивидуальных занятиях':'О подкасте «Фриман»';
 const body=reviewDialog.querySelector('.review-text-body');body.replaceChildren();
 review.text.split('\n\n').forEach(text=>{const paragraph=document.createElement('p');paragraph.textContent=text;body.append(paragraph)});
 reviewDialog.showModal();
});
reviewDialog.querySelector('.close-modal').addEventListener('click',()=>reviewDialog.close());
reviewDialog.addEventListener('click',event=>{if(event.target===reviewDialog){const bounds=reviewDialog.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)reviewDialog.close()}});
renderReviews();


// Motion enhances the page; all content remains readable without JavaScript.
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer=window.matchMedia('(hover: hover) and (pointer: fine)');
document.querySelectorAll('.button').forEach(button=>{const label=document.createElement('span');label.className='button-label';while(button.firstChild)label.append(button.firstChild);button.append(label);button.addEventListener('pointerdown',event=>{if(reduceMotion.matches)return;const bounds=button.getBoundingClientRect();const ripple=document.createElement('span');ripple.className='ripple';ripple.style.left=`${event.clientX-bounds.left}px`;ripple.style.top=`${event.clientY-bounds.top}px`;button.append(ripple);ripple.addEventListener('animationend',()=>ripple.remove(),{once:true});setTimeout(()=>ripple.remove(),900)})});
const revealItems=[...document.querySelectorAll('.reveal')];
if('IntersectionObserver' in window){
 if(!reduceMotion.matches){document.documentElement.classList.add('motion','hero-animate');document.querySelectorAll('.product-card').forEach((card,index)=>card.style.setProperty('--reveal-delay',`${index*90}ms`));const revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)return;const delay=entry.target.classList.contains('product-card')?parseInt(entry.target.style.getPropertyValue('--reveal-delay'))||0:0;setTimeout(()=>entry.target.classList.add('visible'),delay);revealObserver.unobserve(entry.target)})},{threshold:.07,rootMargin:'0px 0px -15px 0px'});revealItems.forEach(item=>revealObserver.observe(item));}
 const waveObserver=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('running',entry.isIntersecting&&!reduceMotion.matches)),{threshold:.15});document.querySelectorAll('.wave').forEach(wave=>waveObserver.observe(wave));
}
reduceMotion.addEventListener('change',()=>{if(reduceMotion.matches){document.documentElement.classList.remove('motion','hero-animate');document.querySelectorAll('.wave').forEach(w=>w.classList.remove('running'));revealItems.forEach(el=>el.classList.add('visible'))}});
document.querySelectorAll('.product-card').forEach(card=>{card.addEventListener('pointermove',event=>{if(reduceMotion.matches||!finePointer.matches)return;const r=card.getBoundingClientRect();const x=(event.clientX-r.left)/r.width;const y=(event.clientY-r.top)/r.height;card.style.setProperty('--tilt-x',`${(0.5-y)*3}deg`);card.style.setProperty('--tilt-y',`${(x-0.5)*4}deg`);card.style.setProperty('--spot-x',`${x*100}%`);card.style.setProperty('--spot-y',`${y*100}%`)});card.addEventListener('pointerleave',()=>{card.style.setProperty('--tilt-x','0deg');card.style.setProperty('--tilt-y','0deg')})});
const progress=document.querySelector('.reading-progress');const hero=document.querySelector('.hero');const portrait=document.querySelector('.hero .portrait');const navTargets=[...document.querySelectorAll('nav a')].map(link=>({link,section:document.querySelector(link.getAttribute('href'))})).filter(item=>item.section);let ticking=false;
function updateScroll(){const y=window.scrollY;const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.transform=`scaleX(${max>0?Math.min(1,y/max):0})`;header.classList.toggle('scrolled',y>25);if(!reduceMotion.matches&&finePointer.matches&&y<hero.offsetTop+hero.offsetHeight){portrait.style.transform=`translateY(${Math.min(y*.075,42)}px) scale(1.025)`}else{portrait.style.transform='none'}let active=null;navTargets.forEach(item=>{if(item.section.getBoundingClientRect().top<=window.innerHeight*.4)active=item});navTargets.forEach(item=>{item.link.classList.toggle('active',item===active);if(item===active)item.link.setAttribute('aria-current','location');else item.link.removeAttribute('aria-current')});ticking=false}
window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(updateScroll)}},{passive:true});window.addEventListener('resize',updateScroll,{passive:true});updateScroll();
document.querySelectorAll('[data-duration]').forEach(button=>button.addEventListener('click',()=>{if(reduceMotion.matches)return;const grid=document.querySelector('.lesson-grid');grid.classList.remove('changing');requestAnimationFrame(()=>{requestAnimationFrame(()=>grid.classList.add('changing'))})}));

// The compact teaching card opens its full description like a review.
const systemDialog=document.querySelector('#system-dialog');
const systemSummary=document.querySelector('.system-more summary');
const systemContent=document.querySelector('.system-expanded');
if(systemDialog&&systemSummary&&typeof systemDialog.showModal==='function'){
 systemDialog.querySelector('.system-dialog-body').append(systemContent.cloneNode(true));
 systemSummary.addEventListener('click',event=>{event.preventDefault();systemDialog.showModal()});
 systemDialog.querySelector('.close-modal').addEventListener('click',()=>systemDialog.close());
 systemDialog.addEventListener('click',event=>{if(event.target!==systemDialog)return;const r=systemDialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)systemDialog.close()});
}

// ===== 2027 update: episode catalog, demo player, level test, mobile call to action =====
(()=>{
const months=window.FREEMAN_MONTHS||[];const episodes=window.FREEMAN_EPISODES||[];
const LEVELS={b:'Бэт+',g:'Гимэль',d:'Далет+'};const FREE=new Set([15]);
const HEBREW=/([֐-׿](?:[֐-׿־׳״"'\- ]*[֐-׿])?)/;
function withHebrew(el,text){text.split(HEBREW).forEach((part,i)=>{if(!part)return;if(i%2){const b=document.createElement('bdi');b.lang='he';b.textContent=part;el.append(b)}else el.append(part)})}
function make(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;return el}

// --- live episode count: 72 in season 1, then 3 a month from September 2026 (1st, 11th and 21st, Israel time) ---
function israelNow(){return new Date(Date.now()+2*3600*1000)}
function epNow(){const d=israelNow();const months=(d.getUTCFullYear()-2026)*12+d.getUTCMonth()-8;const day=d.getUTCDate();return months<0?72:72+3*months+(day>=21?3:day>=11?2:1)}
function epWord(n){return n%10===1&&n%100!==11?'выпуск':[2,3,4].includes(n%10)&&![12,13,14].includes(n%100)?'выпуска':'выпусков'}
const EP=epNow();
document.querySelectorAll('[data-ep]').forEach(el=>{const k=el.dataset.ep;el.textContent=k==='n'?String(EP):k==='word'?epWord(EP):EP+' '+epWord(EP)});
function nextNote(){
 const d=israelNow();const day=d.getUTCDate();const MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
 const next=day<11?[11,d.getUTCMonth()]:day<21?[21,d.getUTCMonth()]:[1,(d.getUTCMonth()+1)%12];
 const known=Math.max(...episodes.map(e=>e.n));
 let t='Новые выпуски выходят 1, 11 и 21 числа. Следующий — '+next[0]+' '+MON[next[1]]+'.';
 if(EP>known)t+=' Выпуски №'+(known+1)+(EP>known+1?'–'+EP:'')+' уже в подписке, полный список — в боте.';
 return t}

// --- catalog ---
const list=document.querySelector('#episode-list');const filter=document.querySelector('.level-filter');const search=document.querySelector('#episode-search');
let season=2,level='all',query='';
function renderFilter(){
 const pool=episodes.filter(e=>months[e.month]?.season===season);
 filter.replaceChildren(...[['all','Все'],['b','Бэт+'],['g','Гимэль'],['d','Далет+']].flatMap(([key,name])=>{
  const count=key==='all'?pool.length:pool.filter(e=>e.level===key).length;if(!count)return[];
  const b=make('button',null,name);b.type='button';b.dataset.level=key;b.setAttribute('aria-pressed',String(key===level));b.append(make('small',null,String(count)));return[b]}));
}
function renderList(){
 const q=query.toLowerCase();
 const rows=episodes.filter(e=>months[e.month]?.season===season&&(level==='all'||e.level===level)&&(!q||String(e.n)===q||e.title.toLowerCase().includes(q)||e.text.toLowerCase().includes(q)));
 const out=[];let last=-1;
 rows.forEach(e=>{
  if(e.month!==last){last=e.month;const m=make('div','episode-month',months[e.month].label+' ');if(months[e.month].theme)m.append(make('span',null,'· '+months[e.month].theme));out.push(m)}
  const d=make('details','episode');const s=make('summary');s.append(make('span','ep-n','№'+e.n));
  const t=make('span','ep-title',e.title);if(FREE.has(e.n))t.append(make('span','episode-free','бесплатно'));s.append(t,make('span','lv lv-'+e.level,LEVELS[e.level]));
  const p=make('p');withHebrew(p,e.text);d.append(s,p);out.push(d)});
 if(!out.length)out.push(make('p','episode-empty','Ничего не нашлось. Попробуй другое слово или сбрось уровень.'));
 list.replaceChildren(...out);list.scrollTop=0;
}
function showSeason(next){
 season=next;document.querySelectorAll('.season-tabs [role=tab]').forEach(tab=>{const on=Number(tab.dataset.season)===season;tab.setAttribute('aria-selected',String(on));tab.tabIndex=on?0:-1;if(on)list.setAttribute('aria-labelledby',tab.id)});
 document.querySelectorAll('.archive-offer').forEach(o=>o.hidden=Number(o.dataset.for)!==season);
 const note=document.querySelector('.episode-next');if(note){note.hidden=season!==2;note.textContent=nextNote()}
 if(level!=='all'&&!episodes.some(e=>months[e.month]?.season===season&&e.level===level))level='all';
 renderFilter();renderList();
}
if(list&&filter&&episodes.length){
 document.querySelectorAll('.season-tabs [role=tab]').forEach(tab=>{tab.addEventListener('click',()=>showSeason(Number(tab.dataset.season)));tab.addEventListener('keydown',ev=>{if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){ev.preventDefault();const other=document.querySelector(`.season-tabs [data-season="${tab.dataset.season==='1'?2:1}"]`);other.focus();other.click()}})});
 filter.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;level=b.dataset.level;filter.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderList()});
 let timer;search.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(()=>{query=search.value.trim();renderList()},120)});
 showSeason(2);
}
window.freemanShowEpisodes=(s,l)=>{level=l||'all';query='';if(search)search.value='';showSeason(s);document.querySelector('#archive')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};

// --- demo player ---
const audio=document.querySelector('#demo-audio');const player=document.querySelector('.player');
if(audio&&player){
 const play=player.querySelector('.player-play');const seek=player.querySelector('#player-seek');const cur=player.querySelector('#player-cur');const dur=player.querySelector('#player-dur');const speed=player.querySelector('.player-speed');
 const fmt=t=>{t=Math.max(0,Math.floor(t||0));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
 const paint=()=>{const max=Number(seek.max)||1;seek.style.setProperty('--p',(Number(seek.value)/max*100)+'%');cur.textContent=fmt(seek.value)};
 let dragging=false;
 play.addEventListener('click',()=>{if(audio.paused){player.classList.add('loading');audio.play().catch(()=>{player.classList.remove('loading');cur.textContent='Не удалось включить звук'})}else audio.pause()});
 audio.addEventListener('playing',()=>{player.classList.remove('loading');player.classList.add('playing');play.setAttribute('aria-label','Пауза')});
 audio.addEventListener('pause',()=>{player.classList.remove('playing','loading');play.setAttribute('aria-label','Слушать выпуск')});
 audio.addEventListener('waiting',()=>player.classList.add('loading'));
 audio.addEventListener('loadedmetadata',()=>{seek.max=Math.floor(audio.duration);dur.textContent=fmt(audio.duration)});
 audio.addEventListener('timeupdate',()=>{if(dragging)return;seek.value=Math.floor(audio.currentTime);paint()});
 audio.addEventListener('ended',()=>{seek.value=0;paint()});
 seek.addEventListener('input',()=>{dragging=true;paint()});
 seek.addEventListener('change',()=>{dragging=false;const t=Number(seek.value);if(audio.readyState>0)audio.currentTime=t;else{audio.addEventListener('loadedmetadata',()=>{audio.currentTime=t},{once:true});audio.load()}});
 const rates=[1,1.25,1.5,.75];speed.addEventListener('click',()=>{const next=rates[(rates.indexOf(audio.playbackRate)+1)%rates.length]||1;audio.playbackRate=next;speed.textContent=String(next).replace('.',',')+'×'});
 paint();
}

// --- level test ---
const quiz=document.querySelector('#quiz');
const QUESTIONS=[
 {t:'Как сказать «Я живу в Тель-Авиве», если говорит женщина?',o:['אני גר בתל אביב','אני גרה בתל אביב','אני גרים בתל אביב'],a:1},
 {t:'Вставь глагол:',he:'אתמול אנחנו ___ סרט.',o:['נראה','רואים','ראינו'],a:2},
 {t:'Вставь предлог:',he:'הוא זקוק ___ עזרה.',o:['ב','ל','את'],a:1},
 {t:'Вставь пропущенное:',he:'אילו ___ זמן, הייתי בא.',o:['יש לי','היה לי','יהיה לי'],a:1},
 {t:'Какое слово подходит?',he:'___ שהתאמצתי, לא הצלחתי.',o:['בגלל','כדי','למרות'],a:2},
 {t:'Что значит это выражение?',he:'לגלגל עיניים',o:['закатывать глаза','строить глазки','внимательно смотреть'],a:0}];
const RESULTS=[
 {min:0,letter:'א',name:'Алеф',text:'Подкаст и тренажёр пока будут сложноваты. Я готовлю подкаст для начинающих: запишись в лист ожидания, и бот напишет, когда он выйдет.',main:['В лист ожидания','https://t.me/freemanpodcast_bot?start=wait_quiz'],second:['Написать мне','https://t.me/Andreas_Free']},
 {min:2,letter:'ב',name:'Бэт',text:'Тебе подойдут тренажёр «Одна буква решает» и практикум «Иврит без зажимов». А слушать удобно начать с 20 выпусков уровня бэт+ из архива.',main:['К тренажёру','#trainer'],second:['Выпуски бэт+',()=>window.freemanShowEpisodes(1,'b')]},
 {min:4,letter:'ג',name:'Гимэль',text:'Подкаст — твой формат: живой иврит, материалы к каждому выпуску и чат, где я отвечаю на иврите. Начни с бесплатного выпуска.',main:['Послушать выпуск','#listen'],second:['Тарифы подписки','#subscribe']},
 {min:6,letter:'ד',name:'Далет и выше',text:'Тебе по силам самые сложные выпуски далет+. Для рывка в свободной речи подойдут индивидуальные занятия.',main:['Выпуски далет+',()=>window.freemanShowEpisodes(2,'d')],second:['Индивидуальные занятия','#lessons']}];
if(quiz){
 let step=0,score=0,busy=false;
 function link(cls,[label,target]){if(typeof target==='function'){const b=make('button',cls,label);b.type='button';b.addEventListener('click',target);return b}const a=make('a',cls,label);a.href=target;if(target.startsWith('http')){a.target='_blank';a.rel='noopener'}return a}
 function render(){
  quiz.replaceChildren();
  const head=make('div','quiz-step');const bar=make('div','quiz-bar');const fill=make('i');bar.append(fill);
  if(step>=QUESTIONS.length){
   const r=[...RESULTS].reverse().find(x=>score>=x.min);head.append(make('span',null,'Результат'),make('span',null,score+' из '+QUESTIONS.length));fill.style.width='100%';
   const box=make('div','quiz-result');const lv=make('div','quiz-level');const letter=make('span',null,r.letter);letter.lang='he';lv.append(letter,'Ориентир: '+r.name);
   const acts=make('div','actions');acts.append(link('button gold-bg',r.main),link('button quiet-button',r.second));
   const again=make('button','quiz-again','Пройти заново');again.type='button';again.addEventListener('click',()=>{step=0;score=0;render();quiz.querySelector('button')?.focus()});
   box.append(lv,make('h3',null,r.name==='Алеф'?'Пока рановато для подкаста':'Твой старт — '+r.name.toLowerCase()),make('p',null,r.text),acts);quiz.append(head,bar,box,again);return}
  const q=QUESTIONS[step];head.append(make('span',null,'Вопрос '+(step+1)+' из '+QUESTIONS.length),make('span',null,'ориентир, не экзамен'));fill.style.width=(step/QUESTIONS.length*100)+'%';
  const title=make('p','quiz-q',q.t);if(q.he){title.append(document.createElement('br'));const he=make('span',null,q.he);he.lang='he';he.dir='rtl';title.append(he)}
  const opts=make('div','quiz-opts');q.o.forEach((text,i)=>{const b=make('button');b.type='button';b.dataset.i=i;b.append(make('b',null,'АБВ'[i]));const t=make('span',null,text);if(/[֐-׿]/.test(text)){t.lang='he';t.dir='rtl'}b.append(t);opts.append(b)});
  quiz.append(head,bar,title,opts);
 }
 quiz.addEventListener('click',ev=>{const b=ev.target.closest('.quiz-opts button');if(!b||busy)return;busy=true;const q=QUESTIONS[step];const pick=Number(b.dataset.i);
  quiz.querySelectorAll('.quiz-opts button').forEach((x,i)=>{x.disabled=true;if(i===q.a)x.classList.add('right')});if(pick===q.a)score++;else b.classList.add('wrong');
  setTimeout(()=>{busy=false;step++;render();quiz.querySelector('.quiz-opts button, .quiz-result a, .quiz-result button')?.focus({preventScroll:true})},matchMedia('(prefers-reduced-motion: reduce)').matches?150:700)});
 render();
}

// --- mobile call to action: visible between the hero and the podcast, hidden near the footer ---
const cta=document.querySelector('.mobile-cta');
if(cta&&'IntersectionObserver' in window){
 const seen=new Map();const update=()=>{const show=![...seen.values()].some(Boolean)&&window.scrollY>200;cta.classList.toggle('show',show);cta.setAttribute('aria-hidden',String(!show));cta.querySelector('a').tabIndex=show?0:-1};
 const ctaObserver=new IntersectionObserver(entries=>{entries.forEach(e=>seen.set(e.target,e.isIntersecting));update()},{threshold:0});
 ['.hero','#podcast','#subscribe','footer','.final-cta'].forEach(sel=>{const el=document.querySelector(sel);if(el)ctaObserver.observe(el)});
}
})();
// --- lessons: Telegram chat opens with a ready message for the chosen package ---
(()=>{
const PLANS={1:{45:['Фриман Лайт',4],60:['Фриман Старт',4]},2:{45:['Фриман Медиум',8],60:['Фриман Про',8]}};
function update(min){document.querySelectorAll('.lesson-chat').forEach(a=>{const [name,count]=PLANS[a.dataset.plan][min];
 const text='Здравствуйте, Андрей! Хочу обсудить индивидуальные занятия: пакет «'+name+'», '+count+(count===4?' занятия':' занятий')+' в месяц по '+min+' минут. Мой уровень: ';
 a.href='https://t.me/Andreas_Free?text='+encodeURIComponent(text)})}
document.querySelectorAll('[data-duration]').forEach(b=>b.addEventListener('click',()=>update(b.dataset.duration==='60'?60:45)));
})();
// --- hero: short real quotes from reviews.js, one at a time ---
(()=>{
const box=document.querySelector('.hero-quote');const all=window.FREEMAN_REVIEWS||[];if(!box||!all.length)return;
const PICK=['podcast1','student1','podcast2b','student3','podcast3a','student6'];
const items=PICK.map(id=>all.find(r=>r.id===id)).filter(Boolean);if(items.length<2)return;
const q=box.querySelector('blockquote'),src=box.querySelector('.hero-quote-src'),dots=box.querySelector('.hero-quote-dots');
dots.replaceChildren(...items.map(()=>document.createElement('i')));
let i=0,timer=null;
function show(n){i=n%items.length;const r=items[i];box.classList.remove('swap');void box.offsetWidth;box.classList.add('swap');
 q.textContent=r.excerpt;src.textContent=r.category==='students'?'Из отзыва об индивидуальных занятиях':'Из отзыва о подкасте';
 [...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i))}
function start(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;stop();timer=setInterval(()=>show(i+1),6500)}
function stop(){clearInterval(timer)}
box.addEventListener('mouseenter',stop);box.addEventListener('mouseleave',start);box.addEventListener('focusin',stop);box.addEventListener('focusout',start);
show(0);start();
})();
// --- phones: long lists fold into tappable items ---
(()=>{
const mq=matchMedia('(max-width:800px)');
const incl=document.querySelector('.podcast-inclusions');
if(incl){
 incl.querySelectorAll('li').forEach((li,k)=>{const h=li.querySelector('h4');const p=li.querySelector('p');if(!h||!p)return;
  const id='incl-'+k;p.id=id;h.setAttribute('aria-controls',id);
  const toggle=()=>{if(!mq.matches)return;const open=li.classList.toggle('open');h.setAttribute('aria-expanded',String(open))};
  h.addEventListener('click',toggle);h.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();toggle()}})});
 const sync=()=>{incl.classList.toggle('folded',mq.matches);incl.querySelectorAll('li').forEach((li,k)=>{const h=li.querySelector('h4');if(!h)return;
  if(mq.matches){h.setAttribute('role','button');h.tabIndex=0;if(k===0)li.classList.add('open');h.setAttribute('aria-expanded',String(li.classList.contains('open')))}
  else{h.removeAttribute('role');h.removeAttribute('tabindex');h.removeAttribute('aria-expanded')}})};
 sync();mq.addEventListener('change',sync);
}
const lists=[...document.querySelectorAll('.guide-copy .check-list')];
lists.forEach(list=>{const items=[...list.children];if(items.length<=4)return;
 const more=document.createElement('button');more.type='button';more.className='list-more';
 const set=open=>{list.classList.toggle('clipped',!open);more.textContent=open?'Свернуть':'Показать все '+items.length;more.setAttribute('aria-expanded',String(open))};
 let open=false;more.addEventListener('click',()=>{open=!open;set(open)});list.after(more);set(false)});
})();
// --- formats: pick by goal and level, product + pair ---
(()=>{
const box=document.getElementById('fx-result');if(!box)return;
const tiles=[...document.querySelectorAll('.fx-tile .button')].map(a=>a.getAttribute('href'));
const ext=h=>/^https?:/.test(h);
const P={
 gui:{img:'product-guide-660.webp',lv:['b','Бэт+'],name:'Практикум «Иврит без зажимов»',price:'59 ₪',ps:'один раз, навсегда',cta:'Купить',href:tiles[0],n:59},
 buk:{img:'product-bukva-card-700.webp',pos:'buk',lv:['b','Бэт+'],name:'Тренажёр «Одна буква решает»',price:'119 ₪',ps:'один раз, навсегда',cta:'Купить',href:tiles[1],n:119},
 sub:{img:'product-podcast-660.webp',lv:['g','Гимэль+'],name:'Подписка на подкаст',price:'225 ₪',ps:'первый месяц, дальше 250 ₪',cta:'Выбрать тариф',href:tiles[2],n:225},
 arc:{img:'product-archive-660.webp',lv:['b','Бэт+'],name:'Архив сезона 1',price:'1490 ₪',ps:'один раз, навсегда',cta:'Купить архив',href:tiles[3],n:1490},
 les:{img:'freeman-talk-560.webp',pos:'les',lv:['range','Бэт — hэй'],name:'Индивидуальные занятия',price:'от 800 ₪',ps:'в месяц, 4 занятия',cta:'Обсудить занятия',href:tiles[4]}
};
const plural=(n,a,b,c)=>{const m=n%10,h=n%100;return m===1&&h!==11?a:m>=2&&m<=4&&(h<12||h>14)?b:c};
const epN=()=>{const t=document.querySelector('[data-ep="n"]');const n=parseInt(t&&t.textContent,10);return n>0?n:83};
const SUBGAIN=()=>{const n=epN();return `Сразу ${n} ${plural(n,'выпуск','выпуска','выпусков')}: в первый месяц это <b>меньше 3 ₪ за выпуск</b>.`};
const ARCGAIN='<b>Дешевле полугода подписки</b> (1500 ₪), а остаётся навсегда.';
const BUKGAIN='<b>Дешевле одного занятия</b>, и остаётся навсегда.';
const R={
 listen:{
  b:['arc','Выпуски с пометкой бэт+ проще остальных: с них удобно начать и слушать в своём темпе.',ARCGAIN,'buk','Пока слушаешь, тренажёр закрепит то, на чём спотыкаются на уровне бэт.'],
  g:['sub','Три новых выпуска в месяц держат иврит в привычке, а в чате можно разобрать то, что непонятно.',SUBGAIN,'buk','Подкаст учит понимать, тренажёр убирает мелкие ошибки, которые слышно в речи.'],
  d:['sub','Тебе открыты все выпуски, включая самые сложные, а в чате можно обсуждать темы голосом.','3 месяца сразу: <b>650 ₪, на 100 ₪ меньше</b>, чем три месяца по 250 ₪.','gui','Понимать ты уже умеешь. Практикум поможет так же свободно отвечать.']},
 speak:{
  b:['gui','24 готовые связки, чтобы выиграть время, вежливо возразить и закончить мысль.','7 дней по 15 минут, <b>около 8 ₪ в день</b>.','les','Связки лучше всего закрепляются в живом разговоре с преподавателем.'],
  g:['gui','24 связки, которые снимают паузы в разговоре. Неделя, и они начинают звучать сами.','<b>В 3 раза дешевле</b> одного индивидуального занятия.','sub','Подкаст даст темы и слова, о которых теперь легко говорить.'],
  d:['les','На твоём уровне свободу речи быстрее всего даёт живая практика с обратной связью.','В пакете из 8 занятие дешевле: <b>180 ₪ вместо 200</b> (45 минут).','gui','Практикум подготовит связки, которые потом можно отработать на занятиях.']},
 errors:{
  b:['buk','4 темы, в которых ошибаются даже уверенно говорящие. Сразу видишь ответ и разбор.',BUKGAIN,'gui','Вместе 178 ₪: говорить правильно и без пауз.'],
  g:['buk','59 заданий на частые ошибки с разбором и озвучкой фраз.',BUKGAIN,'sub','В выпусках подкаста ты услышишь эти же слова в живой речи.'],
  d:['buk','Даже на продвинутом уровне эти ошибки остаются. Тренажёр убирает их за пару вечеров.',BUKGAIN,'les','Остальное поймает преподаватель: точечно, на твоих ошибках.']},
 personal:{
  b:['les','Программа под твой уровень, сопровождение между занятиями и авторские материалы.','В пакете из 8 занятие дешевле: <b>180 ₪ вместо 200</b> (45 минут).','buk','Между занятиями тренажёр закрепит пройденное.'],
  g:['les','Программа под тебя, темы из подкастов и разбор твоих ошибок.','В пакете из 8 занятие дешевле: <b>200 ₪ вместо 250</b> (60 минут).','sub','Между занятиями выпуски держат иврит в привычке, а темы из них можно обсуждать на уроках.'],
  d:['les','Сложные темы, этимология и свобода речи в разговоре один на один.','В пакете из 8 занятие дешевле: <b>200 ₪ вместо 250</b> (60 минут).','sub','Выпуски дают материал для разговоров на занятиях.']},
 forever:{
  b:['arc','72 выпуска с приложением «Мой архив»: поиск по темам и уровням, путь по шагам.',ARCGAIN,'buk','Тоже навсегда: тренажёр к выпускам бэт+.'],
  g:['arc','72 выпуска первого сезона, без ежемесячных платежей.',ARCGAIN,'buk','Тоже навсегда: закрепит грамматику, которая звучит в выпусках.'],
  d:['arc','72 выпуска первого сезона: занимайся в своём темпе, когда удобно.',ARCGAIN,'gui','Тоже навсегда: практикум для свободной речи.']}
};
let goal='listen',level='g',unsure=false;
const lvH=l=>`<span class="lv lv-${l[0]}">${l[1]}</span>`;
const aH=(p,cls)=>`<a class="button ${cls}" href="${p.href}"${ext(p.href)?' target="_blank" rel="noopener"':''}>${p.cta}</a>`;
const img=p=>`<img class="fx-img${p.pos?' pos-'+p.pos:''}" src="assets/${p.img}" alt="" width="1200" height="560" loading="lazy">`;
function render(){
 const [m,why,gain,pk,pw]=R[goal][level];const a=P[m],b=P[pk];const g=typeof gain==='function'?gain():gain;
 const sum=a.n&&b.n?`Вместе: <b>${a.n+b.n} ₪</b>${m==='sub'||pk==='sub'?' в первый месяц':''}.`:'Можно начать с одного и добавить второе позже.';
 const tail=unsure?'Не уверен в уровне? <a href="#level">Пройди тест за минуту</a>':'Сначала хочешь послушать? <a href="#listen">Бесплатный выпуск</a>';
 box.innerHTML=`<div class="fx-result">
 <article class="fx-main">${img(a)}<div class="fx-in"><span class="fx-step">Шаг 1 · начни с этого</span><h4>${a.name}</h4>${lvH(a.lv)}
  <p class="fx-why">${why}</p><p class="fx-gain">${g}</p>
  <div class="fx-buy"><div class="fx-price">${a.price}<small>${a.ps}</small></div>${aH(a,'gold-bg')}</div></div></article>
 <article class="fx-pair">${img(b)}<div class="fx-in"><span class="fx-step">Шаг 2 · в пару</span><h4>${b.name}</h4>${lvH(b.lv)}<p class="fx-why">${pw}</p>
  <div class="fx-buy"><div class="fx-price">${b.price}<small>${b.ps}</small></div>${aH(b,'fx-line')}</div></div></article>
 <p class="fx-total"><span>${sum}</span><span>${tail}</span></p></div>`;
}
function bind(id,fn){const cs=[...document.querySelectorAll('#'+id+' .fx-chip')];cs.forEach(c=>c.addEventListener('click',()=>{cs.forEach(x=>x.setAttribute('aria-pressed',String(x===c)));fn(c);render()}))}
bind('fx-goals',c=>{goal=c.dataset.g});bind('fx-levels',c=>{level=c.dataset.l;unsure=c.hasAttribute('data-unsure')});
render();
})();
