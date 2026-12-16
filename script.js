/* Tryshot：攝影器材「先試再買」共享服務 V1 原型
   所有器材、價格、取件點都是假資料。測試模式會記錄任務時間、操作與問卷。 */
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
 {id:'zhongshan',name:'Tryshot 中山門市',where:'台北市中山區，可現場試機',hours:'11:00–21:00'},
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
 ['怎麼知道鏡頭裝不裝得上我的相機？','在器材頁選你的相機品牌，系統會直接告訴你裝不裝得上；也可以用器材顧問，只看裝得上的鏡頭。'],
 ['不小心摔壞怎麼辦？','每筆預約都含基本保障。非人為的故障免費處理；人為損壞依維修費的 20% 計算，最多不超過押金。']
];
const PROTO_VERSION='V1';
/* 連線設定放在 config.js：Supabase 的網址與 Publishable Key，以及問卷的「預先填入連結」。
   問卷連結裡的 TESTCODE 會自動換成受測者的測試碼；留空時改用網站內建的問卷。 */
const CFG=window.TRYSHOT_CONFIG||{};
const FORM_PREFILL=String(CFG.FORM_PREFILL_URL||'').trim();
const TASK_TEXT='你有一台 Sony α7 IV（E 卡口）相機。12/26（六）晚上想去拍城市夜景，打算借一顆適合拍夜景的鏡頭。請用這個網站完成預約：12/25（五）取件、12/27（日）歸還，在捷運忠孝新生站取件，最後拿到取件碼。';
const SUS=['當我想先試用相機或鏡頭時，我會願意使用 Tryshot 平台。','我覺得這個網站有不必要的複雜性。','我覺得這個網站容易使用。','我認為需要他人協助才能使用這個網站。','我覺得這個網站的各項功能整合良好。','我覺得這個網站有太多不一致的地方。','我認為大多數人都能很快學會使用這個網站。','我覺得這個網站使用起來很麻煩。','我對使用這個網站很有信心。','在開始使用這個網站前，我需要學習很多東西。'];
/* UEQ-S 官方中文版詞對（ueq-online.org），由簡體轉成繁體 */
const UEQ=[['礙手礙腳的','能提供輔助的'],['複雜的','簡單的'],['低效的','高效的'],['令人眼花繚亂的','一目了然的'],['乏味的','帶勁的'],['無趣的','有趣的'],['常規的','獨創的'],['傳統的','新穎的']];
const VNAME={home:'首頁',how:'首頁',faq:'首頁',catalog:'器材列表',search:'器材列表',advisor:'器材顧問',item:'器材頁',checkout:'確認預約',done:'預約完成',bookings:'我的預約',saved:'收藏'};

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

/* ---------- 器材示意圖（SVG） ---------- */
let artSeq=0;
function art(it,crop){const k=++artSeq;return it.kind==='lens'?lensArt(it,k,crop):camArt(it,k,crop);}
function mountRing(cx,cy,k){
  return `<circle cx="${cx}" cy="${cy}" r="58" fill="url(#cr${k})"/><circle cx="${cx}" cy="${cy}" r="46" fill="#090909"/><rect x="${cx-23}" y="${cy-16}" width="46" height="32" rx="1" fill="url(#cs${k})"/><circle cx="${cx}" cy="${cy}" r="46" fill="none" stroke="#2c2c2c" stroke-width="2"/>`;
}
function lensFront(cx,cy,r,k){
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#111"/><circle cx="${cx}" cy="${cy}" r="${r-6}" fill="none" stroke="#2b2b2b" stroke-width="8" stroke-dasharray="1.6 2.4"/><circle cx="${cx}" cy="${cy}" r="${r-13}" fill="none" stroke="#b5b5b5" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="${r-18}" fill="url(#cg${k})"/><circle cx="${cx}" cy="${cy}" r="${r*.45}" fill="none" stroke="#3b4a66" stroke-opacity=".5"/><ellipse cx="${cx-r*.22}" cy="${cy-r*.24}" rx="${r*.18}" ry="${r*.1}" fill="#fff" opacity=".28" transform="rotate(-30 ${cx-r*.22} ${cy-r*.24})"/>`;
}
function camArt(it,k,crop){
  const silver=it.tone==='silver';
  const g1=silver?'#F2F2F2':'#454545',g2=silver?'#AFAFAF':'#191919',skin=silver?'#262626':'#202020';
  const vb=crop==='a'?'104 116 160 120':crop==='b'?'200 74 160 120':'0 0 400 300';
  const defs=`<defs><linearGradient id="cb${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g1}"/><stop offset="1" stop-color="${g2}"/></linearGradient><radialGradient id="cr${k}" cx=".5" cy=".5" r=".5"><stop offset=".78" stop-color="#4b4b4b"/><stop offset=".86" stop-color="#d9d9d9"/><stop offset=".93" stop-color="#8d8d8d"/><stop offset="1" stop-color="#e6e6e6"/></radialGradient><linearGradient id="cs${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5d6f8c"/><stop offset=".5" stop-color="#26303f"/><stop offset="1" stop-color="#4a3c5c"/></linearGradient><radialGradient id="cg${k}" cx=".38" cy=".34" r=".8"><stop offset="0" stop-color="#7d8fb5"/><stop offset=".28" stop-color="#28314a"/><stop offset=".66" stop-color="#07080c"/><stop offset="1" stop-color="#000"/></radialGradient><filter id="cf${k}" x="-30%" y="-300%" width="160%" height="700%"><feGaussianBlur stdDeviation="8"/></filter></defs>`;
  let body;
  if(it.kind==='cine'){
    body=`<ellipse cx="204" cy="258" rx="128" ry="8" fill="#000" opacity=".28" filter="url(#cf${k})"/><rect x="96" y="100" width="216" height="148" rx="10" fill="url(#cb${k})"/><rect x="118" y="80" width="172" height="14" rx="3" fill="#2b2b2b"/><rect x="134" y="92" width="10" height="10" fill="#2b2b2b"/><rect x="264" y="92" width="10" height="10" fill="#2b2b2b"/><g fill="#0f0f0f">${[0,1,2,3,4].map(i=>`<rect x="262" y="${126+i*10}" width="38" height="4" rx="2"/>`).join('')}</g><rect x="98" y="101" width="212" height="1.5" fill="#fff" opacity=".25"/>${mountRing(178,176,k)}`;
  }else{
    body=`<ellipse cx="200" cy="258" rx="150" ry="8" fill="#000" opacity=".28" filter="url(#cf${k})"/><path d="M64 118H160L172 86H228L240 118H336A14 14 0 0 1 350 132V232A14 14 0 0 1 336 246H64A14 14 0 0 1 50 232V132A14 14 0 0 1 64 118Z" fill="url(#cb${k})"/><path d="M50 152H350V232A14 14 0 0 1 336 246H64A14 14 0 0 1 50 232Z" fill="${skin}"/><path d="M288 112H338A16 16 0 0 1 354 128V236A14 14 0 0 1 340 250H288Z" fill="#141414"/><rect x="290" y="114" width="1.5" height="134" fill="#fff" opacity=".08"/><rect x="184" y="80" width="32" height="6" rx="1" fill="${silver?'#8f8f8f':'#5c5c5c'}"/><rect x="72" y="106" width="42" height="12" rx="2" fill="${silver?'#9a9a9a':'#5a5a5a'}"/><ellipse cx="320" cy="110" rx="13" ry="4.5" fill="${silver?'#c9c9c9':'#7d7d7d'}"/><circle cx="262" cy="138" r="4.5" fill="#0e0e0e" stroke="#4d4d4d"/><rect x="52" y="119" width="234" height="1.5" fill="#fff" opacity="${silver?.7:.22}"/>${it.kind==='fixed'?lensFront(184,182,64,k):mountRing(184,182,k)}`;
  }
  return `<svg viewBox="${vb}" role="img" aria-label="${esc(it.name)} 示意圖">${defs}${body}</svg>`;
}
function lensArt(it,k,crop){
  const L=Math.round(118+it.len*62),D=Math.round(116*it.dia),cx=200,cy=158;
  const x0=cx-L/2,x1=cx+L/2,top=cy-D/2,bot=cy+D/2,mw=12,B=L-mw,bx=x0+mw,rx=Math.max(9,D*.15);
  const fr=it.zoom?[.74,.9]:[.48,.78],zr=[.38,.66];
  const ring=(a,b,p)=>`<rect x="${bx+B*a}" y="${top-1}" width="${B*(b-a)}" height="${D+2}" rx="2" fill="url(#${p}${k})"/><rect x="${bx+B*a}" y="${top-1}" width="${B*(b-a)}" height="${D+2}" rx="2" fill="url(#lsh${k})"/>`;
  const vb=crop==='a'?`${x1-112} ${top-22} 150 112.5`:crop==='b'?`${x0-14} ${top-22} 150 112.5`:'0 0 400 300';
  return `<svg viewBox="${vb}" role="img" aria-label="${esc(it.name)} 示意圖"><defs><linearGradient id="lb${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4c4c4c"/><stop offset=".2" stop-color="#2b2b2b"/><stop offset=".55" stop-color="#121212"/><stop offset=".85" stop-color="#232323"/><stop offset="1" stop-color="#0c0c0c"/></linearGradient><linearGradient id="lm${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f4f4"/><stop offset=".35" stop-color="#9c9c9c"/><stop offset=".6" stop-color="#dedede"/><stop offset="1" stop-color="#6c6c6c"/></linearGradient><linearGradient id="lsh${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient><pattern id="lf${k}" width="3.2" height="8" patternUnits="userSpaceOnUse"><rect width="3.2" height="8" fill="#232323"/><rect width="1.3" height="8" fill="#060606"/></pattern><pattern id="lz${k}" width="7" height="8" patternUnits="userSpaceOnUse"><rect width="7" height="8" fill="#262626"/><rect width="3" height="8" fill="#0a0a0a"/></pattern><radialGradient id="lg${k}" cx=".36" cy=".36" r=".8"><stop offset="0" stop-color="#8092bb"/><stop offset=".3" stop-color="#2a3350"/><stop offset=".7" stop-color="#07080c"/><stop offset="1" stop-color="#000"/></radialGradient><filter id="lsf${k}" x="-30%" y="-300%" width="160%" height="700%"><feGaussianBlur stdDeviation="7"/></filter></defs><ellipse cx="${cx}" cy="${bot+24}" rx="${L*.56}" ry="7" fill="#000" opacity=".26" filter="url(#lsf${k})"/><rect x="${x0}" y="${top+10}" width="${mw+3}" height="${D-20}" rx="2" fill="url(#lm${k})"/><rect x="${bx}" y="${top}" width="${B}" height="${D}" rx="4" fill="url(#lb${k})"/>${it.zoom?ring(zr[0],zr[1],'lz'):''}${ring(fr[0],fr[1],'lf')}<rect x="${bx+B*.04}" y="${top+D*.13}" width="${B*.92}" height="1.4" fill="#fff" opacity=".14"/><text x="${bx+B*(it.zoom?.19:.22)}" y="${cy+4}" text-anchor="middle" font-family="Inter Tight, Arial, sans-serif" font-size="${D>100?11:10}" letter-spacing=".4" fill="#d6d6d6">${esc(it.mark)}</text><ellipse cx="${x1}" cy="${cy}" rx="${rx}" ry="${D/2}" fill="#0b0b0b" stroke="#5a5a5a" stroke-width="1.4"/><ellipse cx="${x1+1}" cy="${cy}" rx="${rx*.8}" ry="${D/2*.8}" fill="url(#lg${k})"/><ellipse cx="${x1-rx*.12}" cy="${cy-D*.17}" rx="${rx*.26}" ry="${D*.1}" fill="#c8d3ff" opacity=".22"/></svg>`;
}
function heroArt(){
  const lx=760,ly=460,cx=780;
  return `<svg id="heroSvg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" role="img" aria-label="聚光燈下的相機與大光圈鏡頭"><defs><radialGradient id="hs" cx=".66" cy=".16" r=".64"><stop offset="0" stop-color="#4d4d4d"/><stop offset=".45" stop-color="#262626"/><stop offset="1" stop-color="#1A1A1A"/></radialGradient><radialGradient id="hfl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3b3b3b"/><stop offset="1" stop-color="#1A1A1A" stop-opacity="0"/></radialGradient><linearGradient id="hb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f3f3f"/><stop offset=".35" stop-color="#1f1f1f"/><stop offset="1" stop-color="#0e0e0e"/></linearGradient><radialGradient id="hg" cx=".38" cy=".33" r=".85"><stop offset="0" stop-color="#93a6d6"/><stop offset=".18" stop-color="#3a4670"/><stop offset=".45" stop-color="#0d1020"/><stop offset=".8" stop-color="#030306"/><stop offset="1" stop-color="#000"/></radialGradient><radialGradient id="hc" cx=".72" cy=".74" r=".5"><stop offset="0" stop-color="#6bd3a0" stop-opacity=".32"/><stop offset="1" stop-color="#6bd3a0" stop-opacity="0"/></radialGradient><radialGradient id="hm" cx=".3" cy=".26" r=".5"><stop offset="0" stop-color="#c58cff" stop-opacity=".34"/><stop offset="1" stop-color="#c58cff" stop-opacity="0"/></radialGradient><filter id="hblur" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="14"/></filter><path id="hring" d="M ${lx-155} ${ly} a155 155 0 1 1 310 0 a155 155 0 1 1 -310 0"/></defs><rect width="1200" height="800" fill="#1A1A1A"/><rect class="spot" width="1200" height="800" fill="url(#hs)"/><ellipse cx="${cx}" cy="684" rx="440" ry="58" fill="url(#hfl)"/><ellipse cx="${cx-10}" cy="664" rx="300" ry="16" fill="#000" opacity=".6" filter="url(#hblur)"/><path d="M${cx-270} 300H${cx-80}L${cx-58} 236H${cx+58}L${cx+80} 300H${cx+250}A28 28 0 0 1 ${cx+278} 328V612A28 28 0 0 1 ${cx+250} 640H${cx-270}A28 28 0 0 1 ${cx-298} 612V328A28 28 0 0 1 ${cx-270} 300Z" fill="url(#hb)"/><path d="M${cx+150} 292H${cx+256}A30 30 0 0 1 ${cx+286} 322V620A28 28 0 0 1 ${cx+258} 648H${cx+150}Z" fill="#101010"/><rect x="${cx-292}" y="302" width="440" height="2" fill="#fff" opacity=".18"/><rect x="${cx-34}" y="226" width="68" height="10" rx="2" fill="#4a4a4a"/><ellipse cx="${cx+212}" cy="290" rx="26" ry="8" fill="#6a6a6a"/><rect x="${cx-262}" y="282" width="80" height="18" rx="3" fill="#3a3a3a"/><circle cx="${cx+118}" cy="336" r="8" fill="#0a0a0a" stroke="#3c3c3c" stroke-width="2"/><circle cx="${lx}" cy="${ly}" r="206" fill="#0d0d0d"/><circle cx="${lx}" cy="${ly}" r="194" fill="none" stroke="#252525" stroke-width="26" stroke-dasharray="2.2 3.6"/><circle cx="${lx}" cy="${ly}" r="176" fill="#101010"/><circle cx="${lx}" cy="${ly}" r="170" fill="none" stroke="#a8a8a8" stroke-width="2"/><text font-family="Inter Tight, Arial, sans-serif" font-size="15" letter-spacing="3" fill="#8f8f8f"><textPath href="#hring" startOffset="3%">Tryshot 24mm 1:1.4 · Ø72 · 先拍再決定</textPath></text><circle cx="${lx}" cy="${ly}" r="140" fill="url(#hg)"/><circle cx="${lx}" cy="${ly}" r="140" fill="url(#hc)"/><circle cx="${lx}" cy="${ly}" r="140" fill="url(#hm)"/><circle cx="${lx}" cy="${ly}" r="96" fill="none" stroke="#5065a0" stroke-opacity=".35" stroke-width="1.5"/><circle cx="${lx}" cy="${ly}" r="52" fill="none" stroke="#7c8fd0" stroke-opacity=".25"/><ellipse cx="${lx-58}" cy="${ly-62}" rx="44" ry="20" fill="#fff" opacity=".22" transform="rotate(-32 ${lx-58} ${ly-62})"/><ellipse cx="${lx+60}" cy="${ly+72}" rx="16" ry="7" fill="#fff" opacity=".12" transform="rotate(-32 ${lx+60} ${ly+72})"/></svg>`;
}
function fitHero(){const s=$('#heroSvg');if(s)s.setAttribute('viewBox',innerWidth<=900?'430 170 700 600':'0 0 1200 800');}
function qr(code){
  let h=2166136261;for(const c of code){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0;}h=h||1;
  const rnd=()=>{h^=h<<13;h>>>=0;h^=h>>>17;h^=h<<5;h>>>=0;return h/4294967296;};
  const N=25,inF=(x,y)=>(x<8&&y<8)||(x>N-9&&y<8)||(x<8&&y>N-9);let d='';
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(inF(x,y))continue;if(rnd()<.47)d+=`M${x} ${y}h1v1h-1z`;}
  const f=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7" fill="#1A1A1A"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3" fill="#1A1A1A"/>`;
  return `<svg class="qr" viewBox="-2 -2 29 29" role="img" aria-label="取件 QR code"><rect x="-2" y="-2" width="29" height="29" fill="#fff"/><path d="${d}" fill="#1A1A1A"/>${f(0,0)}${f(N-7,0)}${f(0,N-7)}</svg>`;
}

/* ---------- 狀態 ---------- */
const S={intro:true,f:{type:'all',mount:'all',tag:'all',q:''},saved:new Set(),draft:{start:null,end:null,loc:null,itemId:null},booking:null,myMount:'',adv:{subj:null,mount:null,budget:'any'},cur:null};
function resetSite(){Object.assign(S,{f:{type:'all',mount:'all',tag:'all',q:''},saved:new Set(),draft:{start:null,end:null,loc:null,itemId:null},booking:null,myMount:'',adv:{subj:null,mount:null,budget:'any'},cur:null});updateCounts();}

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

/* 測試碼：把操作紀錄壓成一行，貼進問卷後就能還原。
   TS1|版本|編號|裝置 m 手機 d 電腦|完成|正確|五項條件（卡口 夜景 取件 歸還 地點）|秒數|錯誤代碼|不相容提示|返回|點擊|各畫面秒數|器材|日期|取件點
   錯誤代碼：D 沒選日期 L 沒選取件點 G 沒勾同意 N 聯絡資料空白；畫面代碼：H 首頁 C 列表 A 顧問 I 器材頁 K 確認預約 */
const VCODE={'首頁':'H','器材列表':'C','器材顧問':'A','器材頁':'I','確認預約':'K'};
function testCode(s){
  const b=v=>v?1:0,c=s.checks,f=s.final;
  const dw=s.dwell.filter(x=>VCODE[x.view]).map(x=>VCODE[x.view]+Math.round(x.sec)).join(' ');
  return ['TS1',s.version,s.pid,s.device==='手機'?'m':'d',b(s.completed),b(s.success),[c.mount,c.night,c.start,c.end,c.loc].map(b).join(''),s.durationSec,s.errCodes.join(' ')||'0',s.warnings,s.backs,s.clicks,dw||'0',f?f.itemId:'none',f?f.start.slice(3)+'-'+f.end.slice(3):'none',f?f.locId:'none',...(s.sus?['Q'+s.sus.join('')+'-'+s.ueq.join(''),s.hardest.replace(/[|\s]+/g,' ')]:[])].join('|');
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

/* ---------- 共用片段 ---------- */
function cell(it){
  return `<article class="cell"><div class="badges">${it.award?`<span class="badge">${esc(it.award)}</span>`:''}</div><button class="heart" type="button" data-act="save" data-id="${it.id}" aria-pressed="${S.saved.has(it.id)}" aria-label="收藏 ${esc(it.name)}">${HEART}</button><a class="pic" href="#item-${it.id}" tabindex="-1" aria-hidden="true">${art(it)}</a><a class="name" href="#item-${it.id}">${esc(it.name)}</a><p class="sub">${esc(subOf(it))}</p><p class="price"><b>${nt(it.price)}</b> / 日</p></article>`;
}
function ticket(b){
  const it=byId(b.itemId),loc=locById(b.loc);
  return `<div class="ticket">${qr(b.code)}<div><p class="note">取件碼</p><p class="code">${esc(b.code)}</p><dl class="kv"><dt>器材</dt><dd>${esc(it.name)}</dd><dt>取件</dt><dd>${dlabel(b.start)}，${esc(loc.name)}</dd><dt>歸還</dt><dd>${dlabel(b.end)}，四個取件點都能還</dd></dl></div></div>`;
}
function emptyView(title,head,text,cta,href){
  return `<section class="band tight"><h1 class="h2">${title}</h1><div class="empty" style="border:1px solid var(--line);margin-top:24px"><h3>${head}</h3><p>${text}</p><a class="btn" href="${href}">${cta}</a></div></section>`;
}

/* ---------- 首頁 ---------- */
function vHome(){
  const award=ITEMS.filter(i=>i.award);
  const cnt=t=>ITEMS.filter(i=>t==='all'||(t==='award'?!!i.award:i.cat===t)).length;
  const cats=[['all','全部器材'],['camera','相機'],['prime','定焦鏡'],['zoom','變焦鏡'],['cine','電影攝影機'],['award','得獎機種']];
  const sb=byId('sigma-bf');
  return `<section class="hero on-dark${S.intro?' intro':''}">
<div class="hero-art">${heroArt()}</div>
<div class="hero-in"><h1><span>先拍，</span><span>再決定。</span></h1><p>得獎相機與鏡頭按日租借，在捷運站就能取件。拍過再決定要不要買，14 天內買下，租金全額折抵。</p><div class="ctas"><a class="btn" href="#catalog" data-log="首頁：找器材">找器材</a><a class="btn ghost" href="#advisor" data-log="首頁：問器材顧問">問器材顧問</a></div></div>
<a class="feat" href="#item-sigma-bf"><span class="fp">${art(sb)}</span><small>本週最多人預約</small><b>${sb.name}</b><span>${nt(sb.price)} / 日</span><small>${sb.award}</small></a>
</section>
<section class="band"><div class="sechead"><div><h2 class="h2">得獎機種，<br>開放租借</h2><p class="lede">這些相機和鏡頭都拿過國際設計獎，價格不低。先借一天，拍過再說。</p></div><a class="btn ghost sm" href="#catalog" data-act="cat" data-type="award">看全部得獎機種</a></div><div class="grid">${award.map(cell).join('')}</div></section>
<section class="band tight" aria-label="器材分類"><ul class="cats">${cats.map(([t,n])=>`<li><a href="#catalog" data-act="cat" data-type="${t}">${n}<sup>${cnt(t)}</sup></a></li>`).join('')}</ul></section>
<section class="band" id="how"><div class="sechead"><h2 class="h2">怎麼租</h2></div><ol class="steps">
<li><span class="n">1</span><h3>選器材</h3><p>依題材或相機卡口挑選，不確定的話問器材顧問。</p></li>
<li><span class="n">2</span><h3>選日期與取件點</h3><p>門市或捷運站智慧櫃，智慧櫃 24 小時都能取。</p></li>
<li><span class="n">3</span><h3>取件拍攝</h3><p>出示取件碼開櫃。押金用信用卡預授權，不會扣款。</p></li>
<li><span class="n">4</span><h3>歸還，或直接買下</h3><p>四個取件點都能還。14 天內買下，租金全額折抵。</p></li>
</ol></section>
<section class="tease"><div class="band tease-in"><div><h2 class="h2">不知道該借哪顆鏡頭？</h2><p class="lede">告訴器材顧問你想拍什麼、用哪台相機，它會挑出裝得上、也適合的器材。</p></div><div><div class="chips" role="group" aria-label="想拍的題材">${['夜景','演唱會','人像','旅行'].map(t=>`<button class="chip" type="button" data-act="adv-quick" data-v="${t}" data-log="首頁顧問捷徑：${t}">${t}</button>`).join('')}</div><p style="margin:16px 0 0"><a class="btn" href="#advisor">問器材顧問</a></p></div></div></section>
<section class="band" id="faq"><div class="faq"><h2 class="h2">常見問題</h2><div>${FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
}

/* ---------- 器材列表 ---------- */
function filtered(){
  const f=S.f,q=f.q.trim().toLowerCase();
  return ITEMS.filter(it=>(f.type==='all'||(f.type==='award'?!!it.award:it.cat===f.type))&&(f.mount==='all'||it.mount===f.mount)&&(f.tag==='all'||it.tags.includes(f.tag))&&(!q||(it.name+' '+subOf(it)+' '+it.tags.join(' ')).toLowerCase().includes(q)));
}
function gridHTML(){
  const list=filtered();
  if(!list.length){log('empty','篩選後沒有器材');return `<div class="empty"><h3>沒有符合的器材</h3><p>試試移除一個篩選條件，或換個關鍵字。</p><button class="btn ghost sm" type="button" data-act="f-clear">清除篩選</button></div>`;}
  return list.map(cell).join('');
}
function vCatalog(){
  const f=S.f;
  const row=(label,key,opts)=>`<div class="frow" role="group" aria-label="${label}"><span class="fl">${label}</span>${opts.map(([v,t])=>`<button class="chip" type="button" data-act="f" data-k="${key}" data-v="${esc(v)}" aria-pressed="${f[key]===v}" data-log="篩選${label}：${t}">${t}</button>`).join('')}</div>`;
  return `<section class="band tight"><p class="crumbs"><a href="#home">首頁</a> / 器材</p><h1 class="ptitle">器材<sup id="ccount">${filtered().length}</sup></h1>
<div class="filters" id="filters"><label class="search"><span class="sr">搜尋器材</span><input id="q" type="search" placeholder="搜尋型號，例如 24mm、Sony" value="${esc(f.q)}" autocomplete="off"></label>
${row('類別','type',[['all','全部'],['camera','相機'],['prime','定焦鏡'],['zoom','變焦鏡'],['cine','電影攝影機'],['award','得獎機種']])}
${row('卡口','mount',[['all','全部'],['E','Sony E'],['RF','Canon RF'],['Z','Nikon Z'],['X','Fujifilm X'],['L','L 卡口'],['fixed','鏡頭固定']])}
${row('題材','tag',[['all','全部'],...TAGS.map(t=>[t,t])])}</div>
<div class="grid" id="cgrid">${gridHTML()}</div></section>`;
}
function refreshCatalog(){
  const g=$('#cgrid');if(!g)return;g.innerHTML=gridHTML();$('#ccount').textContent=filtered().length;
  $$('#filters .chip').forEach(b=>b.setAttribute('aria-pressed',String(S.f[b.dataset.k]===b.dataset.v)));
}

/* ---------- 器材頁 ---------- */
function compatHTML(it){
  if(!S.myMount)return `<p class="note" style="margin:8px 0 0">選你的相機，馬上知道這顆鏡頭裝不裝得上。</p>`;
  if(S.myMount===it.mount)return `<div class="compat">可以直接裝在你的 ${MOUNT_SHORT[S.myMount]} 相機上。</div>`;
  log('warn',`不相容：${it.name} 對 ${MOUNT_SHORT[S.myMount]}`);
  const alt=ITEMS.filter(x=>x.kind==='lens'&&x.mount===S.myMount&&x.tags.some(t=>it.tags.includes(t))).slice(0,2);
  return `<div class="compat no">這顆是 ${MOUNT_NAME[it.mount]}鏡頭，裝不上你的 ${MOUNT_SHORT[S.myMount]} 相機。${alt.length?`<br>裝得上的同類鏡頭：${alt.map(a=>`<a href="#item-${a.id}">${esc(a.name)}</a>`).join('、')}`:''}</div>`;
}
function compatBlock(it){
  if(it.kind==='lens')return `<h2>這顆裝得上你的相機嗎？</h2><label class="sr" for="myMount">你的相機</label><select class="sel" id="myMount">${MY_MOUNTS.map(([v,t])=>`<option value="${v}"${S.myMount===v?' selected':''}>${t}</option>`).join('')}</select><div id="compat">${compatHTML(it)}</div>`;
  if(it.kind==='fixed')return `<h2>鏡頭</h2><p class="pdesc" style="margin:0">這台相機的鏡頭是固定的，不用另外借鏡頭，借這一台就能直接拍。</p>`;
  return `<h2>搭配的鏡頭</h2><p class="pdesc" style="margin:0 0 4px">這台相機使用 ${MOUNT_NAME[it.mount]}鏡頭。</p><a class="link" href="#catalog" data-act="cat-mount" data-m="${it.mount}">看 ${MOUNT_NAME[it.mount]}的鏡頭</a>`;
}
function calHTML(){
  const d=S.draft;let cells=WD.split('').map(w=>`<span class="wd">${w}</span>`).join('')+'<span></span><span></span>';
  for(let day=1;day<=31;day++){
    const dis=day<OPEN_FROM,edge=day===d.start||day===d.end,inr=d.start&&d.end&&day>d.start&&day<d.end;
    cells+=`<button type="button" class="day${edge?' edge':''}${inr?' in':''}" data-act="day" data-d="${day}"${dis?' disabled':''} aria-pressed="${edge}" aria-label="12 月 ${day} 日${dis?'，不可預約':''}">${day}</button>`;
  }
  const s=d.start?`取件 ${dlabel(d.start)}`:'先點取件日',e=d.end?`，歸還 ${dlabel(d.end)}，共 ${d.end-d.start} 天`:(d.start?'，再點歸還日':'');
  return `<div class="cal"><div class="cal-h"><b>2026 年 12 月</b><span>12/${OPEN_FROM} 起可預約</span></div><div class="cal-g">${cells}</div></div><p class="calsum">${s}${e}</p>`;
}
function locsHTML(){return LOCS.map(l=>`<button type="button" class="loc" data-act="loc" data-id="${l.id}" aria-pressed="${S.draft.loc===l.id}" data-log="取件點：${l.name}"><b>${l.name}</b><small>${l.where}</small><span class="hrs">${l.hours}</span></button>`).join('');}
function sumHTML(it){
  const d=S.draft,days=d.start&&d.end?d.end-d.start:0;
  return `<h2>費用</h2><div class="sumrow"><span>租金 ${nt(it.price)} × ${days||'–'} 天</span><span>${days?nt(it.price*days):'–'}</span></div><div class="sumrow"><span>押金（信用卡預授權，不會扣款）</span><span>${nt(deposit(it))}</span></div><div class="sumrow total"><span>應付租金</span><span>${days?nt(it.price*days):'–'}</span></div>`;
}
function specRows(it){
  const r=[['類型',CAT_NAME[it.cat]],['卡口',MOUNT_NAME[it.mount]]];
  if(it.sensor)r.push(['感光元件',it.sensor]);
  if(it.kind==='lens'){r.push(['焦距',it.fmin===it.fmax?`${it.fmin}mm`:`${it.fmin}–${it.fmax}mm`]);r.push(['最大光圈','F'+it.ap]);}
  r.push(['適合題材',it.tags.join('、')],['押金',nt(deposit(it))],['器材參考價',nt(it.value)]);
  if(it.award)r.push(['得獎',it.award]);
  return r.map(([k,v])=>`<tr><th scope="row">${k}</th><td>${esc(v)}</td></tr>`).join('');
}
function vItem(id){
  const it=byId(id);if(!it)return vHome();
  S.cur=it.id;
  return `<section class="band tight"><p class="crumbs"><a href="#home">首頁</a> / <a href="#catalog">器材</a> / ${esc(it.name)}</p>
<div class="pdp"><div class="gal"><figure class="main">${art(it)}</figure><figure>${art(it,'a')}</figure><figure>${art(it,'b')}</figure></div>
<div class="panel"><div class="pbadges">${it.award?`<span class="badge solid">${esc(it.award)}</span>`:''}<span class="badge">${CAT_NAME[it.cat]}</span></div>
<h1 class="pname">${esc(it.name)}</h1><p class="psub">${esc(subOf(it))}</p><p class="pprice"><b>${nt(it.price)}</b> / 日</p><p class="pdesc">${esc(it.desc)}</p>
<ul class="tags" aria-label="適合題材">${it.tags.map(t=>`<li>${t}</li>`).join('')}</ul>
<div class="blk">${compatBlock(it)}</div>
<div class="blk"><h2>租借日期</h2><div id="cal">${calHTML()}</div><div id="err-dates"></div></div>
<div class="blk"><h2>取件點</h2><div class="locs" id="locs">${locsHTML()}</div><div id="err-loc"></div></div>
<div class="blk" id="sum">${sumHTML(it)}</div>
<div class="ctarow"><button class="btn block" type="button" data-act="book">預約租借</button><button class="sqheart" type="button" data-act="save" data-id="${it.id}" aria-pressed="${S.saved.has(it.id)}" aria-label="收藏 ${esc(it.name)}">${HEART}</button></div>
<p class="fine">歸還後 14 天內買下同型號新品，已付租金全額折抵。</p>
</div>
<div class="pspec"><h2>規格</h2><table class="spec"><tbody>${specRows(it)}</tbody></table></div>
</div></section>`;
}

/* ---------- 器材顧問 ---------- */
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
function advResults(){
  const a=S.adv;
  if(!a.subj||!a.mount)return `<h2>推薦結果</h2><p class="waiting">先選想拍的題材和你的相機，推薦會出現在這裡。</p>`;
  const cap=a.budget==='any'?Infinity:+a.budget;let recs;
  if(a.mount==='none'){
    recs=ITEMS.filter(i=>i.kind!=='lens').map(c=>{
      const lens=c.kind!=='fixed'?ITEMS.filter(l=>l.kind==='lens'&&l.mount===c.mount&&l.tags.includes(a.subj)).sort((x,y)=>x.price-y.price)[0]:null;
      const fit=c.tags.includes(a.subj)||!!lens;
      return {it:c,lens,total:c.price+(lens?lens.price:0),s:(c.tags.includes(a.subj)?2:0)+(lens?2:0),fit};
    }).filter(r=>r.fit&&r.total<=cap).sort((x,y)=>y.s-x.s||x.total-y.total).slice(0,3);
  }else{
    recs=ITEMS.filter(i=>i.kind==='lens'&&i.mount===a.mount&&i.tags.includes(a.subj)&&i.price<=cap).map(i=>({it:i,total:i.price,s:score(i,a.subj)})).sort((x,y)=>y.s-x.s||x.total-y.total).slice(0,3);
  }
  if(!recs.length){log('empty','顧問沒有推薦結果');return `<h2>推薦結果</h2><p class="waiting">在這個預算內，${a.mount==='none'?'':'裝得上你相機的器材裡，'}沒有適合「${a.subj}」的。試試把預算調高，或換一個題材。</p>`;}
  const rows=recs.map(r=>{
    const it=r.it,why=reasons(it,a.subj).concat(r.lens?[`搭配 ${r.lens.name}，一天合計 ${nt(r.total)}`]:[]);
    return `<div class="rec"><a class="pic" href="#item-${it.id}" tabindex="-1" aria-hidden="true">${art(it)}</a><div><h3>${esc(it.name)}</h3><p class="sub" style="margin:0">${esc(subOf(it))}，${nt(it.price)} / 日</p><ul>${why.map(w=>`<li>${esc(w)}</li>`).join('')}</ul>${a.mount!=='none'?`<p class="ok">✓ 裝得上你的 ${MOUNT_SHORT[a.mount]} 相機</p>`:''}<p style="margin:10px 0 0;display:flex;gap:8px;flex-wrap:wrap"><a class="btn sm" href="#item-${it.id}">看這件器材</a>${r.lens?`<a class="btn ghost sm" href="#item-${r.lens.id}">看搭配鏡頭</a>`:''}</p></div></div>`;
  }).join('');
  return `<h2>推薦給你的 ${recs.length} 件器材</h2><p class="note">${a.mount==='none'?'你還沒有相機，所以推薦相機加鏡頭的組合。':`只列出裝得上你的 ${MOUNT_SHORT[a.mount]} 相機的鏡頭。`}</p>${rows}`;
}
function vAdvisor(){
  const a=S.adv;
  const GL={subj:'顧問題材',mount:'顧問相機',budget:'顧問預算'};
  const grp=(title,key,opts)=>`<div><h2 id="h-${key}">${title}</h2><div class="chips" role="group" aria-labelledby="h-${key}">${opts.map(([v,t])=>`<button class="chip" type="button" data-act="adv" data-k="${key}" data-v="${v}" aria-pressed="${a[key]===v}" data-log="${GL[key]}：${t}">${t}</button>`).join('')}</div></div>`;
  return `<section class="band tight"><p class="crumbs"><a href="#home">首頁</a> / 器材顧問</p><h1 class="ptitle">器材顧問</h1>
<div class="adv"><div class="q"><div class="qs">
${grp('你想拍什麼？','subj',SUBJECTS.map(s=>[s,s]))}
${grp('你用哪個牌子的相機？','mount',[['E','Sony'],['RF','Canon'],['Z','Nikon'],['X','Fujifilm'],['L','Sigma、Panasonic、Leica'],['none','還沒有相機']])}
${grp('一天預算多少？','budget',[['500','NT$500 以內'],['1000','NT$1,000 以內'],['any','不限']])}
</div></div><div class="res" id="advres" aria-live="polite">${advResults()}</div></div></section>`;
}

/* ---------- 預約 ---------- */
function vCheckout(){
  const d=S.draft,it=byId(d.itemId);
  if(!it)return emptyView('確認預約','還沒有選器材','先挑一台想租的相機或鏡頭。','去看器材','#catalog');
  if(!(d.start&&d.end&&d.loc))return emptyView('確認預約','日期或取件點還沒選好','回到器材頁選好取件日、歸還日和取件點。','回到 '+esc(it.name),'#item-'+it.id);
  const days=d.end-d.start,loc=locById(d.loc);
  return `<section class="band tight"><p class="crumbs"><a href="#home">首頁</a> / <a href="#item-${it.id}">${esc(it.name)}</a> / 確認預約</p><h1 class="h2" style="margin-bottom:24px">確認預約</h1>
<div class="co"><div>
<div class="blk"><h2>器材</h2><div class="corow"><a class="pic" href="#item-${it.id}" tabindex="-1" aria-hidden="true">${art(it)}</a><div><b>${esc(it.name)}</b><small>${esc(subOf(it))}</small></div><a class="link" href="#item-${it.id}">更換</a></div></div>
<div class="blk"><h2>日期與取件點</h2><dl class="kv"><dt>取件</dt><dd>${dlabel(d.start)}</dd><dt>歸還</dt><dd>${dlabel(d.end)}，共 ${days} 天</dd><dt>取件點</dt><dd>${esc(loc.name)}（${loc.hours}）</dd></dl><a class="link" href="#item-${it.id}">修改日期或取件點</a></div>
<div class="blk"><h2>聯絡資料</h2><div class="field"><label for="cname">姓名</label><input class="inp" id="cname" value="王小明" autocomplete="off"></div><div class="field"><label for="cphone">手機</label><input class="inp" id="cphone" value="0912-345-678" inputmode="tel" autocomplete="off"></div><p class="note">帳號已完成實名驗證，取件時不用押證件。</p><div id="err-contact"></div></div>
<div class="blk"><h2>付款方式</h2><label class="radio"><input type="radio" name="pay" value="card" checked>信用卡，末四碼 4417</label><label class="radio"><input type="radio" name="pay" value="linepay">LINE Pay</label><p class="note">押金以信用卡預授權保留，不會扣款，歸還確認後 3 天內釋放。</p></div>
<label class="agree"><input type="checkbox" id="agree"><span>我已閱讀並同意租借規範與損壞處理方式</span></label><div id="err-agree"></div>
</div>
<aside class="side"><h2>費用明細</h2><div class="sumrow"><span>租金 ${nt(it.price)} × ${days} 天</span><span>${nt(it.price*days)}</span></div><div class="sumrow"><span>押金預授權</span><span>${nt(deposit(it))}</span></div><div class="sumrow total"><span>現在付款</span><span>${nt(it.price*days)}</span></div><button class="btn block" type="button" data-act="confirm" style="margin-top:16px">確認預約</button><p class="fine">14 天內買下同型號新品，這 ${nt(it.price*days)} 租金全額折抵。</p></aside>
</div></section>`;
}
function vDone(){
  const b=S.booking;if(!b)return vBookings();
  return `<section class="band tight"><h1 class="h2">預約完成</h1><p class="lede">取件前一天會傳簡訊提醒你。到取件點出示 QR code，或輸入取件碼就能開櫃。</p>${ticket(b)}
${T.pending?`<div class="surveycall"><p>任務完成，謝謝你！接下來請填一份簡短問卷。</p><a class="btn" href="#survey" style="background:#fff;color:var(--ink);border-color:#fff">填寫問卷</a></div>`:`<div class="ctas"><a class="btn" href="#home">回首頁</a><a class="btn ghost" href="#catalog">繼續看器材</a></div>`}</section>`;
}
function vBookings(){
  const b=S.booking;if(!b)return emptyView('我的預約','還沒有預約','先挑一台想租的相機或鏡頭。','去看器材','#catalog');
  return `<section class="band tight"><h1 class="h2">我的預約</h1>${ticket(b)}<div class="ctas"><a class="btn ghost" href="#catalog">繼續看器材</a></div></section>`;
}
function vSaved(){
  const list=ITEMS.filter(i=>S.saved.has(i.id));
  if(!list.length)return emptyView('收藏','還沒有收藏','看到想試的器材，按愛心就會收在這裡。','去看器材','#catalog');
  return `<section class="band tight"><h1 class="h2" style="margin-bottom:24px">收藏</h1><div class="grid">${list.map(cell).join('')}</div></section>`;
}

/* ---------- 研究者頁面 ---------- */
function vTest(){
  const mine=a=>a.filter(s=>s.version===T.version).length;
  const next=Math.min(12,Math.max(mine(lsAll()),mine(cloudCache))+1);
  return `<section class="band tight"><p class="crumbs">研究者測試模式</p><h1 class="h2">設定測試</h1><p class="lede">這頁給研究者使用。設定好受測者後，把裝置交給受測者閱讀任務說明。每開始一次任務，網站的收藏、預約和篩選都會重設。</p>
<div class="rform"><div class="field"><label for="tpid">受測者編號</label><select class="sel" id="tpid">${Array.from({length:12},(_,i)=>`<option${i+1===next?' selected':''}>P${i+1}</option>`).join('')}</select></div>
<div class="field"><label for="tver">原型版本</label><input class="inp" id="tver" value="${T.version}" readonly></div>
<div class="field"><label for="tdev">受測裝置</label><select class="sel" id="tdev"><option${innerWidth<=760?' selected':''}>手機</option><option${innerWidth>760?' selected':''}>電腦</option></select></div>
<p class="note" id="storeNote">${storeNote()}</p>
<button class="btn" type="button" data-act="t-ready">下一步：顯示任務說明</button><a class="link" href="#results">看已收集的資料</a></div></section>`;
}
function vJoin(){
  return `<section class="band tight"><p class="crumbs">Tryshot ${T.version} 使用者測試</p><h1 class="h2">幫忙測試這個網站</h1><p class="lede">先照任務操作網站，再填一份問卷，全程大約 6 分鐘。測的是網站，不是你。</p>
<div class="taskcard"><p class="note" style="margin:0 0 6px">你的任務</p><p class="big">${TASK_TEXT}</p><ol><li>按「開始任務」後開始計時，請像平常用網站一樣操作。</li><li>忘記任務時，按畫面左下角的「看任務」。</li><li>做不下去可以按「結束任務」，這也是有用的結果。</li><li>中途請不要重新整理頁面，紀錄會消失。</li></ol><button class="btn" type="button" data-act="p-start">開始任務</button></div>
<p class="note" style="max-width:760px;margin-top:14px">網站會記錄操作時間、點擊和各頁停留時間，不記錄姓名或帳號。問卷會請你填學號，只用來確認沒有重複作答。資料只用於「產品服務系統設計」課程作業。</p></section>`;
}
function vFinish(){
  const s=T.session;
  if(!s||s.mode!=='peer')return vJoin();
  const code=testCode(s),box=`<div class="codebox"><code id="tcode">${esc(code)}</code><button class="btn ghost sm" type="button" data-act="p-copy">複製測試碼</button></div><div id="copyout"></div>`;
  if(FORM_PREFILL)return `<section class="band tight"><h1 class="h2">剩最後一步：問卷</h1><p class="lede">謝謝你的操作。請依照剛剛的使用感受填寫問卷，大約 3 分鐘。</p>
<div class="taskcard"><p class="big">按下面的按鈕開啟問卷，測試碼會自動填好。</p><p style="margin:0 0 22px"><a class="btn" href="${esc(FORM_PREFILL.replace('TESTCODE',encodeURIComponent(code)))}" target="_blank" rel="noopener">開啟問卷</a></p><p class="note" style="margin:0 0 8px">如果問卷的「測試碼」是空的，請複製這段貼上：</p>${box}</div></section>`;
  if(s.status==='task')return vSurvey();
  return `<section class="band tight"><h1 class="h2">謝謝你的參與！</h1><p class="lede">最後請複製下面的測試碼，傳給邀請你測試的同學，這樣才算完成。</p><div class="taskcard">${box}</div></section>`;
}
function vTask(){
  if(!T.pid)return vTest();
  return `<section class="band tight"><h1 class="h2">你的任務</h1><div class="taskcard"><p class="big">${TASK_TEXT}</p><ol><li>請像平常用網站一樣操作，可以邊做邊說出你在想什麼。</li><li>過程中研究者不會提示你。</li><li>覺得完成了，或想放棄，都可以直接告訴研究者。</li></ol><button class="btn" type="button" data-act="t-start">開始任務</button></div></section>`;
}
function vSurvey(){
  const s=T.session;
  if(s&&s.mode==='peer'&&(FORM_PREFILL||s.status!=='task'))return vFinish();
  if(!s)return `<section class="band tight"><h1 class="h2">問卷</h1><p class="lede">目前沒有進行中的測試，請從研究者測試模式開始。</p><p><a class="btn" href="#test">研究者測試模式</a></p></section>`;
  if(s.status!=='task')return `<section class="band tight"><h1 class="h2">謝謝你的參與！</h1><p class="lede">問卷已送出，請把裝置交回研究者。</p>
<div class="taskcard"><h2 style="margin:0 0 6px;font-size:20px">研究者區</h2><p class="note" style="margin:0 0 14px">${esc(s.pid)}，${s.completed?'完成任務':'沒有完成任務'}，${s.success?'任務正確':'任務有誤'}，用時 ${s.durationSec} 秒，SUS ${s.susScore}，UEQ-S 整體 ${s.ueqAll}。</p>
<div class="field"><label for="obs">觀察筆記：卡住的地方、說過的話</label><textarea class="inp" id="obs">${esc(s.note||'')}</textarea></div>
<div class="tools"><button class="btn sm" type="button" data-act="t-note">儲存筆記</button><a class="btn ghost sm" href="#test">下一位受測者</a><a class="btn ghost sm" href="#results">看所有結果</a></div></div></section>`;
  const sus=SUS.map((q,i)=>`<fieldset id="fs-sus${i}"><legend>${i+1}. ${q}</legend><div class="likert">${[1,2,3,4,5].map(v=>`<label><input type="radio" name="sus${i}" value="${v}"><span>${v}</span></label>`).join('')}</div><div class="ends"><span>非常不同意</span><span>非常同意</span></div></fieldset>`).join('');
  const ueq=UEQ.map(([l,r],i)=>`<fieldset id="fs-ueq${i}"><legend class="sr">第 ${i+1} 組：${l}或${r}</legend><div class="ueq"><span class="l" aria-hidden="true">${l}</span><div class="likert">${[1,2,3,4,5,6,7].map(v=>`<label><input type="radio" name="ueq${i}" value="${v}" aria-label="${v<4?'偏向'+l:v>4?'偏向'+r:'中間'}（${v}）"><span aria-hidden="true"></span></label>`).join('')}</div><span class="r" aria-hidden="true">${r}</span></div></fieldset>`).join('');
  return `<section class="band tight"><h1 class="h2">使用感受問卷</h1><p class="lede">依照剛剛使用這個網站的感受作答，沒有對錯，大約需要 3 分鐘。</p>
<form id="survey" novalidate><h2 style="font-size:20px;margin:32px 0 4px">第一部分：使用經驗</h2><p class="note" style="margin:0 0 8px">1 代表非常不同意，5 代表非常同意。</p>${sus}
<h2 style="font-size:20px;margin:32px 0 4px">第二部分：整體印象</h2><p class="note" style="margin:0 0 8px">在兩個形容詞之間，選出最接近你感受的位置。</p>${ueq}
<h2 style="font-size:20px;margin:32px 0 4px">第三部分</h2><fieldset id="fs-hard"><legend id="lg-hard">操作時最困難的是什麼？</legend><textarea class="inp" id="hardest" aria-labelledby="lg-hard" placeholder="如果沒有遇到困難，也可以寫「沒有」。"></textarea></fieldset>
<div id="err-survey"></div><button class="btn" type="submit" style="margin-top:16px">送出問卷</button></form></section>`;
}
const yn=v=>v===true?'是':v===false?'否':'';
const COLS=[['受測者','pid'],['版本','version'],['裝置','device'],['開始時間','startedAt'],['完成任務',s=>s.completed?'是':'否'],['任務正確',s=>s.success?'是':'否'],['完成時間（秒）','durationSec'],['驗證錯誤數','errors'],['不相容提示數','warnings'],['返回次數','backs'],['點擊數','clicks'],['最久停留畫面','longestView'],['卡口正確',s=>yn(s.checks?.mount)],['選了夜景鏡頭',s=>yn(s.checks?.night)],['取件日正確',s=>yn(s.checks?.start)],['歸還日正確',s=>yn(s.checks?.end)],['取件點正確',s=>yn(s.checks?.loc)],['預約器材',s=>s.final?.item||''],['預約日期',s=>s.final?`${s.final.start}–${s.final.end}`:''],['取件點',s=>s.final?.loc||''],...SUS.map((_,i)=>[`SUS${i+1}`,s=>s.sus?.[i]??'']),['SUS 分數','susScore'],...UEQ.map(([l,r],i)=>[`UEQ${i+1}（${l}－${r}）`,s=>s.ueq?.[i]??'']),['UEQ-S 實用','ueqPrag'],['UEQ-S 享樂','ueqHed'],['UEQ-S 整體','ueqAll'],['操作時最困難的是什麼','hardest'],['觀察筆記','note'],['各畫面停留秒數',s=>dwellText(s.dwell)],['紀錄編號','id']];
function dwellText(d){return (Array.isArray(d)?d.map(x=>[x.view,x.sec]):Object.entries(d||{})).map(([v,s])=>`${v} ${s} 秒`).join('；');}
const val=(s,c)=>typeof c[1]==='function'?c[1](s):(s[c[1]]??'');
const csvCell=v=>{v=String(v??'');return /[",\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;};
function toCSV(list){return [COLS.map(c=>csvCell(c[0])).join(','),...list.map(s=>COLS.map(c=>csvCell(val(s,c))).join(','))].join('\r\n');}
let resultList=[];
function vResults(){return `<section class="band tight"><p class="crumbs"><a href="#test">研究者測試模式</a> / 結果</p><h1 class="h2">測試結果</h1><p class="note" id="rnote">讀取中…</p><div id="rbody"></div></section>`;}
function summaryRows(list){
  const vers=[...new Set(list.map(s=>s.version))].sort();
  return vers.map(v=>{
    const a=list.filter(s=>s.version===v),done=a.filter(s=>s.completed),f=x=>Number.isFinite(x)?x.toFixed(1):'–',nums=k=>a.map(s=>s[k]).filter(x=>typeof x==='number');
    return `<tr><td>${esc(v)}</td><td class="num">${a.length}</td><td class="num">${Math.round(done.length/a.length*100)}%</td><td class="num">${Math.round(a.filter(s=>s.success).length/a.length*100)}%</td><td class="num">${f(mean(done.map(s=>s.durationSec).filter(x=>typeof x==='number')))}</td><td class="num">${f(mean(nums('susScore')))}</td><td class="num">${f(mean(nums('ueqPrag')))}</td><td class="num">${f(mean(nums('ueqHed')))}</td><td class="num">${f(mean(nums('ueqAll')))}</td></tr>`;
  }).join('');
}
async function renderResults(){
  const {list,warn}=await loadSessions();resultList=list;
  const note=$('#rnote');if(!note)return;
  note.textContent=(warn?warn+' ':'')+(list.length?`共 ${list.length} 筆紀錄。`:'還沒有任何紀錄。');
  if(!list.length){$('#rbody').innerHTML=`<p><a class="btn" href="#test">開始第一位受測者</a></p>`;return;}
  const rows=list.map(s=>`<tr><td>${esc(s.pid)}</td><td>${esc(s.version)}</td><td>${esc(s.device)}</td><td>${s.completed?'是':'否'}</td><td>${s.success?'是':'否'}</td><td class="num">${esc(s.durationSec??'')}</td><td class="num">${esc(s.errors??'')}</td><td class="num">${esc(s.warnings??'')}</td><td class="num">${esc(s.backs??'')}</td><td>${esc(s.longestView||'')}</td><td class="num">${esc(s.susScore??'')}</td><td class="num">${esc(s.ueqPrag??'')}</td><td class="num">${esc(s.ueqHed??'')}</td><td class="wrap">${esc(s.hardest||'')}</td><td class="wrap">${esc(s.note||'')}</td><td>${s._src==='cloud'?'雲端':'只在這台裝置'}</td><td><span id="del-${esc(s.id)}"><button class="link" type="button" data-act="r-del" data-id="${esc(s.id)}">刪除</button></span></td></tr>`).join('');
  $('#rbody').innerHTML=`<h2 style="font-size:20px;margin:24px 0 10px">各版本摘要</h2><div class="scroll"><table class="rtable"><thead><tr><th>版本</th><th>人數</th><th>完成率</th><th>任務正確率</th><th>平均完成時間（秒）</th><th>SUS 平均</th><th>UEQ-S 實用</th><th>UEQ-S 享樂</th><th>UEQ-S 整體</th></tr></thead><tbody>${summaryRows(list)}</tbody></table></div>
<div class="tools"><button class="btn sm" type="button" data-act="r-copy-csv">複製 CSV</button><button class="btn ghost sm" type="button" id="dlcsv" data-act="r-dl-csv"${DL?'':' hidden'}>下載 CSV</button><button class="btn ghost sm" type="button" data-act="r-copy-json">複製完整 JSON（含操作紀錄）</button></div><div id="copyout"></div>
<h2 style="font-size:20px;margin:24px 0 10px">每位受測者</h2><div class="scroll"><table class="rtable"><thead><tr><th>受測者</th><th>版本</th><th>裝置</th><th>完成</th><th>正確</th><th>時間（秒）</th><th>驗證錯誤</th><th>不相容提示</th><th>返回</th><th>最久停留</th><th>SUS</th><th>UEQ 實用</th><th>UEQ 享樂</th><th>最困難的是什麼</th><th>筆記</th><th>存放位置</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
async function copyText(text,label){
  try{await navigator.clipboard.writeText(text);toast(label+'已複製');}
  catch(e){$('#copyout').innerHTML=`<p class="note">無法自動複製，請全選下面的內容後手動複製。</p><textarea class="inp copybox" readonly>${esc(text)}</textarea>`;$('#copyout textarea').select();}
}

/* ---------- 路由 ---------- */
const VIEWS={home:vHome,how:vHome,faq:vHome,catalog:vCatalog,search:vCatalog,advisor:vAdvisor,item:vItem,checkout:vCheckout,done:vDone,bookings:vBookings,saved:vSaved,test:vTest,join:vJoin,finish:vFinish,task:vTask,survey:vSurvey,results:vResults};
const app=$('#app');let navFlag=false;
function go(h){navFlag=true;if(location.hash==='#'+h){navFlag=false;render();}else location.hash=h;}
function current(){const h=(location.hash||'#home').slice(1)||'home';return h.startsWith('item-')?['item',h.slice(5)]:[VIEWS[h]?h:'home',''];}
function updateCounts(){
  const sc=$('#savedCount'),bc=$('#bookCount');
  sc.hidden=!S.saved.size;sc.textContent=S.saved.size;bc.hidden=!S.booking;bc.textContent=S.booking?1:'';
}
function render(){
  const [view,arg]=current();
  track(view,arg);
  app.innerHTML=VIEWS[view](arg);
  const navKey={how:'how',faq:'faq',catalog:'catalog',search:'catalog',advisor:'advisor',item:'catalog'}[view]||'';
  $$('.mainnav a').forEach(a=>a.toggleAttribute('aria-current',a.dataset.nav===navKey));
  $$('.tabbar a').forEach(a=>{const k={how:'home',faq:'home',search:'catalog',item:'catalog',checkout:'bookings',done:'bookings'}[view]||view;a.toggleAttribute('aria-current',a.dataset.tab===k);});
  $$('[aria-current]').forEach(a=>{if(a.hasAttribute('aria-current'))a.setAttribute('aria-current','page');});
  updateCounts();
  if(view==='home'){fitHero();S.intro=false;}
  if(view==='results')renderResults();
  if(view==='how'||view==='faq'){const el=document.getElementById(view);if(el)requestAnimationFrame(()=>el.scrollIntoView());}
  else window.scrollTo(0,0);
  if(view==='search'){const q=$('#q');if(q)q.focus();}else app.focus({preventScroll:true});
}
addEventListener('hashchange',()=>{if(!navFlag)log('back','用瀏覽器上一頁或下一頁');navFlag=false;render();});
addEventListener('resize',fitHero);

/* ---------- 互動 ---------- */
function startTask(){
  resetSite();Object.assign(T,{active:true,codes:[],pending:false,t0:performance.now(),start:new Date().toISOString(),events:[],view:'',vt:0,dwell:{},err:0,warn:0,backs:0,clicks:0,session:null});$('#taskpop p').textContent=TASK_TEXT;showPill(true);go('home');
}
function act(el){
  const a=el.dataset.act,d=el.dataset;
  switch(a){
    case 'save':{const id=d.id,on=!S.saved.has(id);on?S.saved.add(id):S.saved.delete(id);$$(`[data-act=save][data-id="${id}"]`).forEach(b=>b.setAttribute('aria-pressed',String(on)));updateCounts();toast(on?'已加入收藏':'已取消收藏');break;}
    case 'f':S.f[d.k]=d.v;refreshCatalog();break;
    case 'f-clear':{S.f={type:'all',mount:'all',tag:'all',q:''};const q=$('#q');if(q)q.value='';refreshCatalog();break;}
    case 'cat':S.f={type:d.type,mount:'all',tag:'all',q:''};break;
    case 'cat-mount':S.f={type:'all',mount:d.m,tag:'all',q:''};S.f.type='all';break;
    case 'day':{const n=+d.d,dr=S.draft;if(!dr.start||dr.end||n<=dr.start){dr.start=n;dr.end=null;}else dr.end=n;$('#cal').innerHTML=calHTML();$('#sum').innerHTML=sumHTML(byId(S.cur));setErr('err-dates','');break;}
    case 'loc':S.draft.loc=d.id;$('#locs').innerHTML=locsHTML();setErr('err-loc','');break;
    case 'book':{
      const it=byId(S.cur),dr=S.draft,noDate=!(dr.start&&dr.end),noLoc=!dr.loc;
      setErr('err-dates',noDate?(dr.start?'再點一次日曆，選歸還日。':'先選取件日和歸還日。'):'');
      setErr('err-loc',noLoc?'選一個取件點。':'');
      if(noDate||noLoc){log('error','預約租借時缺少'+(noDate?'日期':'')+(noDate&&noLoc?'和':'')+(noLoc?'取件點':''),(noDate?'D':'')+(noLoc?'L':''));const e=$('#err-dates .err')||$('#err-loc .err');if(e)e.scrollIntoView({block:'center',behavior:'smooth'});return;}
      dr.itemId=it.id;go('checkout');break;}
    case 'confirm':{
      const agree=$('#agree').checked,name=$('#cname').value.trim(),phone=$('#cphone').value.trim();
      setErr('err-contact',!name||!phone?'填寫姓名和手機，取件通知會傳到這支手機。':'');
      setErr('err-agree',!agree?'勾選同意租借規範後，才能完成預約。':'');
      if(!agree||!name||!phone){log('error','確認預約時'+(!agree?'沒勾同意':'')+(!name||!phone?'聯絡資料空白':''),(!agree?'G':'')+(!name||!phone?'N':''));const e=$('#err-contact .err')||$('#err-agree .err');if(e)e.scrollIntoView({block:'center',behavior:'smooth'});return;}
      S.booking={code:'TS-'+(10000+Math.floor(Math.random()*89999)),itemId:S.draft.itemId,start:S.draft.start,end:S.draft.end,loc:S.draft.loc};
      if(T.active)endTask(true);
      go('done');break;}
    case 'adv':{S.adv[d.k]=d.v;if(d.k==='mount'&&d.v!=='none')S.myMount=d.v;$$(`[data-act=adv][data-k="${d.k}"]`).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===d.v)));$('#advres').innerHTML=advResults();break;}
    case 'adv-quick':S.adv.subj=d.v;go('advisor');break;
    case 't-ready':T.pid=$('#tpid').value;T.device=$('#tdev').value;T.version=$('#tver').value||'V1';go('task');break;
    case 'p-start':T.mode='peer';T.pid=newPid();T.device=innerWidth<=760?'手機':'電腦';startTask();break;
    case 'p-copy':copyText($('#tcode').textContent,'測試碼');break;
    case 't-start':T.mode='lab';startTask();break;
    case 't-show':{const p=$('#taskpop');p.hidden=!p.hidden;if(!p.hidden)log('task','打開任務說明');break;}
    case 't-stop':$('.tp-main').hidden=true;$('.tp-ask').hidden=false;break;
    case 't-stop-no':$('.tp-main').hidden=false;$('.tp-ask').hidden=true;break;
    case 't-stop-yes':log('giveup','受測者放棄任務');endTask(false);go('survey');break;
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
  const t=e.target;
  if(T.active&&!t.closest('#testpill,#taskpop'))logClick(t);
  const a=t.closest('a[href^="#"]');
  const el=t.closest('[data-act]');
  if(a){
    const h=a.getAttribute('href'),cur=location.hash||'#home';
    if(el)act(el);
    if(h===cur){e.preventDefault();render();}
    else navFlag=true;
    return;
  }
  if(el)act(el);
});
document.addEventListener('change',e=>{
  if(e.target.id==='myMount'){S.myMount=e.target.value;log('select','你的相機：'+(MOUNT_SHORT[S.myMount]||'還不確定'));const it=byId(S.cur);if(it)$('#compat').innerHTML=compatHTML(it);}
});
let qTimer=0;
document.addEventListener('input',e=>{
  if(e.target.id!=='q')return;
  S.f.q=e.target.value;refreshCatalog();
  clearTimeout(qTimer);qTimer=setTimeout(()=>log('search','搜尋：'+S.f.q),900);
});
document.addEventListener('submit',e=>{
  if(e.target.id!=='survey')return;
  e.preventDefault();
  const f=e.target,miss=[];
  const pick=(n,id)=>{const v=f.querySelector(`input[name="${n}"]:checked`);if(!v)miss.push(id);return v?+v.value:null;};
  const sus=SUS.map((_,i)=>pick('sus'+i,'fs-sus'+i)),ueq=UEQ.map((_,i)=>pick('ueq'+i,'fs-ueq'+i));
  const hard=$('#hardest').value.trim();if(!hard)miss.push('fs-hard');
  $$('fieldset.miss').forEach(x=>x.classList.remove('miss'));
  if(miss.length){miss.forEach(id=>document.getElementById(id).classList.add('miss'));setErr('err-survey',`還有 ${miss.length} 題沒有作答，已在題目左側用黑線標出。`);document.getElementById(miss[0]).scrollIntoView({block:'center',behavior:'smooth'});return;}
  const susScore=sus.reduce((s,v,i)=>s+(i%2===0?v-1:5-v),0)*2.5,u=ueq.map(v=>v-4);
  Object.assign(T.session,{sus,susScore,ueq,ueqPrag:+mean(u.slice(0,4)).toFixed(2),ueqHed:+mean(u.slice(4)).toFixed(2),ueqAll:+mean(u).toFixed(2),hardest:hard,status:'survey',surveyAt:new Date().toISOString()});
  T.pending=false;saveSession(T.session);render();
});

render();
}
