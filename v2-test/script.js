/* TryShot V2：攝影器材「先試再買」共享服務原型
   任務、成功條件、問卷與測試碼格式和 V1 相同，兩版結果可以直接比較。
   器材、價格、取件點都是假資料；器材與夜景為自製 3D 算圖。 */
{
'use strict';

/* ---------- 假資料 ---------- */
const MOUNT_NAME={E:'Sony E 卡口',RF:'Canon RF 卡口',Z:'Nikon Z 卡口',X:'Fujifilm X 卡口',L:'L 卡口',fixed:'鏡頭固定'};
const MOUNT_SHORT={E:'Sony',RF:'Canon',Z:'Nikon',X:'Fujifilm',L:'L 卡口'};
const MY_MOUNTS=[['','還不確定'],['E','Sony 相機（E 卡口）'],['RF','Canon 相機（RF 卡口）'],['Z','Nikon 相機（Z 卡口）'],['X','Fujifilm 相機（X 卡口）'],['L','Sigma、Panasonic、Leica 相機（L 卡口）']];
const CAT_NAME={camera:'相機',prime:'定焦鏡',zoom:'變焦鏡',cine:'電影攝影機'};
const TAGS=['夜景','人像','演唱會','旅行','街拍','風景','星空','錄影'];
const SUBJECTS=['夜景','演唱會','人像','旅行','街拍'];

const ITEMS=[
 {id:'sigma-bf',name:'Sigma BF',kind:'body',cat:'camera',mount:'L',tags:['街拍','旅行'],price:1200,value:65000,award:'2026 Red Dot 最佳設計',tone:'silver',sensor:'全片幅',desc:'2026 年拿下 Red Dot 最佳設計的全片幅相機。外型極簡，適合街拍和旅行時隨身帶著。'},
 {id:'fuji-gfx100rf',name:'Fujifilm GFX100RF',kind:'fixed',cat:'camera',mount:'fixed',tags:['街拍','風景'],price:1800,value:160000,award:'2026 Red Dot 最佳設計',tone:'silver',sensor:'中片幅',desc:'中片幅感光元件搭配固定鏡頭。想先體驗高畫素風景與街拍的質感，再決定要不要入手。'},
 {id:'nikon-zr',name:'Nikon ZR',kind:'cine',cat:'cine',mount:'Z',tags:['錄影'],price:1500,value:75000,award:'2026 iF 設計獎',tone:'black',sensor:'全片幅',desc:'Nikon 的電影攝影機。想拍短片、MV 或訪談，先借來熟悉操作。'},
 {id:'sony-a7iv',name:'Sony α7 IV',kind:'body',cat:'camera',mount:'E',tags:['人像','旅行','錄影'],price:900,value:70000,tone:'black',sensor:'全片幅',desc:'拍照和錄影都能兼顧的全片幅相機，搭配 Sony E 卡口鏡頭使用。'},
 {id:'canon-r6ii',name:'Canon EOS R6 Mark II',kind:'body',cat:'camera',mount:'RF',tags:['演唱會','人像','錄影'],price:1000,value:75000,tone:'black',sensor:'全片幅',desc:'對焦快，室內與暗場也常見它的身影，搭配 Canon RF 卡口鏡頭使用。'},
 {id:'fuji-xt5',name:'Fujifilm X-T5',kind:'body',cat:'camera',mount:'X',tags:['街拍','旅行','風景'],price:800,value:55000,tone:'silver',sensor:'APS-C',desc:'機身上方是實體轉盤，操作直覺，適合街拍與旅行。'},
 {id:'sony-24gm',name:'Sony FE 24mm F1.4 GM',kind:'lens',cat:'prime',mount:'E',fmin:24,fmax:24,ap:1.4,tags:['夜景','星空','風景'],price:500,value:45000,len:1.15,dia:1,mark:'24mm 1:1.4',desc:'大光圈廣角定焦，夜景、星空和城市風景都很適合。'},
 {id:'sony-20g',name:'Sony FE 20mm F1.8 G',kind:'lens',cat:'prime',mount:'E',fmin:20,fmax:20,ap:1.8,tags:['夜景','星空','風景'],price:400,value:30000,len:1.05,dia:.95,mark:'20mm 1:1.8',desc:'視角更廣，拍星空和夜間街景時能把更多畫面收進來。'},
 {id:'sony-50f18',name:'Sony FE 50mm F1.8',kind:'lens',cat:'prime',mount:'E',fmin:50,fmax:50,ap:1.8,tags:['人像','街拍'],price:200,value:8000,len:.8,dia:.82,mark:'50mm 1:1.8',desc:'輕巧的標準定焦，入門拍人像最常被推薦的一顆。'},
 {id:'sony-70200gm2',name:'Sony FE 70-200mm F2.8 GM OSS II',kind:'lens',cat:'zoom',mount:'E',fmin:70,fmax:200,ap:2.8,zoom:true,tags:['演唱會','人像'],price:900,value:85000,len:3,dia:1.1,mark:'70-200mm 1:2.8',desc:'長焦變焦，坐在看台也能把舞台上的人拍清楚。'},
 {id:'sigma-2470-e',name:'Sigma 24-70mm F2.8 DG DN II Art（E 卡口）',kind:'lens',cat:'zoom',mount:'E',fmin:24,fmax:70,ap:2.8,zoom:true,tags:['旅行','夜景','人像'],price:600,value:38000,len:1.8,dia:1.05,mark:'24-70mm 1:2.8',desc:'從廣角到標準一顆搞定，出門旅行不用換鏡頭。這是 Sony E 卡口版本。'},
 {id:'sigma-2470-l',name:'Sigma 24-70mm F2.8 DG DN II Art（L 卡口）',kind:'lens',cat:'zoom',mount:'L',fmin:24,fmax:70,ap:2.8,zoom:true,tags:['旅行','夜景','人像'],price:600,value:38000,len:1.8,dia:1.05,mark:'24-70mm 1:2.8',desc:'從廣角到標準一顆搞定。這是 L 卡口版本，適用 Sigma、Panasonic、Leica 相機。'},
 {id:'canon-rf50',name:'Canon RF 50mm F1.8 STM',kind:'lens',cat:'prime',mount:'RF',fmin:50,fmax:50,ap:1.8,tags:['人像','街拍','夜景'],price:200,value:7000,len:.7,dia:.8,mark:'50mm 1:1.8',desc:'小巧的標準定焦，拍人像、街拍和日常都順手。'},
 {id:'canon-rf2470',name:'Canon RF 24-70mm F2.8L IS USM',kind:'lens',cat:'zoom',mount:'RF',fmin:24,fmax:70,ap:2.8,zoom:true,tags:['演唱會','旅行'],price:800,value:70000,len:2,dia:1.1,mark:'24-70mm 1:2.8',desc:'專業變焦鏡，活動紀錄和旅行都能應付。'},
 {id:'nikon-z135',name:'NIKKOR Z 135mm f/1.8 S Plena',kind:'lens',cat:'prime',mount:'Z',fmin:135,fmax:135,ap:1.8,tags:['人像'],price:900,value:80000,award:'2024 Red Dot 等設計獎',len:2.1,dia:1.15,mark:'135mm 1:1.8',desc:'中望遠大光圈定焦，背景散景柔和，2024 年拿下多項設計獎。'},
 {id:'nikon-z20',name:'NIKKOR Z 20mm f/1.8 S',kind:'lens',cat:'prime',mount:'Z',fmin:20,fmax:20,ap:1.8,tags:['夜景','星空','風景'],price:450,value:32000,len:1.15,dia:1,mark:'20mm 1:1.8',desc:'廣角大光圈，Nikon Z 卡口用戶拍夜景與星空的選擇。'},
 {id:'fuji-xf23',name:'Fujifilm XF 23mm F1.4 R LM WR',kind:'lens',cat:'prime',mount:'X',fmin:23,fmax:23,ap:1.4,tags:['街拍','夜景'],price:350,value:30000,len:.95,dia:.9,mark:'23mm 1:1.4',desc:'接近人眼視角的大光圈定焦，街拍和夜晚散步都好用。'}
];
const LOCS=[
 {id:'zhongshan',name:'TryShot 中山門市',where:'台北市中山區，可現場試機',hours:'11:00–21:00'},
 {id:'xinsheng',name:'捷運忠孝新生站 智慧櫃',where:'4 號出口旁，自助取件',hours:'24 小時'},
 {id:'taipei',name:'捷運台北車站 智慧櫃',where:'M8 出口旁，自助取件',hours:'24 小時'},
 {id:'gongguan',name:'捷運公館站 智慧櫃',where:'1 號出口旁，自助取件',hours:'24 小時'}
];
const OPEN_FROM=23;           /* 2026/12/23 以前的日期不可預約，V1 與 V2 相同 */
const WD='日一二三四五六';      /* 2026/12/1 是星期二 */
const FAQ=[
 ['押金怎麼算？','押金是器材參考價的 30%，用信用卡預授權保留，不會真的扣款。歸還確認無誤後 3 天內釋放。'],
 ['可以在別的地方歸還嗎？','可以。四個取件點都能歸還，不另外收費，智慧櫃 24 小時開放。'],
 ['租金怎麼折抵購買？','歸還後 14 天內在本站買下同型號新品，這次付的租金全額折抵。'],
 ['怎麼知道鏡頭裝不裝得上我的相機？','看色環。每種卡口有一個顏色，鏡頭和相機同色就裝得上。選好你的相機後，網站只會推薦同色的鏡頭。'],
 ['不小心摔壞怎麼辦？','每筆預約都含基本保障。非人為的故障免費處理；人為損壞依維修費的 20% 計算，最多不超過押金。']
];
const PROTO_VERSION='V2';
/* 連線設定放在 config.js：Supabase 的網址與 Publishable Key，打開網址時先顯示的頁面。 */
const CFG=window.TRYSHOT_CONFIG||{};
const TASK_TEXT='你有一台 Sony α7 IV（E 卡口）相機。12/26（六）晚上想去拍城市夜景，打算借一顆適合拍夜景的鏡頭。請用這個網站完成預約：12/25（五）取件、12/27（日）歸還，在捷運忠孝新生站取件，最後拿到取件碼。';
const VNAME={home:'首頁',how:'首頁',faq:'首頁',catalog:'器材列表',search:'器材列表',advisor:'選器材',find:'選器材',item:'器材頁',checkout:'確認預約',done:'預約完成',bookings:'我的預約',saved:'收藏'};

/* ---------- 小工具 ---------- */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nt=n=>'NT$'+Number(n).toLocaleString('en-US');
const byId=id=>ITEMS.find(i=>i.id===id);
const locById=id=>LOCS.find(l=>l.id===id);
const deposit=it=>Math.round(it.value*.3/500)*500;
const dlabel=d=>`12/${d}（${WD[(d+1)%7]}）`;
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:NaN;
const withTimeout=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no({code:'timeout'}),ms))]);
const HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z"/></svg>';
function subOf(it){
  if(it.kind==='lens') return MOUNT_NAME[it.mount]+CAT_NAME[it.cat];
  if(it.kind==='fixed') return '鏡頭固定的'+it.sensor+'相機';
  if(it.kind==='cine') return MOUNT_NAME[it.mount]+'電影攝影機';
  return MOUNT_NAME[it.mount]+'相機';
}
let toastTimer=0;
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('on'),2200);}
function setErr(id,msg){const box=document.getElementById(id);if(box)box.innerHTML=msg?`<p class="err">${esc(msg)}</p>`:'';}

function qr(code){
  let h=2166136261;for(const c of code){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0;}h=h||1;
  const rnd=()=>{h^=h<<13;h>>>=0;h^=h>>>17;h^=h<<5;h>>>=0;return h/4294967296;};
  const N=25,inF=(x,y)=>(x<8&&y<8)||(x>N-9&&y<8)||(x<8&&y>N-9);let d='';
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(inF(x,y))continue;if(rnd()<.47)d+=`M${x} ${y}h1v1h-1z`;}
  const f=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7" fill="#1A1A1A"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3" fill="#1A1A1A"/>`;
  return `<svg class="qr" viewBox="-2 -2 29 29" role="img" aria-label="取件 QR code"><rect x="-2" y="-2" width="29" height="29" fill="#fff"/><path d="${d}" fill="#1A1A1A"/>${f(0,0)}${f(N-7,0)}${f(0,N-7)}</svg>`;
}

/* ---------- 狀態 ---------- */
const S={intro:true,kind:'',step:'kind',mount:'',tag:'',start:null,end:null,loc:'',saved:new Set(),booking:null,cur:null,itemId:null,shot:'a',f:{type:'all',mount:'all',tag:'all',q:'',fit:true},focal:20,seeF:0,warned:''};
function resetSite(){Object.assign(S,{kind:'',step:'kind',mount:'',tag:'',start:null,end:null,loc:'',saved:new Set(),booking:null,cur:null,itemId:null,shot:'a',f:{type:'all',mount:'all',tag:'all',q:'',fit:true},focal:20,seeF:0,warned:''});paintMount();updateCounts();}
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const phone=()=>innerWidth<=760;
const MCOL={E:['#FF6B1A','#11131A'],RF:['#D9281F','#FFFFFF'],Z:['#FFC800','#11131A'],X:['#12854D','#FFFFFF'],L:['#2F5FE8','#FFFFFF']};
const MFULL={E:'Sony',RF:'Canon',Z:'Nikon',X:'Fujifilm',L:'Sigma、Panasonic、Leica'};
const hasCam=()=>S.mount&&S.mount!=='none';
/* 選了相機，整個網站的重點色就換成那個卡口的顏色 */
function paintMount(){const c=MCOL[S.mount]||['#11131A','#FFFFFF'],r=document.documentElement.style;r.setProperty('--m',c[0]);r.setProperty('--on-m',c[1]);}
const eq=(it,f)=>Math.round(f*(it.mount==='X'?1.5:1));   /* APS-C 換算成全片幅視角 */
const days=()=>S.start&&S.end?S.end-S.start:0;
const img=(id,v='a')=>`img/${v}/${id}-${v}.webp`;
const fits=it=>it.kind!=='lens'||!hasCam()||it.mount===S.mount;
const locShort=l=>l.name.replace('捷運','').replace(' 智慧櫃','').replace('TryShot ','');

/* ---------- 測試記錄 ---------- */
const T={active:false,pending:false,mode:'lab',codes:[],pid:'',device:'',version:PROTO_VERSION,t0:0,start:'',events:[],view:'',vt:0,dwell:{},err:0,warn:0,backs:0,clicks:0,session:null};
function log(type,d,code){
  if(!T.active)return;
  if(code)T.codes.push(code);
  if(T.events.length>=600)return;
  T.events.push({t:+((performance.now()-T.t0)/1000).toFixed(1),type,d:String(d||'').replace(/\s+/g,' ').trim().slice(0,60)});
  if(type==='error')T.err++;if(type==='warn')T.warn++;if(type==='back')T.backs++;if(type==='click')T.clicks++;
}
function track(view,arg){
  if(!T.active)return;const now=performance.now(),name=VNAME[view]||view;
  if(T.view)T.dwell[T.view]=(T.dwell[T.view]||0)+(now-T.vt);
  T.view=name;T.vt=now;log('view',name+(arg?'：'+(byId(arg)?.name||arg):''));
}
function logClick(t){
  const el=t.closest('button,a,label,input,select,summary,[data-act]');if(!el)return;
  if(el.tagName==='SELECT')return;                               /* 選項改變時另外記錄 */
  if(el.tagName==='LABEL'&&el.querySelector('input'))return;     /* 瀏覽器會再對裡面的 input 觸發一次 click */
  let d=el.dataset.log||el.getAttribute('aria-label')||'';
  if(!d&&el.tagName==='INPUT'){const lb=el.labels&&el.labels[0];d=(lb?lb.textContent:'')||el.placeholder||el.type;}
  log('click',d||el.textContent||el.tagName);
}
function showPill(on){const p=$('#testpill');p.hidden=!on;$('.tp-main',p).hidden=false;$('.tp-ask',p).hidden=true;if(!on)$('#taskpop').hidden=true;}
function endTask(done){
  const now=performance.now();
  if(T.view)T.dwell[T.view]=(T.dwell[T.view]||0)+(now-T.vt);
  const b=S.booking,it=b&&byId(b.itemId);
  const checks={mount:!!it&&it.kind==='lens'&&it.mount==='E',night:!!it&&it.tags.includes('夜景'),start:!!b&&b.start===25,end:!!b&&b.end===27,loc:!!b&&b.loc==='xinsheng'};
  const dw=Object.entries(T.dwell).map(([view,ms])=>({view,sec:+(ms/1000).toFixed(1)}));
  const longest=dw.filter(x=>x.view!=='預約完成').sort((a,c)=>c.sec-a.sec)[0];
  T.session={mode:T.mode,errCodes:T.codes.slice(),id:`${T.pid}-${T.version}-${Date.now().toString(36)}`,pid:T.pid,version:T.version,device:T.device,startedAt:T.start,endedAt:new Date().toISOString(),durationSec:+((now-T.t0)/1000).toFixed(1),completed:!!done,success:!!done&&Object.values(checks).every(Boolean),checks,final:b?{item:it?it.name:'',itemId:b.itemId,start:'12/'+b.start,end:'12/'+b.end,loc:locById(b.loc)?.name||'',locId:b.loc}:null,errors:T.err,warnings:T.warn,backs:T.backs,clicks:T.clicks,dwell:dw,longestView:longest?longest.view:'',events:T.events,status:'task',note:'',wkey:uuid()};
  T.active=false;T.pending=true;showPill(false);saveSession(T.session);
}

const newPid=()=>{const a='ABCDEFGHJKMNPQRSTUVWXYZ23456789';return Array.from({length:4},()=>a[Math.floor(Math.random()*a.length)]).join('');};

/* ---------- 資料儲存：雲端資料庫＋本機備份 ---------- */
const LS='tryshot-sessions';
const uuid=()=>window.crypto&&crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g,()=>Math.floor(Math.random()*16).toString(16));
/* 公開網站用 Supabase。受測者只能寫入自己的紀錄，讀不到任何資料；權限由 setup.sql 的資料庫函式檢查 */
function supaDB(url,key){
  const api=url.trim().replace(/\/+$/,'').replace(/\/rest\/v1$/,'')+'/rest/v1/rpc/save_session';
  return {readable:false,doc:()=>({delete:async()=>{},set:async s=>{
    const {wkey,synced,...data}=s;let r;
    try{r=await fetch(api,{method:'POST',headers:{apikey:key.trim(),'Content-Type':'application/json'},body:JSON.stringify({p_key:wkey,p_data:data})});}
    catch(e){throw Object.assign(new Error('連不上資料庫'),{code:'unavailable'});}
    if(!r.ok)throw Object.assign(new Error(await r.text()),{code:r.status>=500?'unavailable':'denied'});
  }})};
}
let DB=null,DL=null,DBstate='checking',saveChain=Promise.resolve(),cloudCache=[];
function lsAll(){try{return JSON.parse(localStorage.getItem(LS)||'[]');}catch(e){return [];}}
function lsPut(s){try{const a=lsAll().filter(x=>x.id!==s.id);a.push(s);localStorage.setItem(LS,JSON.stringify(a));}catch(e){}}
function lsDel(id){try{localStorage.setItem(LS,JSON.stringify(lsAll().filter(x=>x.id!==id)));}catch(e){}}
function saveSession(s){
  lsPut(s);
  saveChain=saveChain.then(async()=>{
    if(!DB)return;
    const put=()=>DB.doc('sessions/'+s.id).set(JSON.parse(JSON.stringify(s)));
    try{await put();s.synced=true;}
    catch(e){
      if(e&&e.code==='unavailable'){await new Promise(r=>setTimeout(r,700+Math.random()*700));try{await put();s.synced=true;}catch(e2){s.synced=false;}}
      else s.synced=false;
    }
    lsPut(s);
  });
  return saveChain;
}
function storeNote(){
  if(DBstate==='supabase')return '測試資料會自動存到 Supabase 資料庫。要看所有人的結果，請登入 Supabase，在 Table Editor 開啟 test_results。';
  if(DBstate==='cloud')return '測試資料會自動存到這個網頁的雲端資料庫，只有你看得到，之後也可以直接請 Claude 讀取整理。';
  if(DBstate==='checking')return '正在確認雲端資料庫…';
  return '目前連不到雲端資料庫，資料只會存在這台裝置的瀏覽器。每位受測者測完後，請到結果頁複製資料備份。';
}
const hasClaude=()=>!!(window.claude&&typeof window.claude.use==='function');
const delCloud=id=>{try{return DB?Promise.resolve(DB.doc('sessions/'+id).delete()).catch(()=>{}):Promise.resolve();}catch(e){return Promise.resolve();}};
(async()=>{
  try{
    if(CFG.SUPABASE_URL&&CFG.SUPABASE_PUBLISHABLE_KEY){
      DB=supaDB(CFG.SUPABASE_URL,CFG.SUPABASE_PUBLISHABLE_KEY);DBstate='supabase';
      lsAll().filter(s=>!s.synced&&s.wkey).forEach(s=>saveSession(s));
      const n=$('#storeNote');if(n)n.textContent=storeNote();
      return;
    }
    for(let i=0;i<20&&!hasClaude();i++)await new Promise(r=>setTimeout(r,150));
    if(hasClaude()){
      const [d,dl]=await Promise.all([window.claude.use('db').catch(()=>null),window.claude.use('downloads').catch(()=>null)]);
      DB=d;DL=dl;DBstate=DB?'cloud':'local';
      if(DB)lsAll().filter(s=>!s.synced).forEach(s=>saveSession(s));
    }else DBstate='local';
  }catch(e){DBstate='local';}
  const n=$('#storeNote');if(n)n.textContent=storeNote();
  const dlb=$('#dlcsv');if(dlb)dlb.hidden=!DL;
})();
async function loadSessions(){
  let list=lsAll().map(s=>({...s,_src:'local'})),warn='';
  if(DB&&DB.readable===false)warn='這裡只列出這台裝置上的紀錄，所有人的結果請到 Supabase 的 test_results 看。';
  else if(DB){
    try{const snap=await withTimeout(DB.collection('sessions').get(),10000);cloudCache=snap.docs.map(d=>d.data());const m=new Map(cloudCache.map(s=>[s.id,{...s,_src:'cloud'}]));for(const s of list)if(!m.has(s.id))m.set(s.id,s);list=[...m.values()];}
    catch(e){warn='雲端資料暫時讀不到，下面只列出這台裝置上的紀錄。';}
  }else if(DBstate==='checking')warn='還在確認雲端資料庫，先列出這台裝置上的紀錄。';
  list.sort((a,b)=>String(a.startedAt).localeCompare(String(b.startedAt)));
  return {list,warn};
}

/* ---------- 推薦規則 ---------- */
function score(it,s){
  let v=it.tags.includes(s)?3:0;
  if((s==='夜景'||s==='人像')&&it.ap<=1.8)v++;
  if(s==='夜景'&&it.fmin<=24)v++;
  if(s==='演唱會'&&it.fmax>=135)v++;
  if(s==='旅行'&&it.zoom)v++;
  return v;
}
function reasons(it,s){
  const r=[];
  if(it.kind==='lens'){
    if(s==='夜景'){if(it.ap<=1.8)r.push(`最大光圈 F${it.ap}，暗處進光多，手持也能拍`);if(it.fmin<=24)r.push('廣角焦段，城市夜景和天際線都收得進來');if(it.zoom)r.push('變焦從廣角到標準，夜景和街景一顆搞定');}
    if(s==='演唱會'){if(it.fmax>=135)r.push('長焦距，坐在看台也能拍清楚舞台上的人');else r.push('適合離舞台比較近的位置');if(it.ap<=2.8)r.push(`F${it.ap} 大光圈，舞台暗場也比較穩`);}
    if(s==='人像'){if(it.fmin>=50)r.push('中望遠焦段，臉部比例自然');if(it.ap<=1.8)r.push(`F${it.ap} 大光圈，背景容易拍出散景`);if(it.zoom)r.push('變焦好調構圖，半身到全身都方便');}
    if(s==='旅行')r.push(it.zoom?'一顆變焦涵蓋廣角到標準，出門不用換鏡頭':'定焦輕巧，帶著走不累');
    if(s==='街拍'){r.push(`${it.fmin}mm 視角自然，街頭隨手拍不突兀`);if(it.ap<=1.4)r.push('大光圈，傍晚和夜晚也能拍');}
  }else{
    if(it.kind==='fixed')r.push('鏡頭固定，借一台就能直接拍');
    if(it.tags.includes(s))r.push(`很適合拿來拍${s}`);
    if(it.award)r.push(it.award);
  }
  if(!r.length)r.push('適合'+s);
  return r.slice(0,3);
}
/* ---------- 捲動動畫 ----------
   標題與內文：一個字一個字由模糊變清楚，像對焦。進度直接跟著捲動位置走，所以往上捲會倒著播。
   玻璃卡：進入畫面時滑入，離開時收起。從下面進來往上滑，從上面回來往下滑。 */
const RV={txt:[],blk:[],raf:0};
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x;
const eo=x=>1-Math.pow(1-x,3);
function topOf(el){let y=0;while(el){y+=el.offsetTop;el=el.offsetParent;}return y;}   /* 不受動畫位移影響 */
function splitText(el){
  if(el._ch)return;const label=el.textContent;
  const walk=n=>{[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){const f=document.createDocumentFragment();(c.data.match(/[0-9]+\s[^\sA-Za-z0-9]|[A-Za-z0-9.,%$+\-]+\s?|[（「『]?[^\s][，。、；：！？）」』]*|\s+/g)||[]).forEach(u=>{const s=document.createElement('span');s.className='ch';s.textContent=u;s.setAttribute('aria-hidden','true');f.append(s);});c.replaceWith(f);}
    else if(c.nodeType===1&&c.tagName!=='BR')walk(c);});};
  walk(el);el._ch=[...el.querySelectorAll('.ch')];
  const sr=document.createElement('span');sr.className='sr';sr.textContent=label;el.prepend(sr);
}
function rvScan(){
  if(calm())return;document.documentElement.classList.add('mo');
  const vh=innerHeight,y=scrollY,now=performance.now();
  RV.txt=$$('[data-sp]').map(el=>{splitText(el);if(!el._rv){const t=topOf(el)-y;el._rv={soft:el.dataset.sp==='body',init:t<vh*.96&&t>-vh*.2,t0:now+(+el.dataset.d||0),cur:0,last:-1};}return el;});
  RV.blk=$$('[data-rv]').map(el=>{if(!el._rv)el._rv={on:null};return el;});
  rvKick();
}
function rvKick(){if(!RV.raf)RV.raf=requestAnimationFrame(rvTick);}
function rvTick(now){
  RV.raf=0;const vh=innerHeight,y=scrollY,max=document.documentElement.scrollHeight-vh;let more=false;
  for(const el of RV.txt){
    if(!el.isConnected)continue;const s=el._rv,d=topOf(el),t=d-y,h=el.offsetHeight;
    if(t>vh*1.3||t+h<-vh*.3){if(s.init&&t>vh)s.init=false;if(s.last===0)continue;s.cur=0;paintText(el,0,1);s.last=0;continue;}
    const lo=d-max,a1=Math.max(vh*(s.soft?.62:.54),lo+2),a0=Math.max(vh*.97,a1+vh*.12);          /* 頁尾捲不到上面，提早播完 */
    let a=clamp((a0-t)/(a0-a1));if(s.init){const k=clamp((now-s.t0)/1150);if(k<1)more=true;a=Math.max(k,0);if(t>vh)s.init=false;}
    const b1=Math.min(vh*(phone()?.14:.28),d+h),b0=b1-vh*(phone()?.13:.22),b=clamp((t+h-b0)/(b1-b0)),want=el.dataset.cue!=null?(el._cue||0):a<1?a:1+(1-b);                                     /* 0→1 進場，1→2 離場 */
    s.cur+=(want-s.cur)*(s.init&&want<=1?1:.24);if(Math.abs(want-s.cur)<.004)s.cur=want;else more=true;
    if(el.dataset.cue!=null)el.style.visibility=s.cur<.004?'hidden':'';
    if(Math.abs(s.cur-s.last)>.0015){paintText(el,s.cur,s.soft);s.last=s.cur;}
  }
  for(const el of RV.blk){
    if(!el.isConnected)continue;const t=topOf(el)-y,h=el.offsetHeight,lo=topOf(el)-max;
    const below=t>Math.max(vh*.90,lo+1),above=t+h*(el.dataset.rv==='soft'?1:.62)<vh*.07,on=!below&&!above;
    if(on===el._rv.on)continue;el._rv.on=on;if(!on)el.style.setProperty('--dy',above?'-56px':'64px');
    if(on)requestAnimationFrame(()=>requestAnimationFrame(()=>{if(el._rv.on)el.classList.add('in');}));else el.classList.remove('in');
  }
  if(more)rvKick();
}
function paintText(el,p,soft){
  const c=el._ch,n=c.length,S=.62,inn=p<=1,q=inn?p:2-p,blur=!soft&&!phone();
  for(let i=0;i<n;i++){
    const k=inn?i/Math.max(1,n-1):1-i/Math.max(1,n-1),x=clamp((q-S*k)/(1-S)),e=eo(x),st=c[i].style;
    if(c[i]._e===e&&c[i]._i===inn)continue;c[i]._e=e;c[i]._i=inn;
    if(soft){st.opacity=(.10+.90*e).toFixed(3);continue;}
    st.opacity=(.04+.96*e).toFixed(3);st.transform=e===1?'':`translateY(${((inn?.46:-.34)*(1-e)).toFixed(3)}em)`;if(blur)st.filter=e===1?'':`blur(${((1-e)*.11).toFixed(3)}em)`;
  }
}

/* ---------- 首頁相機 ----------
   52 張算圖，從整台相機到拆成鏡頭和機身。移動中相鄰兩張疊著畫，停下來時固定在完整的一張。 */
const IR={n:52,im:[],cv:[]};
function camLoad(order){order.forEach(i=>{if(IR.im[i])return;const m=new Image();m.decoding='async';m.onload=()=>IR.cv.forEach(v=>{v.last=-1;irisKick();});m.src=`img/cam/${String(i).padStart(2,'0')}.webp`;IR.im[i]=m;});}
const ready=i=>{const m=IR.im[i];return m&&m.complete&&m.naturalWidth?m:null;};
function near(i){for(let d=0;d<IR.n;d++){if(ready(i-d))return i-d;if(ready(i+d))return i+d;}return -1;}
function irisDraw(v,f){
  const a=Math.floor(f),b=Math.min(IR.n-1,a+1),k=f-a,A=ready(a),B=ready(b),g=v.g;g.clearRect(0,0,1200,800);
  if(A&&(B||k<.02)){g.globalAlpha=1;g.drawImage(A,0,0);if(k>.02&&B){g.globalAlpha=k;g.drawImage(B,0,0);g.globalAlpha=1;}}
  else{const i=near(Math.round(f));if(i>=0)g.drawImage(IR.im[i],0,0);}
}
/* map(now) 回傳 {f:影格, x,y,s:位置與大小}；計算結果會慢慢追上，滾輪一格一格捲也不會跳 */
function irisAdd(canvas,map){if(!canvas)return;IR.cv=IR.cv.filter(v=>v.c.isConnected);IR.cv.push({c:canvas,g:canvas.getContext('2d'),map,cur:null,last:-1});irisKick();}
let irisRaf=0;
function irisKick(){if(!irisRaf)irisRaf=requestAnimationFrame(irisTick);}
function irisTick(now){
  irisRaf=0;let more=false;IR.cv=IR.cv.filter(v=>v.c.isConnected);
  for(const v of IR.cv){
    const r=v.c.parentElement.getBoundingClientRect();if(r.bottom<-40||r.top>innerHeight+40)continue;
    const w=v.map(now);if(!w.live)w.f=Math.round(w.f);if(!v.cur||calm())v.cur={...w};else for(const k of ['f','x','y','s']){const d=w[k]-v.cur[k];if(Math.abs(d)<(k==='f'?.015:.0006))v.cur[k]=w[k];else{v.cur[k]+=d*(w.live?1:.16);more=true;}}
    if(w.live)more=true;
    const c=v.cur;v.c.style.transform=`translate(${(c.x*100).toFixed(2)}%,${(c.y*100).toFixed(2)}%) scale(${c.s.toFixed(4)})`;
    if(Math.abs(c.f-v.last)>.012){irisDraw(v,c.f);v.last=c.f;if(v.on)v.on(c.f);}
  }
  if(more)irisKick();
}
addEventListener('scroll',()=>{rvKick();irisKick();},{passive:true});
addEventListener('resize',()=>{rvKick();irisKick();});
/* 分頁切回來時補畫一次 */
document.addEventListener('visibilitychange',()=>{if(!document.hidden){rvKick();irisKick();}});

/* ---------- 觀景窗場景 ---------- */
const LV=[20,37,70,130];
const sceneHTML=id=>`<div class="scene" id="${id}" aria-hidden="true">${LV.map((F,i)=>`<img src="img/city/${F}.webp" alt="" draggable="false"${i?' loading="lazy"':''}>`).join('')}</div>`;
function setScene(el,f){
  if(!el)return;[...el.children].forEach((im,i)=>{const F=LV[i],o=i===0?1:Math.max(0,Math.min(1,(f/F-1)/.05));im.style.transform=`scale(${(f/F).toFixed(4)})`;im.style.opacity=o;im.style.visibility=o>0?'visible':'hidden';});
}
/* 卡片用的靜態版本：選最接近的一張再放大 */
function seeStill(f){const F=[...LV].reverse().find(x=>x<=f)||20;return `<img src="img/city/${F}.webp" alt="" loading="lazy" style="transform:scale(${(f/F).toFixed(3)})">`;}
function glide(from,to,ms,step,done){
  if(calm()||ms<=0){step(to);done&&done();return()=>{};}
  let raf,t0=performance.now();const a=Math.log(from),b=Math.log(to),e=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
  const tick=now=>{const t=Math.min(1,(now-t0)/ms);step(Math.exp(a+(b-a)*e(t)));if(t<1)raf=requestAnimationFrame(tick);else done&&done();};
  raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf);
}
const SEE=[[21,'整座橋和天際線都收得進來'],[27,'廣角，城市夜景最常用的範圍'],[42,'比手機再近一點'],[62,'接近眼睛專心看的範圍'],[100,'只留下中間幾棟大樓'],[165,'看得到屋頂上的招牌'],[999,'招牌的字佔滿中央']];
const seeText=f=>SEE.find(x=>f<x[0])[1];

/* ---------- 首頁：焦段轉盤 ---------- */
let stopGlide=()=>{},dialK=270;
const DT=[20,22,24,26,28,30,35,40,45,50,60,70,80,90,100,120,135,150,175,200],DMARK=[20,24,35,50,70,100,135,200],FMIN=20,FMAX=200;
function lensFor(f){
  const list=ITEMS.filter(i=>i.kind==='lens'&&fits(i));
  const d=i=>{const a=eq(i,i.fmin),b=eq(i,i.fmax);return (f>=a&&f<=b?0:Math.min(Math.abs(Math.log(f/a)),Math.abs(Math.log(f/b))))+(i.zoom?.06:0)+(i.mount==='E'?0:.01);};
  return list.sort((x,y)=>d(x)-d(y))[0];
}
let matchId='';
function setFocal(f,quiet){
  f=Math.max(FMIN,Math.min(FMAX,f));S.focal=f;
  setScene($('#heroScene'),f);const n=Math.round(f),o=$('#heroF');if(!o)return;o.textContent=n+'mm';
  $('#ticks').style.transform=`translateX(${-Math.log(f/FMIN)*dialK}px)`;
  const d=$('#dial');d.setAttribute('aria-valuenow',n);d.setAttribute('aria-valuetext',`${n}mm，${seeText(f)}`);$('#heroSee').textContent=seeText(f);
  if(quiet)return;const it=lensFor(f);if(it&&it.id!==matchId){matchId=it.id;$('#match').outerHTML=matchHTML(it);}
}
function matchHTML(it){return `<a class="match g" id="match" href="#item-${it.id}" data-log="觀景窗推薦：${esc(it.name)}"><span class="mi"><img src="${img(it.id)}" alt=""></span><small>拍得到這個範圍的鏡頭</small><b>${esc(it.name)}</b><span class="mk" data-m="${it.mount}"><i></i>${MOUNT_SHORT[it.mount]} 用，${nt(it.price)} / 日</span></a>`;}
function bindHero(){
  const h=$('.vf');if(!h)return;dialK=phone()?190:270;
  $('#ticks').innerHTML=DT.map(f=>{const x=Math.log(f/FMIN)*dialK,M=DMARK.includes(f);return `<i class="${M?'M':''}" style="left:${x}px"></i>${M?`<b style="left:${x}px">${f}</b>`:''}`;}).join('');
  stopGlide();matchId=lensFor(20).id;
  setFocal(S.focal);
  /* 每次進到畫面，焦段都從長焦拉回來；往上捲回來也會再播一次 */
  let seen=false;new IntersectionObserver(es=>{const on=es[0].isIntersecting;if(on&&!seen&&!calm()&&!S.turned){const to=S.focal,from=Math.min(FMAX,to*4.2);stopGlide();setFocal(from,true);stopGlide=glide(from,to,1900,f=>setFocal(f,true),()=>setFocal(to));}seen=on;},{threshold:.35}).observe(h);
  const grow=()=>{if(!h.isConnected){removeEventListener('scroll',grow);return;}const r=h.getBoundingClientRect(),v=innerHeight,p=calm()?1:Math.min(clamp((v*.98-r.top)/(v*.96)),clamp(r.bottom/(v*.94)));h.style.setProperty('--p',(1-Math.pow(1-p,1.5)).toFixed(4));};
  addEventListener('scroll',grow,{passive:true});grow();
  let x0=0,f0=0,on=false,moved=false,v=0,lx=0,lt=0;
  h.addEventListener('pointerdown',e=>{if(e.target.closest('a,button')||e.button)return;stopGlide();aim=0;on=true;moved=false;x0=lx=e.clientX;lt=e.timeStamp;f0=S.focal;v=0;h.setPointerCapture(e.pointerId);h.classList.add('drag');});
  h.addEventListener('pointermove',e=>{if(!on)return;const dx=e.clientX-x0;if(Math.abs(dx)>4){moved=true;S.turned=true;}const dt=e.timeStamp-lt;if(dt>0)v=.7*v+.3*(e.clientX-lx)/dt;lx=e.clientX;lt=e.timeStamp;setFocal(f0*Math.exp(-dx/dialK));});
  const up=()=>{if(!on)return;on=false;h.classList.remove('drag');if(!moved)return;log('focal','轉焦段到 '+Math.round(S.focal)+'mm');
    let to=S.focal*Math.exp(-v*190/dialK);to=Math.max(FMIN,Math.min(FMAX,to));const near=[20,24,35,50,70,100,135,200].sort((a,b)=>Math.abs(Math.log(a/to))-Math.abs(Math.log(b/to)))[0];if(Math.abs(Math.log(near/to))<.09)to=near;stopGlide=glide(S.focal,to,460,f=>setFocal(f));};
  h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up);
  let aim=0;  /* 連按時從目標焦段往下算，不從動畫中的位置算 */
  $('#dial').addEventListener('keydown',e=>{const k=e.key,now=aim||S.focal,i=DT.findIndex(x=>x>=now-.5);let to;if(k==='ArrowRight'||k==='ArrowUp')to=DT[Math.min(DT.length-1,i+1)];else if(k==='ArrowLeft'||k==='ArrowDown')to=DT[Math.max(0,i-1)];else if(k==='Home')to=20;else if(k==='End')to=200;else return;e.preventDefault();S.turned=true;stopGlide();aim=to;stopGlide=glide(S.focal,to,240,f=>setFocal(f),()=>{aim=0;});});
}

/* ---------- 選器材：一次一題，點圖就選 ---------- */
const sdate=d=>`12/${d}`;
function fieldText(k){
  if(k==='kind')return S.kind==='lens'?'鏡頭':S.kind==='camera'?'相機':'';
  if(k==='mount')return S.mount==='none'?'還沒有相機':S.mount?(S.mount==='L'?'L 卡口':MFULL[S.mount]):'';
  if(k==='tag')return S.tag;if(k==='dates')return days()?`${sdate(S.start)} 到 ${sdate(S.end)}`:'';
  if(k==='loc')return S.loc?locShort(locById(S.loc)):'';
}
const STEP={
  kind:['借什麼','你要借什麼？','選一個，之後隨時可以改。'],
  mount:['相機牌子','你的相機是哪個牌子？','看機身正面的標誌。我們只列出裝得上的鏡頭。'],
  tag:['題材','你想拍什麼？','選最想拍的一種。'],
  dates:['日期','哪天取件，哪天歸還？','先點取件日，再點歸還日。'],
  loc:['取件點','在哪裡拿？','四個地點都能還，不用回到同一個地方。']};
const stepList=()=>S.kind==='camera'?['kind','tag','dates','loc']:['kind','mount','tag','dates','loc'];
const allDone=()=>stepList().every(filled);
const MSER={E:'α7、α6000 系列',RF:'EOS R 系列',Z:'Z 系列',X:'X-T、X-S 系列',L:'Sigma BF、Lumix S、Leica SL'};
const MCAM={E:'sony-a7iv',RF:'canon-r6ii',Z:'nikon-zr',X:'fuji-xt5',L:'sigma-bf'};
const TOPIC=[['夜景','night','城市燈光、橋、天際線'],['演唱會','concert','離舞台遠、光線暗'],['人像','portrait','背景柔和的半身照'],['旅行','travel','一顆走到底'],['街拍','street','輕便，隨手就拍'],['星空','star','需要廣角和大光圈']];
const LENSN=ITEMS.filter(i=>i.kind==='lens'),CAMN=ITEMS.filter(i=>i.kind!=='lens'),lowest=l=>Math.min(...l.map(i=>i.price));
const KIND={lens:['鏡頭','已經有相機，只換鏡頭',`${LENSN.length} 顆，每天 ${nt(lowest(LENSN))} 起`,'sony-24gm','b'],camera:['相機','還沒有相機，連鏡頭一起配好',`${CAMN.length} 台，每天 ${nt(lowest(CAMN))} 起`,'sony-a7iv','a']};
/* 捷運示意圖：只畫四個取件點之間的相對位置 */
const PINS={zhongshan:[150,62],taipei:[150,134],xinsheng:[290,134],gongguan:[238,278]};
const mapHTML=()=>`<svg class="map" viewBox="0 0 420 330" role="img" aria-label="四個取件點的相對位置示意圖"><g class="ln"><path d="M20 134H400"/><path d="M150 16V176q0 20 20 20H400"/><path d="M400 62H150L88 100V150L150 196 184 232 238 278 262 318"/><path d="M290 16V176q0 20 -18 28L184 232 96 296"/></g>${LOCS.map(l=>{const [x,y]=PINS[l.id],on=S.loc===l.id;return `<g class="stop${on?' on':''}" data-act="fpick" data-k="loc" data-v="${l.id}" data-log="取件點：${l.name}"><circle class="hit" cx="${x}" cy="${y}" r="34"/><circle class="dot" cx="${x}" cy="${y}" r="${on?13:9}"/><text x="${x+20}" y="${y-13}">${locShort(l)}</text></g>`;}).join('')}</svg>`;
function stageHTML(){
  const k=S.step,[,q,h]=STEP[k],P=(v,cls,inner,on,log,i,x='')=>`<button type="button" class="${cls}" data-act="fpick" data-k="${k}" data-v="${v}" aria-pressed="${on}" data-log="${log}" style="--i:${i}"${x}>${inner}<span class="ok" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="m4.5 10.5 3.6 3.6 7.4-8"/></svg></span></button>`;
  let o='';
  if(k==='kind')o=`<div class="o-kind">${Object.entries(KIND).map(([v,[t,d,m,id,vw]],i)=>P(v,'tile kt',`<span class="ph"><img src="${img(id,vw)}" alt=""></span><span class="tx"><b>${t}</b><span>${d}</span><small>${m}</small></span>`,S.kind===v,'借：'+t,i)).join('')}</div>`;
  if(k==='mount')o=`<div class="o-mount">${['E','RF','Z','X','L'].map((m,i)=>P(m,'tile mt',`<span class="ph"><img src="${img(MCAM[m])}" alt=""></span><span class="tx"><b>${MFULL[m]}</b><small>${MSER[m]}</small></span>`,S.mount===m,'相機：'+MFULL[m],i,` data-m="${m}"`)).join('')}</div><p class="alt2">還沒有相機？<button type="button" class="link" data-act="fpick" data-k="kind" data-v="camera" data-log="改借相機">改成借相機</button></p>`;
  if(k==='tag')o=`<div class="o-tag">${TOPIC.map(([t,f,d],i)=>P(t,'tile topic',`<img src="img/topic/${f}.webp" alt=""><span class="tx"><b>${t}</b><small>${d}</small></span>`,S.tag===t,'題材：'+t,i)).join('')}</div>`;
  if(k==='dates')o=`<div class="o-date"><div><p class="mon">2026 年 12 月</p><div class="cal">${calHTML()}</div></div><div class="dsum">${dsumHTML()}</div></div>`;
  if(k==='loc')o=`<div class="o-loc"><div class="ls">${LOCS.map((l,i)=>P(l.id,'tile lt',`<span class="tx"><b>${l.name}</b><small>${l.where}</small></span><span class="r">${l.hours}</span>`,S.loc===l.id,'取件點：'+l.name,i)).join('')}</div>${mapHTML()}</div>`;
  return `<div class="pq"><h3 id="pq" tabindex="-1">${q}</h3><p>${h}</p></div>${o}`;
}
function dsumHTML(){
  const a=SH.s0||S.start,b=SH.s0?(SH.hover>SH.s0?SH.hover:0):S.end,n=a&&b?b-a:0,r=picks();
  return `<div class="${a?'on':'now'}"><small>取件</small><b>${a?dlabel(a):'點一個日期'}</b></div><div class="${b?'on':a?'now':''}"><small>歸還</small><b>${b?dlabel(b):a?'再點一個日期':'還沒選'}</b></div><p class="calf">${n?`共 ${n} 天${r&&r.length?`，租金 ${nt(Math.min(...r.map(x=>x.total))*n)} 起`:''}。選錯了就直接點新的取件日`:`12/${OPEN_FROM} 起可以預約`}</p>`;
}
function tabsHTML(){
  return stepList().map((k,i)=>{const t=fieldText(k),cur=S.step===k;return `<li><button type="button" class="${filled(k)?'fin':''}" data-act="step" data-k="${k}"${cur?' aria-current="step"':''} data-log="回到：${STEP[k][0]}"><span class="n">${filled(k)&&!cur?'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4.5 10.5 3.6 3.6 7.4-8"/></svg>':i+1}</span><span class="v"><small>${STEP[k][0]}</small><b>${esc(t||'還沒選')}</b></span></button></li>`;}).join('');
}
function footHTML(){
  const l=stepList(),i=l.indexOf(S.step),r=picks(),u=S.kind==='camera'?'組器材':'顆鏡頭';
  return `<span>${i>0?`<button type="button" class="btn ghost sm" data-act="step" data-k="${l[i-1]}" data-log="上一題">上一題</button>`:''}${filled(S.step)&&i<l.length-1?`<button type="button" class="btn ghost sm" data-act="step" data-k="${l[i+1]}" data-log="下一題">下一題</button>`:''}</span><span class="cnt2">第 ${i+1} 題，共 ${l.length} 題</span>${r&&r.length?`<button type="button" class="btn sm${allDone()?'':' ghost'}" data-act="see-ans" data-log="看結果">${allDone()?`看這 ${r.length} ${u}`:`先看 ${r.length} ${u}`}</button>`:'<span></span>'}`;
}
const finderHTML=()=>`<div class="pickr g" id="pickr" data-rv="soft"><ol class="ptabs" id="ptabs">${tabsHTML()}</ol><div class="pstage" id="pstage">${stageHTML()}</div><div class="pfoot" id="pfoot">${footHTML()}</div></div><div class="answer" id="answer" aria-live="polite">${answerHTML()}</div>`;
function drawPickr(dir){
  if(!$('#pickr'))return;$('#ptabs').innerHTML=tabsHTML();$('#pfoot').innerHTML=footHTML();
  const st=$('#pstage');st.innerHTML=stageHTML();st.classList.remove('fw','bw');if(dir&&!calm()){void st.offsetWidth;st.classList.add(dir>0?'fw':'bw');}
  const h=answerHTML(),an=$('#answer');if(an._h!==h){an._h=h;an.innerHTML=h;}rvScan();
}
function toStep(k,quiet){
  const l=stepList();if(!l.includes(k))k='kind';const d=l.indexOf(k)-l.indexOf(S.step);S.step=k;SH.s0=null;SH.hover=0;drawPickr(d||0);
  if(!quiet){const q=$('#pq');if(q)q.focus({preventScroll:true});const p=$('#pickr'),t=p.getBoundingClientRect().top;if(t<0||t>innerHeight*.6)p.scrollIntoView({behavior:calm()?'auto':'smooth',block:'start'});}
}
/* 選完這題，先讓勾選出現一下，再帶到下一題 */
let fTimer=0;
function fpick(k,v){
  if(k==='kind'){S.kind=v;if(v==='camera')S.mount='none';else if(S.mount==='none')S.mount='';paintMount();S.f.fit=true;}
  if(k==='mount'){S.mount=v;S.kind='lens';paintMount();S.f.fit=true;S.warned='';}
  if(k==='tag')S.tag=v;if(k==='loc')S.loc=v;
  if(S.step!==k&&k!=='kind')S.step=k;
  drawPickr(0);clearTimeout(fTimer);fTimer=setTimeout(()=>fnext(k),calm()?0:260);
}
function fnext(k){
  const l=stepList(),i=l.indexOf(k),n=l.slice(i+1).concat(l.slice(0,Math.max(0,i))).find(x=>!filled(x));
  if(n)toStep(n);else{S.step=l.includes(k)?k:l[0];drawPickr(0);toAnswer();}
}
function toAnswer(){const a=$('#answer');if(a&&a.firstElementChild)a.firstElementChild.scrollIntoView({behavior:calm()?'auto':'smooth',block:'start'});}
function picks(){
  if(!S.mount||!S.tag)return null;
  if(S.mount==='none')return ITEMS.filter(i=>i.kind!=='lens').map(c=>{
    const lens=c.kind!=='fixed'?ITEMS.filter(l=>l.kind==='lens'&&l.mount===c.mount&&l.tags.includes(S.tag)).sort((x,y)=>x.price-y.price)[0]:null;
    return {it:c,lens,total:c.price+(lens?lens.price:0),s:(c.tags.includes(S.tag)?2:0)+(lens?2:0),ok:c.tags.includes(S.tag)||!!lens};
  }).filter(r=>r.ok).sort((x,y)=>y.s-x.s||x.total-y.total).slice(0,3);
  return ITEMS.filter(i=>i.kind==='lens'&&i.mount===S.mount&&i.tags.includes(S.tag)).map(i=>({it:i,total:i.price,s:score(i,S.tag)})).sort((x,y)=>y.s-x.s||x.total-y.total).slice(0,3);
}
const priceText=p=>days()?`<b>${days()} 天 ${nt(p*days())}</b>`:`<b>${nt(p)}</b> / 日`;
const mk=it=>`<span class="mk" data-m="${it.mount}"><i></i>${it.mount==='fixed'?'鏡頭固定':MOUNT_SHORT[it.mount]+(it.kind==='lens'?(it.mount==='L'?'':' 用'):(it.mount==='L'?'':' 卡口'))}</span>`;
function shotHTML(it,eager){
  const lens=it.kind==='lens',f=lens?eq(it,it.fmin):0;
  return `<a class="shot" href="#item-${it.id}" data-prod="${it.id}" aria-hidden="true" tabindex="-1"><img class="p${lens?'':' nosee'}" src="${img(it.id)}" alt="" width="960" height="720"${eager?'':' loading="lazy"'}>${lens?`<span class="see">${seeStill(f)}<span>${it.fmin}mm 拍到的範圍</span></span>`:''}</a>`;
}
function answerHTML(){
  const r=picks();
  if(!r)return '';
  if(!r.length){log('empty','句子沒有符合的器材');return `<p class="wait g">目前沒有適合拍${S.tag}、又裝得上 ${fieldText('mount')} 的鏡頭。換個題材試試，或<a href="#catalog">看全部器材</a>。</p>`;}
  return `<div class="answer-h"><h2>${S.mount==='none'?`${r.length} 組適合拍${S.tag}的器材`:`${r.length} 顆裝得上、也適合拍${S.tag}的鏡頭`}</h2><a class="link" href="#catalog">看全部器材</a></div><div class="recs">${r.map(({it,lens,total},i)=>`<article class="rec g" data-rv style="--i:${i}">${shotHTML(it,1)}<a class="nm" href="#item-${it.id}">${esc(it.name)}</a><div class="row">${mk(it)}<span class="pr">${priceText(total)}</span></div><ul>${reasons(it,S.tag).slice(0,2).concat(lens?[`搭配 ${lens.name}`]:[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><a class="btn" href="#item-${it.id}" data-prod="${it.id}" data-log="選：${esc(it.name)}">選這${it.kind==='lens'?'顆':'台'}</a></article>`).join('')}</div>`;
}

/* ---------- 選擇面板 ---------- */
const SH={k:null,from:'',back:null,s0:null,hover:0};
const order=()=>SH.from==='panel'?(byId(S.cur)?.kind==='lens'?['mount','dates','loc']:['dates','loc']):[];
const filled=k=>k==='kind'?!!S.kind:k==='mount'?!!S.mount:k==='tag'?!!S.tag:k==='dates'?!!(S.start&&S.end):!!S.loc;
function sheetHTML(){
  const k=SH.k;
  if(k==='mount')return `<h2 id="sheetT">你用哪個牌子的相機？</h2>${['E','RF','Z','X','L'].map(m=>`<button class="opt" type="button" data-act="pick" data-v="${m}" data-m="${m}" aria-pressed="${S.mount===m}" data-log="相機：${MFULL[m]}"><i></i><span>${MFULL[m]}<small>${MOUNT_NAME[m]}</small></span></button>`).join('')}<button class="opt" type="button" data-act="pick" data-v="none" aria-pressed="${S.mount==='none'}" data-log="相機：還沒有"><i></i><span>還沒有相機<small>幫你搭配相機和鏡頭</small></span></button>`;
  if(k==='tag')return `<h2 id="sheetT">想拍什麼？</h2><div class="optg">${[['夜景','城市燈光、橋、天際線'],['演唱會','離舞台遠、光線暗'],['人像','背景柔和的半身照'],['旅行','一顆走到底'],['街拍','輕便，隨手就拍'],['星空','需要廣角和大光圈']].map(([t,d])=>`<button type="button" data-act="pick" data-v="${t}" aria-pressed="${S.tag===t}" data-log="題材：${t}">${t}<small>${d}</small></button>`).join('')}</div>`;
  if(k==='dates')return `<div class="calh"><h2 id="sheetT">${SH.s0?'哪天還？':'哪天取件？'}</h2><span class="note">2026 年 12 月</span></div><div class="cal">${calHTML()}</div><p class="calf">${calFoot()}</p>`;
  return `<h2 id="sheetT">在哪裡拿？</h2>${LOCS.map(l=>`<button class="opt" type="button" data-act="pick" data-v="${l.id}" aria-pressed="${S.loc===l.id}" data-log="取件點：${l.name}"><span>${l.name}<small>${l.where}</small></span><span class="r">${l.hours}</span></button>`).join('')}`;
}
function calHTML(){
  const a=SH.s0||S.start,b=SH.s0?SH.hover:S.end;
  return WD.split('').map(w=>`<span>${w}</span>`).join('')+'<span></span><span></span>'+Array.from({length:31},(_,i)=>i+1).map(d=>{const dis=d<OPEN_FROM,e=d===a||(!SH.s0&&d===b),inn=a&&b&&d>a&&d<(SH.s0?b+1:b);return `<button type="button" class="day${e?' edge':''}${inn?(SH.s0?' pre':' in'):''}" data-act="day" data-d="${d}"${dis?' disabled':''} aria-pressed="${e}" aria-label="12 月 ${d} 日${dis?'，不可預約':''}" data-log="日期：12/${d}">${d}</button>`;}).join('');
}
const calFoot=()=>SH.s0?`${dlabel(SH.s0)}取件${SH.hover>SH.s0?`，${dlabel(SH.hover)}還，共 ${SH.hover-SH.s0} 天`:''}`:S.start&&S.end?`${dlabel(S.start)}取件，${dlabel(S.end)}還，共 ${days()} 天。要改就直接點新的取件日`:`12/${OPEN_FROM} 起可以預約`;
function openSheet(k,from,anchor){
  if(k==='start'||k==='end')k='dates';
  closeSheet(true);SH.k=k;SH.from=from||SH.from;SH.s0=null;SH.hover=0;SH.back=anchor||null;
  const sh=$('#sheet');sh.innerHTML=sheetHTML();sh.hidden=false;$('#scrim').hidden=false;
  if(anchor){anchor.setAttribute('aria-expanded','true');place(anchor);}
  const f=sh.querySelector('[aria-pressed=true]:not(:disabled)')||sh.querySelector('button:not(:disabled)');if(f)f.focus({preventScroll:true});
}
function place(a){
  const sh=$('#sheet');if(phone()){sh.style.left=sh.style.top='';return;}
  const r=a.getBoundingClientRect(),w=sh.offsetWidth,h=sh.offsetHeight;let x=SH.from==='panel'?r.right-w:r.left,y=r.bottom+10;
  if(y+h>innerHeight-12){
    if(r.top-h-10>8)y=r.top-h-10;
    else{y=clamp(r.top-40,12,Math.max(12,innerHeight-h-12));x=r.right+14+w<innerWidth-12?r.right+14:r.left-w-14;}   /* 上下都放不下就放旁邊，不蓋住正在填的格子 */
  }
  x=Math.max(12,Math.min(innerWidth-w-12,x));sh.style.left=x+'px';sh.style.top=y+'px';sh.style.setProperty('--ox',(r.left+40-x)+'px');
}
function closeSheet(quiet){
  const sh=$('#sheet');if(sh.hidden)return;sh.hidden=true;$('#scrim').hidden=true;$$('[aria-expanded=true]').forEach(b=>b.setAttribute('aria-expanded','false'));
  if(!quiet&&SH.back&&SH.back.isConnected)SH.back.focus({preventScroll:true});
}
const anchorOf=k=>{const key=k==='dates'?'start':k;return $(`[data-act=open][data-from="${SH.from}"][data-k="${key}"]`)||$(`[data-act=open][data-from="${SH.from}"][data-k="${k}"]`);};
/* 選完一格，自動帶到下一個還沒填的格子 */
function advance(k){
  closeSheet(true);sync();
  const o=order(),next=o.slice(o.indexOf(k)+1).concat(o.slice(0,Math.max(0,o.indexOf(k)))).find(x=>!filled(x));
  if(next&&SH.auto!==false)setTimeout(()=>{const a=anchorOf(next);if(a&&$('#sheet').hidden)openSheet(next,SH.from,a);},phone()?170:230);
  else{const a=anchorOf(k);if(a)a.focus({preventScroll:true});}
}
function pick(v){
  const k=SH.k;
  if(k==='mount'){S.mount=v;S.kind=v==='none'?'camera':'lens';paintMount();S.f.fit=true;S.warned='';}
  if(k==='tag')S.tag=v;if(k==='loc')S.loc=v;
  advance(k);
}
const inSheet=()=>!$('#sheet').hidden;
function paintCal(){
  const r=inSheet()?$('#sheet'):$('#pstage');if(!r)return;r.querySelector('.cal').innerHTML=calHTML();
  if(inSheet())r.querySelector('.calf').textContent=calFoot();else r.querySelector('.dsum').innerHTML=dsumHTML();
}
function pickDay(d){
  if(!SH.s0||d<=SH.s0){SH.s0=d;SH.hover=0;}
  else{S.start=SH.s0;S.end=d;SH.s0=null;paintCal();const f=inSheet();if(!f){$('#ptabs').innerHTML=tabsHTML();}setTimeout(()=>f?advance('dates'):fnext('dates'),f?240:420);return;}
  paintCal();if(inSheet())$('#sheetT').textContent='哪天還？';
  const b=$(`${inSheet()?'#sheet':'#pstage'} .day[data-d="${Math.min(31,d+1)}"]`);if(b)b.focus({preventScroll:true});
}
/* 條件改變後，只更新畫面上有用到的地方 */
function sync(){
  if($('#pickr'))drawPickr(0);
  const c=$('#cond');if(c){c.innerHTML=condHTML();refreshCatalog();}
  const p=$('#panel');if(p){const it=byId(S.cur);p.innerHTML=panelHTML(it);const bb=$('.buybar');if(bb)bb.outerHTML=buybar(it);}
  if($('#heroF'))setFocal(S.focal);
  rvScan();
}

/* ---------- 首頁 ---------- */
const ARR='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5"/></svg>';
const camBox=id=>`<div class="irisbox" aria-hidden="true"><canvas id="${id}" width="1200" height="800"></canvas></div>`;
const finderHead=tag=>`<div class="find-h"><${tag} class="h2" data-sp>選你要借的器材</${tag}><p class="lede" data-sp="body">一次回答一題，點圖就能選。</p></div>`;
/* 右下角的說明卡：畫面演到哪裡，就介紹哪裡 */
const CAP=[['這是一整台相機','機身加上 24mm F1.4 鏡頭。可以整組租，也可以拆開，只借你需要的那一樣。'],['鏡頭轉一下，就能拆下來','橘色的環叫卡口，機身和鏡頭同色才裝得上。這一組是 Sony 用的 E 卡口。'],['拆開來，就是兩種器材','左邊是鏡頭，決定拍得到多寬、夜裡拍得多亮。右邊是機身，中間的藍色方塊是感光元件。']];
const choice=(v,i)=>{const [t,d,m]=KIND[v];return `<article class="cho g" style="--i:${i}"><h3>${t}</h3><p>${d}</p><small>${m}</small><button type="button" class="btn sm" data-act="go-kind" data-v="${v}" data-log="首頁：借${t}">借${t}</button></article>`;};
const STEPS=[['回答幾個問題','借鏡頭或相機、想拍什麼、哪天用、在哪裡拿。'],['選一樣器材','只列出裝得上的，並告訴你原因。'],['到櫃子取件','掃 QR code 開櫃。押金是信用卡預授權，不會扣款。'],['歸還，或買下','四個取件點都能還。14 天內買下，租金全額折抵。']];
function vHome(){
  return `<div class="act1" id="act1">${camBox('cam')}
<div class="capbox"><div class="cap g" id="cap" aria-live="off"><small>畫面裡是什麼</small><b>${CAP[0][0]}</b><p>${CAP[0][1]}</p></div></div>
<section class="hero" aria-label="TryShot"><h1 data-sp><span>先拍，</span><span>再決定。</span></h1><div class="say1"><p class="sub" data-sp="body" data-d="350">相機和鏡頭按日租借，捷運站就能取件。14 天內買下，租金全額折抵。</p><a class="btn arr" href="#find" data-log="首頁：開始選器材"><span>開始選器材</span><i>${ARR}</i></a></div></section>
<section class="split" id="split"><div class="split-in"><h2 class="h2" data-sp data-cue>鏡頭和相機，<br>可以分開借</h2><div class="chos">${choice('lens',0)}${choice('camera',1)}</div></div></section>
<section class="find" id="findhome">${finderHead('h2')}${finderHTML()}</section></div>
<section class="view dark" aria-label="比較焦段"><div class="vf" id="vf">${sceneHTML('heroScene')}<output class="big" id="heroF" aria-hidden="true">20mm</output>
<div class="vf-in"><div class="tt"><h2 class="h2" data-sp>站在同一個位置，<br>看看差多少</h2><p class="lede" data-sp="body">左右拖曳，換不同焦段的鏡頭看同一座橋。</p></div>
<div class="vf-b">${matchHTML(lensFor(20))}<div class="dial g" id="dial" role="slider" tabindex="0" aria-label="焦段" aria-valuemin="20" aria-valuemax="200" aria-valuenow="20"><div class="ticks" id="ticks"></div><span class="needle"></span><p id="heroSee">${seeText(20)}</p></div></div></div></div></section>
<section class="ring" id="ring"><div class="pin"><div class="tx"><h2 class="h2" data-sp>同一個顏色，<br>就裝得上</h2><p class="lede" data-sp="body">每顆鏡頭都套著卡口色環。選好你的相機，網站只推薦同色的鏡頭；打開櫃子時，再用顏色核對一次。</p><ul class="keys g" data-rv>${['E','RF','Z','X','L'].map(m=>`<li data-m="${m}"><i></i>${m} 卡口<span>${MFULL[m]}</span></li>`).join('')}</ul></div><canvas id="seq" width="900" height="600" role="img" aria-label="橘色色環的鏡頭裝上橘色接環的相機"></canvas></div></section>
<section class="how dark" id="how"><div class="how-big"><h2 data-sp>怎麼租</h2></div><ol class="steps">${STEPS.map(([t,d],i)=>`<li class="g" data-rv><span class="n">步驟 ${i+1}</span><b>${t}</b><p>${d}</p></li>`).join('')}</ol></section>
<section class="faqs dark" id="faq">${camBox('cam2')}<div class="band faq"><h2 class="h2" data-sp>常見問題</h2><div class="list">${FAQ.map(([q,a],i)=>`<details class="g" data-rv style="--i:${i%3}"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
}
/* 分開那一段動得最快，影格加密一倍，所以進度和影格不是等距 */
const camF=p=>{const x=p*39;return x<=23?x:x<=35?23+(x-23)*2:x+12;};
/* 首頁相機：往下捲會旋轉、轉開接環，再分成鏡頭和機身；往上捲會裝回去 */
function bindCam(){
  const c=$('#cam');if(c){
    const t0=performance.now(),first=S.intro&&!calm(),cap=$('#cap'),box=cap.parentElement,fd=$('#findhome'),sp=$('#split'),sh=sp.querySelector('h2');S.intro=false;let st=0;
    camLoad(first?[7,5,3,1,0,2,4,6]:[0]);setTimeout(()=>camLoad(Array.from({length:IR.n},(_,i)=>i)),first?400:60);
    irisAdd(c,now=>{
      const v=innerHeight,y=scrollY,ph=phone(),p=clamp(y/(v*1.5)),k=first?clamp((now-t0-120)/1700):1,q=eo(clamp(p/.62));
      const gone=Math.max(0,y-(topOf(fd)-v*1.02))/v;                                                     /* 選擇器進場時，相機跟著頁面捲走 */
      const n=p<.30?0:p<.79?1:2;if(n!==st){st=n;cap.classList.add('sw');setTimeout(()=>{cap.querySelector('b').textContent=CAP[st][0];cap.querySelector('p').textContent=CAP[st][1];cap.classList.remove('sw');},calm()?0:170);}
      box.classList.toggle('off',p>.95);sp.classList.toggle('open',p>.95);
      const cu=clamp((p-.82)/.18);if(cu!==sh._cue){sh._cue=cu;rvKick();}
      return {f:7*(1-eo(k))*(1-p)+camF(p),x:(ph?.02:.22)*(1-q),y:(ph?.20:.075)*(1-q)+(ph?-.03:-.012)*q-gone*(v/c.offsetHeight),s:(ph?1:1)+(ph?-.31:-.04)*q,live:k<1};
    });
  }
  const c2=$('#cam2');if(c2)irisAdd(c2,()=>{const r=c2.closest('section').getBoundingClientRect(),v=innerHeight,p=clamp((v-r.top)/(r.height+v*.25));return {f:camF(1-p),x:0,y:.12-.14*p,s:.96+.10*p};});
}
/* 捲動時播放鏡頭裝上機身的 26 張算圖。目前影格會慢慢追上捲動位置，滾輪一格一格捲也不會跳 */
const SEQ={n:26,im:[],on:false};
function bindRing(){
  const r=$('#ring');if(!r)return;const c=$('#seq'),g=c.getContext('2d');let last=-1;
  const draw=i=>{const im=SEQ.im[i];if(!im||!im.complete||!im.naturalWidth)return;last=i;g.clearRect(0,0,900,600);g.drawImage(im,0,0,900,600);r.classList.toggle('lock',i>=SEQ.n-2);};
  const load=()=>{if(SEQ.on)return;SEQ.on=true;for(let i=0;i<SEQ.n;i++){const im=new Image();im.onload=()=>{if(i===Math.round(cur<0?want():cur))draw(i);};im.src=`img/seq/${String(i).padStart(2,'0')}.webp`;SEQ.im[i]=im;}};
  const want=()=>{if(calm())return SEQ.n-1;const b=r.getBoundingClientRect(),p=Math.max(0,Math.min(1,(-b.top+innerHeight*.12)/(b.height-innerHeight*1.02)));return Math.round(Math.min(1,p*1.12)*(SEQ.n-1));};
  let cur=-1,raf=0;
  const run=()=>{raf=0;if(!r.isConnected)return;const w=want();cur=cur<0||calm()?w:cur+(w-cur)*.16;if(Math.abs(w-cur)<.4)cur=w;const i=Math.round(cur);if(i!==last)draw(i);if(cur!==w)raf=requestAnimationFrame(run);};
  const tick=()=>{if(!r.isConnected){removeEventListener('scroll',tick);return;}const t=r.getBoundingClientRect().top;if(t<innerHeight*2)load();if(!raf)raf=requestAnimationFrame(run);};
  addEventListener('scroll',tick,{passive:true});tick();
}
function vFind(){return `<div class="act1 solo"><section class="find solo">${finderHead('h1')}${finderHTML()}</section></div>`;}

/* ---------- 器材列表 ---------- */
function card(it,extra,i=0){
  return `<article class="card g${fits(it)?'':' nofit'}" data-rv style="--i:${i%3}">${shotHTML(it)}<button class="save" type="button" data-act="save" data-id="${it.id}" aria-pressed="${S.saved.has(it.id)}" aria-label="收藏 ${esc(it.name)}">${HEART}</button><a class="nm" href="#item-${it.id}">${esc(it.name)}</a><div class="row">${extra?`<span class="note">${esc(extra)}</span>`:mk(it)}<span class="pr">${priceText(it.price)}</span></div></article>`;
}
function filtered(){
  const f=S.f,q=f.q.trim().toLowerCase();
  return ITEMS.filter(it=>(f.type==='all'||(f.type==='award'?!!it.award:f.type==='lens'?it.kind==='lens':it.cat===f.type))&&(!S.tag||f.tag==='any'||it.tags.includes(S.tag))&&(!q||(it.name+' '+subOf(it)+' '+it.tags.join(' ')).toLowerCase().includes(q)));
}
const condHTML=()=>[['mount','你的相機'],['tag','題材'],['dates','日期'],['loc','取件點']].map(([k,l])=>{const t=k==='dates'?(days()?`${sdate(S.start)} 到 ${sdate(S.end)}`:''):fieldText(k);return `<button type="button" class="c${t?' on':''}" data-act="open" data-k="${k}" data-from="cond" aria-haspopup="dialog" data-log="條件列：${l}">${t||l}</button>`;}).join('')+(S.mount||S.tag||S.start||S.loc?'<button type="button" class="link" data-act="cond-clear">清除條件</button>':'');
function gridHTML(){
  const all=filtered(),ok=all.filter(fits),no=all.filter(i=>!fits(i));
  if(!all.length){log('empty','篩選後沒有器材');return `<div class="empty g"><h3>沒有符合的器材</h3><p>${S.tag?`目前的題材是「${S.tag}」。`:''}換個關鍵字，或清除條件再看一次。</p><button class="btn ghost sm" type="button" data-act="f-clear">清除全部條件</button></div>`;}
  const bar=hasCam()?`<div class="fitbar"><p>${ok.filter(i=>i.kind==='lens').length} 顆${S.tag&&S.f.tag!=='any'?`適合拍${S.tag}的`:''}鏡頭裝得上你的 ${MOUNT_SHORT[S.mount]} 相機</p>${no.length?`<label class="switch"><input type="checkbox" id="fit"${S.f.fit?' checked':''}><i></i>只看裝得上的</label>`:''}</div>`:`<div class="fitbar"><p>共 ${all.length} 件器材</p></div>`;
  return bar+`<div class="grid">${ok.map((x,i)=>card(x,'',i)).join('')}</div>`+(no.length&&!S.f.fit?`<h2 class="subhead">這 ${no.length} 顆裝不上你的 ${MOUNT_SHORT[S.mount]} 相機</h2><div class="grid">${no.map((x,i)=>card(x,'',i)).join('')}</div>`:'');
}
function vCatalog(){
  return `<section class="band tight"><div class="cat-h"><h1 class="h2" data-sp>全部器材</h1><label class="search g"><span class="sr">搜尋器材</span><input id="q" type="search" placeholder="搜尋型號，例如 24mm、Sony" value="${esc(S.f.q)}" autocomplete="off"></label></div>
<div class="cond" id="cond">${condHTML()}</div><div class="frow" id="filters" role="group" aria-label="類別">${[['all','全部'],['prime','定焦鏡'],['zoom','變焦鏡'],['camera','相機機身'],['cine','電影攝影機']].map(([v,t])=>`<button class="chip" type="button" data-act="f" data-v="${v}" aria-pressed="${S.f.type===v}" data-log="類別：${t}">${t}</button>`).join('')}</div><div id="cgrid">${gridHTML()}</div></section>`;
}
function refreshCatalog(){const g=$('#cgrid');if(!g)return;g.innerHTML=gridHTML();$$('#filters .chip').forEach(b=>b.setAttribute('aria-pressed',String(S.f.type===b.dataset.v)));rvScan();}

/* ---------- 器材頁 ---------- */
const need=it=>it.kind==='lens'&&!S.mount?'mount':!(S.start&&S.end)?'dates':!S.loc?'loc':'';
const NEEDT={mount:'選你的相機',dates:'選取件與歸還日',loc:'選取件點'};
function altOf(it){return ITEMS.filter(x=>x.kind==='lens'&&x.mount===S.mount).map(x=>({x,s:(x.name.split('（')[0]===it.name.split('（')[0]?9:0)+x.tags.filter(t=>it.tags.includes(t)).length*2-Math.abs(Math.log(x.fmin/it.fmin))})).sort((a,b)=>b.s-a.s)[0]?.x;}
function fitHTML(it){
  if(it.kind==='fixed')return `<div class="fit"><p>鏡頭固定在機身上，不用另外借鏡頭。</p></div>`;
  const lc=MCOL[it.mount][0];
  if(it.kind!=='lens')return `<div class="fit"><svg viewBox="0 0 58 42" aria-hidden="true"><circle cx="29" cy="21" r="17" stroke="${lc}"/></svg><p>使用 ${MOUNT_NAME[it.mount]}鏡頭。<br><a href="#catalog" data-act="cat-mount" data-m="${it.mount}">看裝得上的鏡頭</a></p></div>`;
  if(!S.mount)return `<div class="fit"><svg viewBox="0 0 58 42" aria-hidden="true"><circle cx="20" cy="21" r="15" stroke="#C5C8CF" stroke-dasharray="4 4"/><circle cx="41" cy="21" r="15" stroke="${lc}"/></svg><p>這是 ${MOUNT_NAME[it.mount]}鏡頭。<br>選你的相機，確認裝不裝得上。</p></div>`;
  if(S.mount==='none')return `<div class="fit"><svg viewBox="0 0 58 42" aria-hidden="true"><circle cx="29" cy="21" r="17" stroke="${lc}"/></svg><p>要搭配 ${MOUNT_NAME[it.mount]}的相機。<br><a href="#catalog" data-act="cat-mount" data-m="${it.mount}" data-cam="1">一起租一台</a></p></div>`;
  const ok=it.mount===S.mount,mc=MCOL[S.mount][0];
  if(!ok&&S.warned!==it.id+S.mount){S.warned=it.id+S.mount;log('warn',`不相容：${it.name} 對 ${MOUNT_SHORT[S.mount]}`);}
  return ok?`<div class="fit"><svg viewBox="0 0 58 42" aria-hidden="true"><circle cx="29" cy="21" r="17" stroke="${mc}"/><path d="m21.5 21.5 5.2 5.2 10-11" fill="none" stroke="#11131A" stroke-width="3"/></svg><p><strong class="no">裝得上你的 ${MOUNT_SHORT[S.mount]} 相機</strong><br><span class="note">同樣是 ${MOUNT_NAME[it.mount]}</span></p></div>`
   :`<div class="fit" role="alert"><svg viewBox="0 0 58 42" aria-hidden="true"><circle cx="12" cy="21" r="9" stroke="${mc}"/><circle cx="46" cy="21" r="9" stroke="${lc}"/><path d="m25 17 8 8m0-8-8 8" fill="none" stroke="#11131A" stroke-width="2"/></svg><p><strong class="no">裝不上你的 ${MOUNT_SHORT[S.mount]} 相機</strong><br><span class="note">這顆是 ${MOUNT_NAME[it.mount]}</span></p></div>`;
}
function ctaHTML(it,full){
  if(!fits(it)){const a=altOf(it);return a?`<a class="btn go${full?' block':''}" href="#item-${a.id}" data-log="換成裝得上的">改看裝得上的鏡頭</a>`:`<a class="btn${full?' block':''}" href="#find">重新找鏡頭</a>`;}
  const n=need(it);return `<button class="btn${n?'':' go'}${full?' block':''}" type="button" data-act="book">${n?NEEDT[n]:'預約租借'}</button>`;
}
const swapHTML=it=>{const r=picks(),n=r?r.filter(x=>x.it.id!==it.id).length:0;return `<p class="swap"><button class="link" type="button" data-act="swap" data-log="換一顆">${n?`換一顆，回到另外 ${n} 個推薦`:'換一顆，回去重新選'}</button></p>`;};
function panelHTML(it){
  const r=(k,l,t)=>`<button class="rw" type="button" data-act="open" data-k="${k}" data-from="panel" aria-haspopup="dialog" data-log="器材頁：${l}"><span>${l}</span><b class="${t?'':'ph'}">${t||'還沒選'}</b><em>${t?'修改':'選擇'}</em></button>`,d=days();
  const loc=S.loc&&locById(S.loc),bad=!fits(it),a=bad&&altOf(it);
  return `<p class="note">${esc(subOf(it))}</p><h1>${esc(it.name)}</h1>${swapHTML(it)}<p class="pd">${esc(it.desc)}</p>${fitHTML(it)}
<div class="rows">${it.kind==='lens'?r('mount','你的相機',S.mount?fieldText('mount'):''):''}${r('dates','日期',d?`${dlabel(S.start)}到 ${dlabel(S.end)}`:'')}${r('loc','取件點',loc?loc.name:'')}</div>
<div class="sum"><div><span>租金 ${nt(it.price)} × ${d||'–'} 天</span><span>${d?nt(it.price*d):'–'}</span></div><div><span>押金，信用卡預授權，不扣款</span><span>${nt(deposit(it))}</span></div><div class="t"><span>${d?'應付':'每天'}</span><span>${nt(it.price*(d||1))}</span></div></div>
<div class="ctarow">${ctaHTML(it,1)}<button class="save sqsave" type="button" data-act="save" data-id="${it.id}" aria-pressed="${S.saved.has(it.id)}" aria-label="收藏 ${esc(it.name)}">${HEART}</button></div>
${bad?`<p class="alt">${a?`推薦 ${esc(a.name)}。`:''}<button class="link" type="button" data-act="book-any">我要用轉接環，仍要預約這顆</button></p>`:`<p class="note" style="margin-top:14px">14 天內買下同型號新品，租金全額折抵。</p>`}`;
}
function buybar(it){const d=days();return `<div class="buybar g"><div><small>${d?`${d} 天租金`:'每天'}</small><b>${nt(it.price*(d||1))}</b></div>${ctaHTML(it)}</div>`;}
const segF=it=>it.zoom?[...new Set([it.fmin,it.fmin<40&&it.fmax>50?35:Math.round(Math.sqrt(it.fmin*it.fmax)/5)*5,it.fmax])]:[it.fmin];
function seeHTML(it){
  if(it.kind!=='lens')return '';const fs=segF(it);
  return `<section class="seebox"><h2 data-sp>站在河邊，這顆拍得到多少</h2><div class="view dark" data-rv>${sceneHTML('itemScene')}<output class="g" id="itemSee"></output></div><div class="segs" role="group" aria-label="比較焦段">${fs.map((f,i)=>`<button class="chip" type="button" data-act="see" data-f="${eq(it,f)}" data-l="${f}mm" aria-pressed="${i===0}" data-log="看範圍：${f}mm">${f}mm</button>`).join('')}<button class="chip" type="button" data-act="see" data-f="26" data-l="手機主鏡頭" aria-pressed="false" data-log="看範圍：手機">手機主鏡頭</button></div></section>`;
}
function specHTML(it){
  const r=[['類型',CAT_NAME[it.cat]],['卡口',MOUNT_NAME[it.mount]]];if(it.sensor)r.push(['感光元件',it.sensor]);
  if(it.kind==='lens')r.push(['焦距',it.fmin===it.fmax?`${it.fmin}mm`:`${it.fmin}–${it.fmax}mm`],['最大光圈','F'+it.ap]);
  r.push(['適合題材',it.tags.join('、')],['器材參考價',nt(it.value)]);
  return `<div class="specbox g" data-rv><table class="spec"><caption class="sr">規格</caption><tbody>${r.map(([k,v])=>`<tr><th scope="row">${k}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>`;
}
function vItem(id){
  const it=byId(id);if(!it)return vHome();S.cur=it.id;S.shot='a';
  return `<section class="band tight"><p class="crumbs"><a href="#catalog">全部器材</a></p><div class="pdp"><div class="media"><div class="stagebox g"><img class="prod" id="mainShot" src="${img(it.id)}" alt="${esc(it.name)} 的 3D 示意圖" width="960" height="720"><button class="save onlym" type="button" data-act="save" data-id="${it.id}" aria-pressed="${S.saved.has(it.id)}" aria-label="收藏 ${esc(it.name)}">${HEART}</button></div><div class="thumbs" role="group" aria-label="換角度">${['a','b'].map((v,i)=>`<button class="g" type="button" data-act="shot" data-v="${v}" aria-pressed="${!i}" aria-label="角度 ${i+1}"><img src="${img(it.id,v)}" alt=""></button>`).join('')}</div></div><aside class="panel g" id="panel">${panelHTML(it)}</aside><div class="more">${seeHTML(it)}${specHTML(it)}</div></div></section>${buybar(it)}`;
}
function bindItem(){const it=byId(S.cur);if(!it||it.kind!=='lens')return;S.seeF=eq(it,it.fmin);setScene($('#itemScene'),S.seeF);$('#itemSee').textContent=`${it.fmin}mm，${seeText(S.seeF)}`;}

/* ---------- 預約 ---------- */
function emptyView(title,head,text,cta,href){return `<section class="band tight"><h1 class="h2" data-sp>${title}</h1><div class="empty g"><h3>${head}</h3><p>${text}</p><a class="btn" href="${href}">${cta}</a></div></section>`;}
function vCheckout(){
  const it=byId(S.itemId);
  if(!it)return emptyView('確認預約','還沒有選器材','說說你想拍什麼，我們列出裝得上的鏡頭。','去選器材','#find');
  if(!(S.start&&S.end&&S.loc))return emptyView('確認預約','日期或取件點還沒選','回到器材頁補上就能預約。','回到器材頁','#item-'+it.id);
  const d=days(),l=locById(S.loc);
  return `<section class="band tight"><p class="crumbs"><a href="#item-${it.id}">${esc(it.name)}</a></p><h1 class="sr">確認預約</h1><div class="co"><div class="g"><p class="say mini">${dlabel(S.start)}在 <b>${esc(l.name)}</b> 拿 <b>${esc(it.name)}</b>，${dlabel(S.end)}還。</p><p style="margin:12px 0 28px"><a class="link" href="#item-${it.id}">改日期或取件點</a>　<button class="link" type="button" data-act="swap" data-log="確認頁：換一顆">換一顆器材</button></p>
<div class="blk"><h2>取件通知傳給誰</h2><div class="two"><div class="field"><label for="cname">姓名</label><input class="inp" id="cname" value="王小明" autocomplete="off"></div><div class="field"><label for="cphone">手機</label><input class="inp" id="cphone" value="0912-345-678" inputmode="tel" autocomplete="off"></div></div><div id="err-contact"></div></div>
<div class="blk"><h2>付款方式</h2><label class="radio"><input type="radio" name="pay" value="card" checked>信用卡，末四碼 4417</label><label class="radio"><input type="radio" name="pay" value="linepay">LINE Pay</label></div></div>
<aside class="side g"><div class="stagebox"><img class="prod" src="${img(it.id)}" alt=""></div><div class="sum"><div><span>租金 ${nt(it.price)} × ${d} 天</span><span>${nt(it.price*d)}</span></div><div><span>押金預授權，歸還後 3 天內釋放</span><span>${nt(deposit(it))}</span></div><div class="t"><span>現在付款</span><span>${nt(it.price*d)}</span></div></div><label class="agree" id="agreeL"><input type="checkbox" id="agree"><span>我同意租借規範與損壞處理方式</span></label><div id="err-agree"></div><button class="btn go block" type="button" data-act="confirm">確認預約</button></aside></div></section>`;
}
function ticketInfo(b){const it=byId(b.itemId),l=locById(b.loc);return `<p class="code">${esc(b.code)}</p><p class="note">取件碼</p><dl class="kv"><dt>器材</dt><dd>${esc(it.name)}</dd><dt>取件</dt><dd>${dlabel(b.start)}，${esc(l.name)}</dd><dt>歸還</dt><dd>${dlabel(b.end)}，四個取件點都能還</dd></dl>`;}
function lockersHTML(b){const it=byId(b.itemId);return `<div class="lockers g" aria-hidden="true">${['A01','A02'].map(x=>`<div class="lk">${x}</div>`).join('')}<div class="lk big"><img src="${img(it.id)}" alt=""><div class="door">B07</div></div>${['A03','A04','C01','C02','C03','C04'].map(x=>`<div class="lk">${x}</div>`).join('')}</div>`;}
function vDone(){
  const b=S.booking;if(!b)return vBookings();const store=b.loc==='zhongshan';
  return `<section class="done dark"><div class="done-in"><div class="tick g"><h1 class="h2" data-sp>預約完成</h1><p class="lede">${store?'到門市出示 QR code 就能取件。':'到智慧櫃掃 QR code，你的櫃門就會打開。'}取件前一天會傳簡訊提醒。</p>${ticketInfo(b)}<div class="qrrow">${qr(b.code)}${T.pending?'':`<div class="ctas"><a class="btn" href="#home">回首頁</a></div>`}</div>${T.pending?`<div class="surveycall"><p>任務完成，謝謝你！</p>${T.mode==='lab'?'<a href="#finish">研究者筆記</a>':''}</div>`:''}</div>${lockersHTML(b)}</div></section>`;
}
function vBookings(){const b=S.booking;if(!b)return emptyView('我的預約','還沒有預約','說說你想拍什麼，我們列出裝得上的鏡頭。','去選器材','#find');return `<section class="band tight"><h1 class="h2" data-sp>我的預約</h1><div class="ticketbox g">${ticketInfo(b)}${qr(b.code)}</div></section>`;}
function vSaved(){const l=ITEMS.filter(i=>S.saved.has(i.id));if(!l.length)return emptyView('收藏','還沒有收藏','看到想試的器材，按愛心就會收在這裡。','看全部器材','#catalog');return `<section class="band tight"><h1 class="h2" data-sp style="margin-bottom:32px">收藏</h1><div class="grid">${l.map((x,i)=>card(x,'',i)).join('')}</div></section>`;}

/* ---------- 研究者頁面 ---------- */
function vTest(){
  const mine=a=>a.filter(s=>s.version===T.version).length;
  const next=Math.min(12,Math.max(mine(lsAll()),mine(cloudCache))+1);
  return `<section class="band tight"><p class="crumbs">研究者測試模式</p><h1 class="h2" data-sp>設定測試</h1><p class="lede">這頁給研究者使用。設定好受測者後，把裝置交給受測者閱讀任務說明。每開始一次任務，網站的收藏、預約和篩選都會重設。</p>
<div class="rform"><div class="field"><label for="tpid">受測者編號</label><select class="sel" id="tpid">${Array.from({length:12},(_,i)=>`<option${i+1===next?' selected':''}>P${i+1}</option>`).join('')}</select></div>
<div class="field"><label for="tver">原型版本</label><input class="inp" id="tver" value="${T.version}" readonly></div>
<div class="field"><label for="tdev">受測裝置</label><select class="sel" id="tdev"><option${innerWidth<=760?' selected':''}>手機</option><option${innerWidth>760?' selected':''}>電腦</option></select></div>
<p class="note" id="storeNote">${storeNote()}</p>
<button class="btn" type="button" data-act="t-ready">下一步：顯示任務說明</button><a class="link" href="#results">看已收集的資料</a></div></section>`;
}
function vJoin(){
  return `<section class="band tight"><p class="crumbs">TryShot ${T.version} 使用者測試</p><h1 class="h2" data-sp>網站使用體驗測試</h1><p class="lede">請先閱讀下列描述的任務，並接著開始操作網站，約 3 分鐘內即可完成。</p>
<div class="taskcard g"><p class="note" style="margin:0 0 6px">你的任務</p><p class="big">${TASK_TEXT}</p><ol><li>按「開始任務」後開始計時，請像平常用網站一樣操作。</li><li>忘記任務時，按畫面上的「看任務」。</li><li>做不下去可以按「結束任務」，這也是有用的結果。</li><li>中途請不要重新整理頁面，紀錄會消失。</li></ol><button class="btn" type="button" data-act="p-start">開始任務</button></div>
<p class="note" style="max-width:760px;margin-top:14px">網站會記錄操作時間、點擊和各頁停留時間，不記錄姓名或帳號。資料只用於「產品服務系統設計」課程作業。</p></section>`;
}
function vFinish(){
  const s=T.session;
  if(!s)return vJoin();
  return `<section class="band tight"><h1 class="h2" data-sp>謝謝你的操作</h1><p class="lede">任務已經結束，紀錄也存好了。</p>
${s.mode==='lab'?`<div class="taskcard g"><h2 style="margin:0 0 6px;font-size:20px">研究者區</h2><p class="note" style="margin:0 0 14px">${esc(s.pid)}，${s.completed?'完成任務':'沒有完成任務'}，${s.success?'任務正確':'任務有誤'}，用時 ${s.durationSec} 秒。</p>
<div class="field"><label for="obs">觀察筆記：卡住的地方、說過的話</label><textarea class="inp" id="obs">${esc(s.note||'')}</textarea></div>
<div class="tools"><button class="btn sm" type="button" data-act="t-note">儲存筆記</button><a class="btn ghost sm" href="#test">下一位受測者</a><a class="btn ghost sm" href="#results">看所有結果</a></div></div>`:''}</section>`;
}
function vTask(){
  if(!T.pid)return vTest();
  return `<section class="band tight"><h1 class="h2" data-sp>你的任務</h1><div class="taskcard g"><p class="big">${TASK_TEXT}</p><ol><li>請像平常用網站一樣操作，可以邊做邊說出你在想什麼。</li><li>過程中研究者不會提示你。</li><li>覺得完成了，或想放棄，都可以直接告訴研究者。</li></ol><button class="btn" type="button" data-act="t-start">開始任務</button></div></section>`;
}
const yn=v=>v===true?'是':v===false?'否':'';
const COLS=[['受測者','pid'],['版本','version'],['裝置','device'],['開始時間','startedAt'],['完成任務',s=>s.completed?'是':'否'],['任務正確',s=>s.success?'是':'否'],['完成時間（秒）','durationSec'],['驗證錯誤數','errors'],['不相容提示數','warnings'],['返回次數','backs'],['點擊數','clicks'],['最久停留畫面','longestView'],['卡口正確',s=>yn(s.checks?.mount)],['選了夜景鏡頭',s=>yn(s.checks?.night)],['取件日正確',s=>yn(s.checks?.start)],['歸還日正確',s=>yn(s.checks?.end)],['取件點正確',s=>yn(s.checks?.loc)],['預約器材',s=>s.final?.item||''],['預約日期',s=>s.final?`${s.final.start}–${s.final.end}`:''],['取件點',s=>s.final?.loc||''],['觀察筆記','note'],['各畫面停留秒數',s=>dwellText(s.dwell)],['紀錄編號','id']];
function dwellText(d){return (Array.isArray(d)?d.map(x=>[x.view,x.sec]):Object.entries(d||{})).map(([v,s])=>`${v} ${s} 秒`).join('；');}
const val=(s,c)=>typeof c[1]==='function'?c[1](s):(s[c[1]]??'');
const csvCell=v=>{v=String(v??'');return /[",\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;};
function toCSV(list){return [COLS.map(c=>csvCell(c[0])).join(','),...list.map(s=>COLS.map(c=>csvCell(val(s,c))).join(','))].join('\r\n');}
let resultList=[];
function vResults(){return `<section class="band tight"><p class="crumbs"><a href="#test">研究者測試模式</a> / 結果</p><h1 class="h2" data-sp>測試結果</h1><p class="note" id="rnote">讀取中…</p><div id="rbody"></div></section>`;}
function summaryRows(list){
  const vers=[...new Set(list.map(s=>s.version))].sort();
  return vers.map(v=>{
    const a=list.filter(s=>s.version===v),done=a.filter(s=>s.completed),f=x=>Number.isFinite(x)?x.toFixed(1):'–';
    return `<tr><td>${esc(v)}</td><td class="num">${a.length}</td><td class="num">${Math.round(done.length/a.length*100)}%</td><td class="num">${Math.round(a.filter(s=>s.success).length/a.length*100)}%</td><td class="num">${f(mean(done.map(s=>s.durationSec).filter(x=>typeof x==='number')))}</td></tr>`;
  }).join('');
}
async function renderResults(){
  const {list,warn}=await loadSessions();resultList=list;
  const note=$('#rnote');if(!note)return;
  note.textContent=(warn?warn+' ':'')+(list.length?`共 ${list.length} 筆紀錄。`:'還沒有任何紀錄。');
  if(!list.length){$('#rbody').innerHTML=`<p><a class="btn" href="#test">開始第一位受測者</a></p>`;return;}
  const rows=list.map(s=>`<tr><td>${esc(s.pid)}</td><td>${esc(s.version)}</td><td>${esc(s.device)}</td><td>${s.completed?'是':'否'}</td><td>${s.success?'是':'否'}</td><td class="num">${esc(s.durationSec??'')}</td><td class="num">${esc(s.errors??'')}</td><td class="num">${esc(s.warnings??'')}</td><td class="num">${esc(s.backs??'')}</td><td>${esc(s.longestView||'')}</td><td class="wrap">${esc(s.note||'')}</td><td>${s._src==='cloud'?'雲端':'只在這台裝置'}</td><td><span id="del-${esc(s.id)}"><button class="link" type="button" data-act="r-del" data-id="${esc(s.id)}">刪除</button></span></td></tr>`).join('');
  $('#rbody').innerHTML=`<h2 style="font-size:20px;margin:24px 0 10px">各版本摘要</h2><div class="scroll"><table class="rtable"><thead><tr><th>版本</th><th>人數</th><th>完成率</th><th>任務正確率</th><th>平均完成時間（秒）</th></tr></thead><tbody>${summaryRows(list)}</tbody></table></div>
<div class="tools"><button class="btn sm" type="button" data-act="r-copy-csv">複製 CSV</button><button class="btn ghost sm" type="button" id="dlcsv" data-act="r-dl-csv"${DL?'':' hidden'}>下載 CSV</button><button class="btn ghost sm" type="button" data-act="r-copy-json">複製完整 JSON（含操作紀錄）</button></div><div id="copyout"></div>
<h2 style="font-size:20px;margin:24px 0 10px">每位受測者</h2><div class="scroll"><table class="rtable"><thead><tr><th>受測者</th><th>版本</th><th>裝置</th><th>完成</th><th>正確</th><th>時間（秒）</th><th>驗證錯誤</th><th>不相容提示</th><th>返回</th><th>最久停留</th><th>筆記</th><th>存放位置</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
async function copyText(text,label){
  try{await navigator.clipboard.writeText(text);toast(label+'已複製');}
  catch(e){$('#copyout').innerHTML=`<p class="note">無法自動複製，請全選下面的內容後手動複製。</p><textarea class="inp copybox" readonly>${esc(text)}</textarea>`;$('#copyout textarea').select();}
}

/* ---------- 路由 ---------- */
const VIEWS={home:vHome,how:vHome,faq:vHome,find:vFind,advisor:vFind,catalog:vCatalog,item:vItem,checkout:vCheckout,done:vDone,bookings:vBookings,saved:vSaved,test:vTest,join:vJoin,finish:vFinish,task:vTask,results:vResults};
const app=$('#app');let navFlag=false,prevView='';
function go(h){navFlag=true;if(location.hash==='#'+h){navFlag=false;render();}else location.hash=h;}
function current(){const h=decodeURIComponent(location.hash.slice(1))||'home';if(h.startsWith('item-'))return ['item',h.slice(5)];return VIEWS[h]?[h,'']:['home',''];}
function updateCounts(){const a=$('#savedCount'),b=$('#bookCount');a.hidden=!S.saved.size;a.textContent=S.saved.size;b.hidden=!S.booking;b.textContent=1;}
const isHome=v=>v==='home'||v==='how'||v==='faq';
/* 導覽條底下是暗場時，玻璃和文字跟著換色 */
function overHero(){const y=phone()?innerHeight-40:43,on=sel=>[...$$(sel)].some(e=>{const r=e.getBoundingClientRect();return r.top<=y&&r.bottom>y;});$('#top').classList.toggle('dark',on('main section.dark,.foot'));}
function swap(view,arg){
  stopGlide();app.innerHTML=VIEWS[view](arg);
  const nav={item:'catalog',advisor:'find'}[view]||view,tab={how:'home',faq:'home',item:'catalog',checkout:'bookings',done:'bookings',advisor:'find'}[view]||view;
  $$('[data-nav]').forEach(a=>a.dataset.nav===nav?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $$('[data-tab]').forEach(a=>a.dataset.tab===tab?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  document.body.classList.toggle('buying',view==='item');updateCounts();
  if(isHome(view)){bindHero();bindRing();}
  if(isHome(view))bindCam();
  if(view==='item')bindItem();
  if(view==='results')renderResults();
  if(view==='how'||view==='faq'){const el=document.getElementById(view);if(el)el.scrollIntoView();}
  else window.scrollTo(0,0);
  overHero();rvScan();app.focus({preventScroll:true});
}
function render(){
  const [view,arg]=current();closeSheet(true);track(view,arg);
  const old=prevView;prevView=view;
  if(old&&document.startViewTransition&&!calm()&&!document.hidden&&old!==view){
    /* 同一件器材的圖，從列表或推薦卡放大到器材頁，再縮進確認頁 */
    if(view==='item'){const im=S.tap||$(`[data-prod="${arg}"] img.p`);if(im&&im.isConnected){$$('.prod').forEach(x=>x.classList.remove('prod'));im.classList.add('prod');}}
    S.tap=null;
    try{const t=document.startViewTransition(()=>swap(view,arg));t.finished.catch(()=>{});t.ready.catch(()=>{});return;}catch(e){}
  }
  S.tap=null;swap(view,arg);
}
addEventListener('hashchange',()=>{if(!navFlag)log('back','用瀏覽器上一頁或下一頁');navFlag=false;render();});
addEventListener('scroll',overHero,{passive:true});
addEventListener('resize',()=>{closeSheet(true);if($('.vf')){dialK=phone()?190:270;}});

/* ---------- 互動 ---------- */
function startTask(){
  resetSite();Object.assign(T,{active:true,codes:[],pending:false,t0:performance.now(),start:new Date().toISOString(),events:[],view:'',vt:0,dwell:{},err:0,warn:0,backs:0,clicks:0,session:null});
  S.intro=true;$('#taskpop p').textContent=TASK_TEXT;showPill(true);go('home');
}
function book(it){S.itemId=it.id;go('checkout');}
let stopSee=()=>{};
function act(el){
  const a=el.dataset.act,d=el.dataset;
  switch(a){
    case 'open':openSheet(d.k,d.from,el);break;
    case 'pick':pick(d.v);break;
    case 'fpick':fpick(d.k,d.v);break;
    case 'step':clearTimeout(fTimer);toStep(d.k);break;
    case 'see-ans':toAnswer();break;
    case 'swap':{if(!S.mount||!S.tag)S.step=S.kind?'mount':'kind';go('find');setTimeout(toAnswer,calm()?0:450);break;}
    case 'go-kind':S.step='kind';fpick('kind',d.v);$('#findhome').scrollIntoView({behavior:calm()?'auto':'smooth',block:'start'});break;
    case 'day':pickDay(+d.d);break;
    case 'cond-clear':Object.assign(S,{kind:'',step:'kind',mount:'',tag:'',start:null,end:null,loc:''});paintMount();sync();break;
    case 'save':{const id=d.id,on=!S.saved.has(id);on?S.saved.add(id):S.saved.delete(id);$$(`[data-act=save][data-id="${id}"]`).forEach(b=>b.setAttribute('aria-pressed',String(on)));updateCounts();toast(on?'已加入收藏':'已取消收藏');break;}
    case 'f':S.f.type=d.v;refreshCatalog();break;
    case 'f-clear':{Object.assign(S,{kind:'',step:'kind',mount:'',tag:''});S.f={type:'all',mount:'all',tag:'all',q:'',fit:true};paintMount();const q=$('#q');if(q)q.value='';sync();break;}
    case 'cat':S.f={type:d.type,mount:'all',tag:'all',q:'',fit:true};break;
    case 'cat-mount':if(d.cam){S.f={type:'camera',mount:'all',tag:'any',q:'',fit:true};}else{S.mount=d.m;S.kind='lens';paintMount();S.f={type:'lens',mount:'all',tag:'any',q:'',fit:true};}break;
    case 'shelf':{const s=$('#shelf');s.scrollBy({left:+d.d*(s.firstElementChild.offsetWidth+24),behavior:calm()?'auto':'smooth'});break;}
    case 'shot':{S.shot=d.v;const m=$('#mainShot');$$('.thumbs button').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));const u=img(S.cur,d.v);if(m.animate&&!calm()){m.animate([{opacity:1},{opacity:0}],{duration:130,fill:'forwards'}).onfinish=()=>{m.src=u;m.animate([{opacity:0,transform:'scale(.97)'},{opacity:1,transform:'none'}],{duration:340,easing:'cubic-bezier(.2,.75,.2,1)',fill:'forwards'});};}else m.src=u;break;}
    case 'see':{const f=+d.f;$$('.segs .chip').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));stopSee();stopSee=glide(S.seeF,f,800,x=>{S.seeF=x;setScene($('#itemScene'),x);});$('#itemSee').textContent=`${d.l}，${seeText(f)}`;break;}
    case 'book':{const it=byId(S.cur),n=need(it);if(n){log('guide','按預約時補選'+NEEDT[n]);openSheet(n,'panel',$(`#panel [data-k="${n}"]`));if(!phone())place($(`#panel [data-k="${n}"]`));return;}book(it);break;}
    case 'book-any':{const it=byId(S.cur);if(!(S.start&&S.end)||!S.loc){openSheet(!(S.start&&S.end)?'dates':'loc','panel',$(`#panel [data-k="${!(S.start&&S.end)?'dates':'loc'}"]`));return;}log('warn','不相容仍預約');book(it);break;}
    case 'confirm':{
      const ok=$('#agree').checked,name=$('#cname').value.trim(),ph=$('#cphone').value.trim(),c=!name||!ph;
      setErr('err-contact',c?'填寫姓名和手機，取件通知會傳到這支手機。':'');setErr('err-agree',ok?'':'勾選同意後就能預約。');
      if(!ok||c){log('error','確認預約時'+(!ok?'沒勾同意':'')+(c?'聯絡資料空白':''),(!ok?'G':'')+(c?'N':''));if(!ok){const l=$('#agreeL');l.classList.remove('bad');void l.offsetWidth;l.classList.add('bad');}const e=$('#err-contact .err')||$('#err-agree .err');if(e)e.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'});return;}
      S.booking={code:'TS-'+(10000+Math.floor(Math.random()*89999)),itemId:S.itemId,start:S.start,end:S.end,loc:S.loc};
      if(T.active)endTask(true);go('done');break;}
    case 'p-start':T.mode='peer';T.pid=newPid();T.device=phone()?'手機':'電腦';startTask();break;
    case 't-ready':T.pid=$('#tpid').value;T.device=$('#tdev').value;T.version=$('#tver').value||PROTO_VERSION;go('task');break;
    case 't-start':T.mode='lab';startTask();break;
    case 't-show':{const p=$('#taskpop');p.hidden=!p.hidden;if(!p.hidden)log('task','打開任務說明');break;}
    case 't-stop':$('.tp-main').hidden=true;$('.tp-ask').hidden=false;break;
    case 't-stop-no':$('.tp-main').hidden=false;$('.tp-ask').hidden=true;break;
    case 't-stop-yes':log('giveup','受測者放棄任務');endTask(false);go('finish');break;
    case 't-note':if(T.session){T.session.note=$('#obs').value.trim();saveSession(T.session).then(()=>toast('筆記已儲存'));}break;
    case 'r-copy-csv':copyText(toCSV(resultList),'CSV ');break;
    case 'r-copy-json':copyText(JSON.stringify(resultList.map(({_src,...s})=>s),null,1),'JSON ');break;
    case 'r-dl-csv':if(DL)DL.save({filename:'tryshot-usability-results.csv',data:'﻿'+toCSV(resultList)}).then(()=>toast('已下載 CSV')).catch(e=>{if(e&&e.code!=='declined')toast('無法下載，請改用複製 CSV');});break;
    case 'r-del':{const box=document.getElementById('del-'+d.id);if(box)box.innerHTML=`確定刪除？<button class="link" type="button" data-act="r-del-yes" data-id="${esc(d.id)}">刪除</button> <button class="link" type="button" data-act="r-del-no">取消</button>`;break;}
    case 'r-del-no':renderResults();break;
    case 'r-del-yes':{const id=d.id;lsDel(id);delCloud(id).then(()=>{toast('已刪除');renderResults();});break;}
  }
}
document.addEventListener('click',e=>{
  const t=e.target;if(T.active&&!t.closest('#testpill,#taskpop'))logClick(t);
  if(t.id==='scrim'){closeSheet();return;}
  const a=t.closest('a[href^="#"]'),el=t.closest('[data-act]');
  if(a){
    const h=a.getAttribute('href'),cur=location.hash||'#home',c=a.closest('article');
    if(h.startsWith('#item-')&&c)S.tap=c.querySelector('img.p');
    if(el&&a.contains(el))act(el);
    if(h===cur){e.preventDefault();render();}else navFlag=true;return;
  }
  if(el)act(el);
});
document.addEventListener('keydown',e=>{
  if($('#sheet').hidden)return;if(e.key==='Escape'){e.preventDefault();closeSheet();return;}
  if(e.key==='Tab'){const b=[...$('#sheet').querySelectorAll('button:not(:disabled)')];if(!b.length)return;const f=b[0],l=b[b.length-1];if(e.shiftKey&&document.activeElement===f){e.preventDefault();l.focus();}else if(!e.shiftKey&&document.activeElement===l){e.preventDefault();f.focus();}}
});
/* 選歸還日時，滑過就預覽天數 */
document.addEventListener('pointerover',e=>{const b=e.target.closest&&e.target.closest('.day');if(!b||!SH.s0||b.disabled)return;const d=+b.dataset.d;if(d===SH.hover)return;SH.hover=d>SH.s0?d:0;const bx=b.closest('#sheet,#pstage');bx.querySelectorAll('.day').forEach(x=>{const n=+x.dataset.d;x.classList.toggle('pre',SH.hover>0&&n>SH.s0&&n<=SH.hover);});if(bx.id==='sheet')bx.querySelector('.calf').textContent=calFoot();else bx.querySelector('.dsum').innerHTML=dsumHTML();});
document.addEventListener('change',e=>{if(e.target.id==='fit'){S.f.fit=e.target.checked;log('click','只看裝得上的：'+(S.f.fit?'開':'關'));refreshCatalog();}if(e.target.id==='agree'){setErr('err-agree','');$('#agreeL').classList.remove('bad');}});
let qTimer=0;
document.addEventListener('input',e=>{if(e.target.id!=='q')return;S.f.q=e.target.value;refreshCatalog();clearTimeout(qTimer);qTimer=setTimeout(()=>log('search','搜尋：'+S.f.q),900);});

if(!location.hash&&VIEWS[CFG.START_PAGE])history.replaceState(null,'','#'+CFG.START_PAGE);
render();
}
