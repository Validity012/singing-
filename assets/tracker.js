'use strict';
(function tracker(){
const stages=['Matching pitch','Breathing','Finding tone','Singing songs','Harmony & blend']
const ratings=['Hard today','Getting there','Comfortable','Felt great'],statuses=['Learning','Rehearsing','Ready to share']
const $=s=>document.querySelector(s),book=$('#book'),dialog=$('dialog'),form=$('#editor'),notice=$('#notice')
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const today=()=>{let d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
const time=d=>Date.parse(d+'T00:00:00Z')
const shift=(d,n)=>new Date(time(d)+86400000*n).toISOString().slice(0,10)
const monday=d=>shift(d,-((new Date(time(d)).getUTCDay()+6)%7))
const validDate=d=>typeof d==='string'&&/^[1-9]\d{3}-\d\d-\d\d$/.test(d)&&Number.isFinite(time(d))&&shift(d,0)===d
const str=s=>typeof s==='string'&&s.length<=5000
const name=s=>str(s)&&!!s.trim()&&s.length<=80
const unique=a=>new Set(a).size===a.length
const keys=(x,k)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).sort().join(' ')===k.split(' ').sort().join(' ')
const measure=x=>str(x)&&(x===''||(/^-?\d+(\.\d+)?$/.test(x)&&Number.isFinite(+x)))
function valid(p){
 return keys(p,'name logs songs weeks done')&&name(p.name)&&['logs','songs','weeks','done'].every(k=>Array.isArray(p[k]))&&
 unique(p.done)&&p.done.every(x=>stages.includes(x))&&
 p.logs.every(x=>keys(x,'date minutes focus rating note cents')&&validDate(x.date)&&Number.isInteger(x.minutes)&&x.minutes>0&&x.minutes<=1440&&name(x.focus)&&ratings.includes(x.rating)&&str(x.note)&&measure(x.cents))&&
 p.songs.every(x=>keys(x,'title status note')&&name(x.title)&&statuses.includes(x.status)&&str(x.note))&&unique(p.songs.map(x=>x.title))&&
 p.weeks.every(x=>keys(x,'date better stuck')&&validDate(x.date)&&monday(x.date)===x.date&&str(x.better)&&str(x.stuck)&&!!(x.better.trim()||x.stuck.trim()))&&unique(p.weeks.map(x=>x.date))
}
function parse(raw){
 const b=JSON.parse(raw)
 if(!keys(b,'version active profiles')||b.version!==1||!Array.isArray(b.profiles)||!b.profiles.every(valid)||!unique(b.profiles.map(p=>p.name.toLowerCase()))||!Number.isInteger(b.active)||b.active<0||b.active>=Math.max(1,b.profiles.length))throw Error('Invalid songbook')
 return b
}
const key='duet.v1',empty=()=>({version:1,profiles:[],active:0})
let db=empty(),tab='logs',offset=0,locked=false
const current=()=>db.profiles[db.active]
function warn(){ $('#warning').textContent='Storage unavailable. Changes live only in this tab. Export before leaving or reloading.' }
try{
 const raw=localStorage.getItem(key)
 if(raw!==null){try{db=parse(raw)}catch{locked=true;$('#warning').textContent='Saved data unreadable. New entries are temporary until you import a valid backup.'}}
 if(!locked){localStorage.setItem(key+'.probe','1');localStorage.removeItem(key+'.probe')}
}catch{warn()}
function save(){
 if(!locked)try{localStorage.setItem(key,JSON.stringify(db));$('#warning').textContent=''}catch{warn()}
 render()
}
function button(action,label,i=-1,primary=false){return `<button class="${primary?'':'light'}" data-action="${action}" data-i="${i}">${label}</button>`}
const options=(arr,v)=>arr.map(x=>`<option ${x===v?'selected':''} value="${esc(x)}">${esc(x)}</option>`).join('')
const tabs={logs:'Practice',songs:'Songs',weeks:'Check-ins',progress:'Progress'}
function render(){
 const p=current()
 if(!p){book.innerHTML=`<section class="strip split"><div><h2>Start with one rehearsal.</h2><p>Even five minutes counts. Add your name and a few words about today. Friends can keep separate entries on this browser.</p>${button('logs','Log my first practice →',-1,true)}</div><img src="assets/birds.svg" alt=""></section>`;return}
 book.innerHTML=`<div class="row"><label>Current singer<select id="singer">${options(db.profiles.map(x=>x.name),p.name)}</select></label>${button('profile','+ Add singer')}</div>
 <div class="actions">${Object.entries(tabs).map(([k,v])=>`<button class="light" data-action="tab" data-tab="${k}" aria-pressed="${k===tab}">${v}</button>`).join('')}</div><section id="view">${tab==='progress'?progress(p):journal(p)}</section>`
 $('#singer').onchange=e=>{db.active=e.target.selectedIndex;tab='logs';offset=0;save()}
}
function journal(p){
 const [title,add,hint]={
 logs:['Practice notes','+ Log practice','Start with a few minutes. What felt easier?'],
 songs:['Songs in progress','+ Add song','Pick a song you all enjoy. Save a line to work on next time.'],
 weeks:['Weekly reflections','+ Check in','One reflection per Monday–Sunday week. What changed?']
 }[tab]
 const list=p[tab].map((x,i)=>({x,i})).sort((a,b)=>tab==='songs'?0:b.x.date.localeCompare(a.x.date)||b.i-a.i)
 return `<div class="strip"><div class="row"><h2>${title}</h2>${button(tab,add,-1,true)}</div>${list.length?'':`<p>${hint}</p>`}</div>`+
 list.map(({x,i})=>`<article>${tab==='weeks'?`<h3>Week of ${x.date}</h3><p class="note"><b>Improved</b>　${esc(x.better)}</p><p class="note"><b>Still tricky</b>　${esc(x.stuck)}</p>`:
 `<div class="tag">${tab==='songs'?x.status:x.date+' · '+x.minutes+' min · '+x.rating}</div><h3>${esc(x.focus??x.title)}</h3><p class="note">${esc(x.note)}</p>${x.cents?`<p>Pitch error · ${esc(x.cents)} cents</p>`:''}`}
 <div class="actions">${button(tab,'Edit',i)}${button('remove','Delete',i)}</div></article>`).join('')
}
function progress(p){
 const totals=new Map(),now=monday(today())
 for(const x of p.logs){
  const d=monday(x.date),v=totals.get(d)||[0,0]
  totals.set(d,[v[0]+x.minutes,v[1]+1])
 }
 let streak=0
 while(totals.has(shift(now,-7*streak)))streak++
 const dates=Array.from({length:8},(_,i)=>shift(now,(i-7-offset)*7))
 function chart(label,j){
  const values=dates.map(d=>totals.get(d)?.[j]||0),max=Math.max(1,...values)
  return `<article><h3>${label}</h3>${dates.map((d,i)=>`<div class="bar"><time datetime="${d}">${new Date(time(d)).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})}</time><span class="track"><i style="width:${100*values[i]/max}%"></i></span><strong>${values[i]}</strong></div>`).join('')}</article>`
 }
 return `<h2>Practice over time</h2>${p.logs.length?`<p>Current streak · <b>${streak} ${streak===1?'week':'weeks'}</b> with practice through this week.</p>
 <div class="actions">${p.logs.some(x=>x.date<dates[0])?button('past','← Earlier'):''}${offset?button('next','Later →'):''}</div>
 <small>Weeks starting Monday · ${dates[0]} to ${dates[7]}</small><div class="grid">${chart('Minutes per week',0)}${chart('Sessions per week',1)}</div>`:'<p>Log a session to see your weekly practice and streak.</p>'}
 <section class="strip"><h2>${p.done.length===5?'All five stages complete!':`Stages complete · ${p.done.length} of 5`}</h2><p>Tick a stage when its readiness cue feels familiar.</p>${stages.map((s,i)=>`<label><input type="checkbox" data-step="${i}" ${p.done.includes(s)?'checked':''}>${s}</label>`).join('')}<a href="learn.html">Review the drills →</a></section>`
}
book.onchange=e=>{
 if(e.target.dataset.step===undefined)return
 const p=current(),i=e.target.dataset.step,s=stages[i]
 p.done=e.target.checked?[...p.done,s]:p.done.filter(x=>x!==s)
 save();$(`[data-step="${i}"]`).focus()
}
book.onclick=e=>{
 const {action:a,i,tab:t}=e.target.dataset
 if(!a)return
 if(a==='tab'){tab=t;render();$(`[data-tab="${tab}"]`).focus()}
 else if(a==='remove'){if(confirm('Delete this entry?')){current()[tab].splice(+i,1);save()}}
 else if(a==='past'||a==='next'){offset+=a==='past'?8:-8;render()}
 else edit(a,+i)
}
function edit(kind,i){
 const p=current(),x=p?.[kind]?.[i]||{},first=!p||kind==='profile'
 const field=(k,label,type='text',attrs='',v=x[k]??'')=>`<label>${label}<input name="${k}" type="${type}" value="${esc(v)}" ${attrs}></label>`
 const area=(k,label)=>`<label>${label}<textarea name="${k}" maxlength="5000">${esc(x[k])}</textarea></label>`
 const select=(k,label,values,v=x[k])=>`<label>${label}<select name="${k}">${options(values,v)}</select></label>`
 const date=field('date',kind==='weeks'?'Any day in the week':'Practice date','date',`required min="1000-01-06" max="${today()}"`,x.date||today())
 const suggested=/^#step[0-4]$/.test(location.hash)?stages[+location.hash.at(-1)]:stages[0]
 const focus=[...new Set([...stages,...(p?.songs||[]).map(s=>s.title),...(x.focus?[x.focus]:[])])]
 form.innerHTML=`<h2 id="heading">${i<0?'New':'Edit'} ${{profile:'singer',logs:'practice',songs:'song',weeks:'check-in'}[kind]}</h2>`+
 (first?field('name','Singer name','text','required maxlength="80"'):'')+
 (kind==='logs'?date+field('minutes','Minutes','number','required min="1" max="1440"')+select('focus','Stage or song',focus,x.focus??suggested)+select('rating','How did it feel?',ratings)+area('note','Practice note (optional)')+field('cents','Optional · pitch error in cents','text','maxlength="40" inputmode="decimal"'):
 kind==='songs'?field('title','Song title','text','required maxlength="80"')+select('status','Status',statuses)+area('note','Song notes'):
 kind==='weeks'?date+area('better','What improved?')+area('stuck','What still feels stuck?'):'')+
 '<div class="error" role="alert" id="problem"></div><div class="actions"><button>Save</button><button class="light" type="button" id="cancel">Cancel</button></div>'
 $('#cancel').onclick=()=>dialog.close()
 form.onsubmit=e=>{
  e.preventDefault()
  const data=Object.fromEntries(new FormData(form))
  const fail=m=>$('#problem').textContent=m
  if(first){
   data.name=data.name.trim()
   if(!name(data.name)||db.profiles.some(q=>q.name.toLowerCase()===data.name.toLowerCase()))return fail('Choose a unique singer name.')
  }
  if(kind==='logs'){
   data.minutes=Number(data.minutes);data.cents=data.cents.trim()
   if(!measure(data.cents))return fail('Use a decimal number such as 12.5 or leave cents blank.')
  }
  if(kind==='songs'){
   data.title=data.title.trim()
   if(!name(data.title)||p.songs.some((s,j)=>j!==i&&s.title===data.title))return fail('Give this song a unique title.')
  }
  if(kind==='weeks'){
   data.date=monday(data.date)
   if(!data.stuck.trim()&&!data.better.trim())return fail('Write at least one reflection.')
   if(p.weeks.some((w,j)=>j!==i&&w.date===data.date))return fail('That week already has a check-in. Edit it instead.')
  }
  if(first){
   db.active=db.profiles.push({name:data.name,logs:[],songs:[],weeks:[],done:[]})-1
   delete data.name;tab='logs';offset=0
  }
  if(kind!=='profile'){
   const list=current()[kind]
   if(i<0)list.push(data);else list[i]=data
  }
  dialog.close();save()
 }
 dialog.showModal()
}
const serialize=()=>JSON.stringify(db,null,2)
$('#download').onclick=()=>{
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([serialize()],{type:'application/json'}))
 link.download='duet-'+today()+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(serialize());notice.textContent='All profiles copied.'}
 catch{$('#json').value=serialize();$('#json').select();notice.textContent='Clipboard unavailable. Copy the selected text manually.'}
}
function restore(raw){
 let next
 try{next=parse(raw)}catch{notice.textContent='Invalid Duet backup. No data changed.';return}
 if(!confirm('Replace all local profiles with '+next.profiles.length+' from this backup?'))return
 db=next;tab='logs';offset=0;locked=false;save();notice.textContent='Backup imported.';$('#json').value=''
}
$('#restore').onclick=()=>restore($('#json').value)
$('#file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return
 notice.textContent='Reading file…'
 try{restore(await f.text())}catch{notice.textContent='Could not read this file.'}
 e.target.value='';if(notice.textContent==='Reading file…')notice.textContent='Import cancelled.'
}
render()
})()
