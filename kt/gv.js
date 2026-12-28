/* kt/gv.js – Màn hình giáo viên · Kiểm tra trên lớp (bản 2 – 27/12/2026)
   Giao bài linh động (giao ngay / hẹn giờ, chọn thời gian làm bài), nhiều đề (đề có sẵn + đề Word thầy cô đưa lên),
   ma trận, kết quả từng em (tự động, mã hóa bằng mật khẩu giáo viên). Chỉ chạy sau khi đã nhập mật khẩu giáo viên. */
(function(){
if(window.KGV)return;
var EX='https://script.google.com/macros/s/AKfycbzfH-ToF0hEZ5OAcFdYvYwCbGL9pH2Jjltfur3fRSOzFOp70g4tCPIYm90LtU5wj4w0/exec';
var TRIG='trig_01PL2eywtkyb8bCtL2pk6zF1',SHEET='1V4k-nHUJgGZdhnZeB3u8wFLT7CC6lnB938lbssxJUc4',VKT='20';
var KQK={"s": "5544ef4177af285ca7a6ecf70d9df0cd", "iv": "139e63ea1cdd343f4b6659d4", "ct": "14c7af6d9a9a8b03838a4588da23b4d8c6913012fedc8f8d63b63b23c0e5c1b8fe3df0af62e3bf4b9a7e18a5cc7e1affdbcbdb6af8c81cfcc889fcab1dc7f00925735aa9b638032d99d7007ca1286cbbb9ebf3602d7fc3ac7fe3d0bbd12d40c6cc8f53868f17ebbd6a76732d0690ca46a3c8f994d3125c96e0b57ae204ebb1174993f7843bca22795944d7441eab89defacc15f85eff97956eb917519dbb68177cd1ac87696a6961d270bcf06e3f2c10843cf4be415e09b2791e2d3ab428f96e21f229473758af49"};
var GOC={id:'kt10-2627-02',ten:'Kiểm tra Chương IV – Chương V',mon:'Toán 10',ma:['9581','1888','1394','4272'],phut:45,pk:'',so:{mcq:6,tf:2,sa:3},dm:{mcq:0.5,tf:2,sa:1},goc:1,lg:1};
var MAXEM='';var KG={ds:[GOC],bai:null,kq:null,kqAt:'',kqErr:'',kqNguon:'',lop:'',stops:[],keep:0,che:'ngay',phut:0,mo:false,tai:''};
var PH=[10,15,20,30,45,60,90];
function e(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem('kgv_'+k)||'null');localStorage.setItem('kgv_'+k,JSON.stringify(v));}catch(x){return null;}}
function b64(s){var b=atob(s),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a;}
function vnNow(){return new Date(Date.now()+7*3600e3);}
function fmt(d){return d.toISOString().slice(0,16).replace('T',' ');}
function tms(x){return new Date(String(x).replace(' ','T')+'+07:00').getTime();}
function hh(x){return new Date(tms(x)).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',weekday:'short',day:'2-digit',month:'2-digit',timeZone:'Asia/Ho_Chi_Minh'});}
function napJS(src,test){return new Promise(function(ok,no){if(test&&test())return ok();var s=document.createElement('script');s.src=src;s.onload=function(){ok();};s.onerror=function(){s.remove();no(new Error('tai'));};document.head.appendChild(s);});}
function napKT(cb){napJS('kt/kiemtra.js?v='+VKT,function(){return window.KTX&&window.KTX.xem;}).then(cb,function(){alert('Chưa tải được mục Kiểm tra – kiểm tra mạng rồi bấm lại.');});}
function baiTheoId(id){for(var i=0;i<KG.ds.length;i++)if(KG.ds[i].id===id)return KG.ds[i];return null;}
function soCau(b){var s=b.so||{};return (s.mcq||0)+(s.tf||0)+(s.sa||0);}
var css='.kgv-sel{width:100%;min-height:46px;border:2px solid #d9b25c;border-radius:12px;padding:6px 10px;font:inherit;font-weight:700;background:#fff;color:#2b2118}'+
'.kgv-chips{display:flex;flex-wrap:wrap;gap:6px}.kgv-chip{border:2px solid #d9b25c;background:#fffaf0;color:#7d1d3f;border-radius:999px;padding:6px 12px;font:inherit;font-weight:800;cursor:pointer;min-width:52px}.kgv-chip.on{background:#7d1d3f;color:#fde7a6;border-color:#7d1d3f}'+
'.kgv-num{width:84px;min-height:40px;border:2px solid #d9b25c;border-radius:12px;padding:4px 8px;font:inherit;font-weight:800}'+
'.kgv-mode{display:grid;grid-template-columns:1fr 1fr;gap:0;border:2px solid #7d1d3f;border-radius:14px;overflow:hidden}.kgv-mode button{border:0;background:#fffaf0;color:#7d1d3f;font:inherit;font-weight:900;padding:10px;cursor:pointer}.kgv-mode button.on{background:#7d1d3f;color:#fde7a6}'+
'.kgv-row{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center}.kgv-row>b{min-width:120px;color:#5b4a2a}.kgv-box{background:#fffaf0;border:1px dashed #d9b25c;border-radius:12px;padding:10px 12px;font-weight:600}'+
'.kgv-lich{margin:6px 0 0;padding:0;list-style:none}.kgv-lich li{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 0;border-bottom:1px dashed #ecd9ae}'+
'.kgv-tag{display:inline-block;border-radius:8px;padding:1px 8px;font-size:.85em;font-weight:900}.kgv-mo{background:#15803d;color:#fff}.kgv-cho{background:#b45309;color:#fff}.kgv-xong{background:#e7e5e4;color:#44403c}'+
'.kgv-de{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 12px;align-items:center;padding:10px 12px;border:2px solid #ecd9ae;border-radius:14px;margin:8px 0;background:#fffcf5}.kgv-de.on{border-color:#7d1d3f;background:#fdf2f5}.kgv-de small{display:block;color:#6b5a3a;font-weight:600}.kgv-de .kgv-b{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end}#ktg-o .kgv-de .btn{min-height:40px;padding:6px 12px;font-size:.92em}'+
'.kgv-stat{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;margin:8px 0}.kgv-stat div{background:#fffaf0;border:1px solid #ecd9ae;border-radius:12px;padding:8px;text-align:center}.kgv-stat b{display:block;font-size:1.4em;color:#7d1d3f}'+
'.kgv-mt{overflow:auto;max-width:100%}.kgv-mt table{border-collapse:collapse;font-size:.9em;margin:8px 0;min-width:420px}.kgv-mt td,.kgv-mt th{border:1px solid #c9b48a;padding:4px 6px;vertical-align:top}.kgv-mt th{background:#f7e3a6}'+
'.kkd-cfg{display:grid;gap:10px;background:linear-gradient(180deg,#fffdf6,#fbf3dd);border:1.5px solid #e2c27a;border-radius:16px;padding:12px 14px}.kkd-cfg h4{margin:0;color:#7d1d3f;font-size:1.02em}.kkd-cfg .kgv-row>b{min-width:150px}.kkd-cfg small{color:#6b5a3a;font-weight:600}'+
'.kkd-hd{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between;margin-bottom:6px}.kkd-hd p{margin:0}'+
'.kkd-sum{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin:8px 0 12px}.kkd-sum div{background:#fffaf0;border:1px solid #ecd9ae;border-radius:12px;padding:8px 10px;text-align:center;font-weight:700;color:#5b4a2a}.kkd-sum b{display:block;font-size:1.45em;color:#7d1d3f}'+
'.kkd-card{border:2px solid #ecd9ae;border-radius:18px;background:#fffcf5;padding:12px 14px;margin:10px 0;box-shadow:0 3px 0 #ecd9ae}.kkd-card.on{border-color:#7d1d3f;box-shadow:0 3px 0 #b98a9a;background:#fdf5f7}'+
'.kkd-t{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:baseline;justify-content:space-between}.kkd-t b{font-size:1.08em;color:#2b2118}.kkd-t small{color:#6b5a3a;font-weight:600}'+
'.kkd-slots{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:10px 0}.kkd-s{border:1.5px solid #e5d3a7;border-radius:12px;padding:8px 10px;background:#fff;display:flex;flex-direction:column;gap:6px;min-width:0}.kkd-s>span{font-weight:900;color:#5b4a2a;font-size:.92em}.kkd-s>em{font-style:normal;font-weight:800;font-size:.85em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kkd-s.ok{border-color:#86c79f;background:#f1fbf4}.kkd-s.ok>em{color:#15803d}.kkd-s.no{border-style:dashed}.kkd-s.no>em{color:#b45309}.kkd-s .kkd-bb{display:flex;flex-wrap:wrap;gap:4px}#ktg-o .kkd-s .btn{min-height:34px;padding:3px 10px;font-size:.84em}'+
'.kkd-act{display:flex;flex-wrap:wrap;gap:6px}#ktg-o .kkd-act .btn{min-height:40px;padding:6px 12px;font-size:.92em}'+
'@media (max-width:640px){.kkd-slots{grid-template-columns:repeat(2,minmax(0,1fr))}.kkd-sum{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.kkd-sum div{padding:6px 4px;font-size:.78em;line-height:1.25}.kkd-sum b{font-size:1.6em}.kkd-cfg .kgv-row>b{min-width:0;width:100%}}'+
'#kgW{max-width:100%;white-space:normal}'+'/* ===== lớp giao diện 3D (28/12/2026) – chỉ màn hình giáo viên ===== */#ktg-o{background:radial-gradient(1100px 520px at 15% -8%,#fff6df 0%,#f5ecdc 48%,#efe2c8 100%)}#ktg-o .ktg-top{background:linear-gradient(135deg,#b02d55 0%,#8a1f42 45%,#5e122d 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 4px 0 #c99a3c,0 10px 22px rgba(94,18,45,.28)}#ktg-o .ktg-c{background:linear-gradient(180deg,#ffffff 0%,#fffaf0 55%,#fbf2de 100%);border:1px solid #e6cf9c;border-radius:20px;box-shadow:inset 0 1px 0 #fff,0 6px 0 #e0c68b,0 14px 28px rgba(110,23,54,.10);transition:transform .18s,box-shadow .18s}@media (hover:hover){#ktg-o .ktg-c:hover{transform:translateY(-2px);box-shadow:inset 0 1px 0 #fff,0 8px 0 #e0c68b,0 20px 34px rgba(110,23,54,.14)}}#ktg-o .ktg-c h3{position:relative;margin:0 0 6px;padding:6px 12px 6px 14px;color:#6e1736;font-weight:900;background:linear-gradient(90deg,#fdf0d2,rgba(253,240,210,0));border-left:6px solid #a8284f;border-radius:10px;text-shadow:0 1px 0 #fff}#ktg-o .ktg-hd{background:linear-gradient(160deg,#fffdf6,#f8e7bd);box-shadow:inset 0 1px 0 #fff,0 6px 0 #d4ae5c,0 16px 30px rgba(110,23,54,.14)}#ktg-o .btn{transition:transform .12s,box-shadow .12s;text-shadow:0 1px 0 rgba(255,255,255,.35)}#ktg-o .btn.pri{background:linear-gradient(180deg,#bf3460,#8a1f42 55%,#6e1736)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 4px 0 #4a0f24,0 8px 16px rgba(110,23,54,.28)!important;text-shadow:0 1px 0 rgba(0,0,0,.25)}#ktg-o .btn:not(.pri){background:linear-gradient(180deg,#ffffff,#fff3d6)!important;box-shadow:inset 0 1px 0 #fff,inset 0 0 0 2px #d9b25c,0 4px 0 #b8862b,0 8px 14px rgba(184,134,43,.18)!important}@media (hover:hover){#ktg-o .btn:hover{transform:translateY(-2px)}}#ktg-o .btn:active{transform:translateY(3px)!important;box-shadow:inset 0 0 0 2px #d9b25c,0 1px 0 #b8862b!important}#ktg-o .kgv-chip{background:linear-gradient(180deg,#fff,#fff3d6);box-shadow:inset 0 1px 0 #fff,0 3px 0 #c9a24a,0 6px 10px rgba(184,134,43,.15);transition:transform .1s,box-shadow .1s}#ktg-o .kgv-chip.on{background:linear-gradient(180deg,#b02d55,#6e1736);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 3px 0 #4a0f24,0 6px 12px rgba(110,23,54,.28)}#ktg-o .kgv-chip:active{transform:translateY(2px);box-shadow:0 1px 0 #c9a24a}#ktg-o .kgv-mode{border:0;border-radius:16px;box-shadow:0 4px 0 #4a0f24,0 8px 16px rgba(110,23,54,.2);background:#6e1736;gap:2px;padding:2px}#ktg-o .kgv-mode button{border-radius:13px;background:linear-gradient(180deg,#fffdf6,#f8e7bd)}#ktg-o .kgv-mode button.on{background:linear-gradient(180deg,#b02d55,#6e1736);box-shadow:inset 0 1px 0 rgba(255,255,255,.25)}#ktg-o .kgv-sel,#ktg-o .kgv-num,#ktg-o .ktg-fr input{box-shadow:inset 0 2px 4px rgba(110,23,54,.08),0 2px 0 #ecd9ae}#ktg-o .kgv-box,#ktg-o .kkd-cfg{box-shadow:inset 0 1px 0 #fff,0 4px 0 #ead3a0,0 10px 18px rgba(110,23,54,.07)}#ktg-o .kkd-cfg h4{display:inline-block;padding:3px 12px;border-radius:999px;background:linear-gradient(180deg,#fff,#f8e7bd);box-shadow:0 2px 0 #d9b25c}#ktg-o .kkd-sum div,#ktg-o .kgv-stat div{background:linear-gradient(180deg,#ffffff,#fdf1d4);border:1px solid #e6cf9c;box-shadow:inset 0 1px 0 #fff,0 5px 0 #dcc083,0 10px 18px rgba(110,23,54,.08)}#ktg-o .kkd-sum b,#ktg-o .kgv-stat b{background:linear-gradient(180deg,#b02d55,#5e122d);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none}#ktg-o .kkd-card{background:linear-gradient(180deg,#fffefb,#fdf6e6);box-shadow:inset 0 1px 0 #fff,0 5px 0 #e2c98f,0 14px 26px rgba(110,23,54,.10)}#ktg-o .kkd-card.on{background:linear-gradient(180deg,#fffafb,#fbe9ee);box-shadow:inset 0 1px 0 #fff,0 5px 0 #b98a9a,0 14px 26px rgba(110,23,54,.16)}#ktg-o .kkd-s{background:linear-gradient(180deg,#fff,#fbf6ea);box-shadow:inset 0 1px 0 #fff,0 4px 0 #e5d3a7,0 8px 14px rgba(110,23,54,.06)}#ktg-o .kkd-s.ok{background:linear-gradient(180deg,#fbfffc,#e9f8ee);box-shadow:inset 0 1px 0 #fff,0 4px 0 #8fcaa5,0 8px 14px rgba(21,128,61,.10)}#ktg-o .kkd-s.no{box-shadow:inset 0 1px 0 #fff,0 4px 0 #ecd9ae}#ktg-o .ktg-tab{background:linear-gradient(180deg,#fff,#fff3d6);box-shadow:inset 0 1px 0 #fff,0 3px 0 #c9a24a}#ktg-o .ktg-tab.on{background:linear-gradient(180deg,#b02d55,#6e1736);color:#fde7a6;border-color:#6e1736;box-shadow:0 3px 0 #4a0f24}#ktg-o .ktg-t th{background:linear-gradient(180deg,#fbe9bd,#f2d58e);box-shadow:inset 0 -2px 0 #d9b25c}#ktg-o .ktg-scr{box-shadow:inset 0 1px 0 #fff,0 4px 0 #ecd9ae}#ktg-o .kgv-tag{box-shadow:0 2px 0 rgba(0,0,0,.25)}@media (prefers-reduced-motion:reduce){#ktg-o .ktg-c,#ktg-o .btn,#ktg-o .kgv-chip{transition:none}}'+'details.kgv-dt summary{cursor:pointer;font-weight:900;color:#7d1d3f;font-size:1.08em}'+
'@media (max-width:560px){.kgv-de{grid-template-columns:1fr}.kgv-de .kgv-b{justify-content:flex-start}.kgv-row>b{min-width:0;width:100%}}';
function vaoCSS(){if(document.getElementById('kgv-css'))return;var st=document.createElement('style');st.id='kgv-css';st.textContent=css;document.head.appendChild(st);}

/* ---------- danh sách đề: đề có sẵn + đề thầy cô đưa lên (assets) ---------- */
function luuDs(){ls('ds',KG.ds.filter(function(b){return !b.goc;}).map(function(b){var o={};['id','pk','ten','mon','phut','ma','so','dm','lvs','at','mt','dt','lg'].forEach(function(k){if(b[k]!==undefined)o[k]=b[k];});return o;}));}
function themDe(h){if(!h||!h.id)return;var o=baiTheoId(h.id);if(o){for(var k in h)o[k]=h[k];}else KG.ds.push(h);KG.ds.sort(function(a,b){return (a.goc?0:1)-(b.goc?0:1)||String(b.at||'').localeCompare(String(a.at||''));});luuDs();}
function docHeader(pk){return fetch(window.HT_BLOB?window.HT_BLOB(pk):'/_blob/'+encodeURIComponent(pk),{cache:'force-cache'}).then(function(r){if(!r.ok)throw 0;return r.json();});}
function headerTuPack(j,pk){return {id:j.id,pk:pk,ten:j.ten,mon:j.mon,phut:j.phut,ma:j.ma||[],so:j.so,dm:j.dm,lvs:j.lvs,at:j.at,lg:j.lg?1:0};}
function napDs(){(ls('ds')||[]).forEach(themDe);
  var can={};(window.ktxDsGiao?ktxDsGiao():[]).forEach(function(g){if(g.pk&&!baiTheoId(g.de))can[g.pk]=1;});
  Object.keys(can).forEach(function(pk){docHeader(pk).then(function(j){if(j&&j.ktpk){themDe(headerTuPack(j,pk));veLai();}}).catch(function(){});});
  try{(window.HT_TEP?Promise.resolve(window.HT_TEP):window.claude.use('assets')).then(function(as){if(!as)return;return as.list().then(function(r){var biet={};KG.ds.forEach(function(b){if(b.pk)biet[b.pk]=1;if(b.mt&&b.mt.id)biet[b.mt.id]=1;});
    var ps=(r.assets||[]).filter(function(a){return a.contentType==='application/json'&&!biet[a.id];}).slice(-40).map(function(a){return docHeader(a.id).then(function(j){if(j&&j.ktpk)themDe(headerTuPack(j,a.id));else if(j&&j.ktmt&&j.de){var sl=j.loai==='dt'?'dt':'mt',v={id:a.id,ten:j.ten,kind:j.pdf?'pdf':'bang',pdf:j.pdf||''},b=baiTheoId(j.de);if(b){if(!b[sl]||String(b[sl].id)<String(a.id))b[sl]=v;luuDs();}else KG.mtCho=(KG.mtCho||[]).concat([{de:j.de,sl:sl,mt:v}]);}}).catch(function(){});});
    return Promise.all(ps).then(function(){(KG.mtCho||[]).forEach(function(x){var b=baiTheoId(x.de),sl=x.sl||'mt';if(b&&!b[sl])b[sl]=x.mt;});KG.mtCho=[];luuDs();veLai();});});}).catch(function(){});}catch(x){}}
function chonMacDinh(){var g=window.ktxGiao&&ktxGiao();var id=(g&&baiTheoId(g.de)&&g.de)||ls('chon')||GOC.id;KG.bai=baiTheoId(id)||GOC;}

/* ---------- kết quả: kt/kq.js (mã hóa) + đọc trực tiếp Google Sheets nếu được phép ---------- */
var KHOA=null;
function khoaKQ(){if(KHOA)return Promise.resolve(KHOA);if(!KQK||!window.gvGiai)return Promise.reject('khoa');return gvGiai(KQK).then(function(t){return crypto.subtle.importKey('pkcs8',b64(t),{name:'ECDH',namedCurve:'P-256'},false,['deriveBits']);}).then(function(k){KHOA=k;return k;});}
function moKQ(b){return khoaKQ().then(function(pk){return crypto.subtle.importKey('raw',b64(b.e),{name:'ECDH',namedCurve:'P-256'},false,[]).then(function(ep){return crypto.subtle.deriveBits({name:'ECDH',public:ep},pk,256);});})
  .then(function(bits){return crypto.subtle.importKey('raw',bits,'HKDF',false,['deriveKey']);})
  .then(function(hk){return crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:new Uint8Array(0),info:new TextEncoder().encode('ktkq1')},hk,{name:'AES-GCM',length:256},false,['decrypt']);})
  .then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:b64(b.iv)},k,b64(b.ct));}).then(function(buf){return JSON.parse(new TextDecoder().decode(buf));});}
function napKQ(){if(window.HT_EXEC){if(!window.gvKy){KG.kqErr='Thầy vào lại màn hình giáo viên (nhập mật khẩu) để xem kết quả.';return Promise.resolve();}var t0=String(Date.now());return window.gvKy('KQ|'+t0).then(function(ky){window.KTX_KQ_ROWS=null;window.KTX_KQ_LOI=null;return napJS(window.HT_EXEC+'?dl=kqv&t='+t0+'&ky='+ky).catch(function(){});}).then(function(){var R=window.KTX_KQ_ROWS;if(!R){KG.kqErr=window.KTX_KQ_LOI?'Phiên xem đã hết hạn – thầy bấm “Lấy kết quả mới nhất”.':'Chưa lấy được kết quả – thầy kiểm tra mạng rồi bấm lại.';}else{if(KG.kqNguon!=='sheet'){KG.kq=R;KG.kqNguon='tep';}KG.kqAt=window.KTX_KQ_AT||'';KG.kqErr='';}window.KTX_KQ_ROWS=null;}).then(function(){if(KG.mo){KG.keep=1;ve();}});}
  window.KTX_KQ=null;
  [].forEach.call(document.querySelectorAll('script[src^="kt/kq.js"]'),function(x){x.remove();});return napJS((window.HT_EXEC?window.HT_EXEC+'?dl=kq&t=':'kt/kq.js?t=')+Date.now()).catch(function(){}).then(function(){var b=window.KTX_KQ;if(!b){if(KG.kqNguon!=='sheet'){KG.kqErr='Chưa có kết quả nào được đưa lên (chưa em nào nộp, hoặc tác vụ chưa chạy lần đầu).';}return;}
    if(KG.kqH===b.h)return;return moKQ(b).then(function(rows){KG.kqH=b.h;if(KG.kqNguon!=='sheet'){KG.kq=rows;KG.kqNguon='tep';}KG.kqAt=b.at;KG.kqErr='';}).catch(function(){KG.kqErr='Chưa mở được tệp kết quả (cần vào lại phần giáo viên, nhập mật khẩu).';});})
  .then(function(){if(KG.mo){KG.keep=1;ve();}});}
function rows(result){var p=result&&result.payload;if(typeof p==='string'){try{p=JSON.parse(p);}catch(x){p=null;}}if(p&&p.values)return p.values;if(p&&p.content&&p.content.values)return p.content.values;var c=(result&&result.content)||[];for(var i=0;i<c.length;i++){if(c[i].type==='text'){try{var j=JSON.parse(c[i].text);if(j.values)return j.values;if(j.content&&j.content.values)return j.content.values;}catch(x){}}}return null;}
function docSheet(){try{window.claude.use('mcp').then(function(m){if(!m)return;var st=m.watchTool('Google Sheets','get_values',{spreadsheetId:SHEET,range:"'Kiểm tra trên máy'!A1:P"},function(ev){if(ev.type==='data'){var r=rows(ev.result);if(r){KG.kq=r.slice(1);KG.kqNguon='sheet';KG.kqErr='';if(KG.mo){KG.keep=1;ve();}}}});KG.stops.push(st);}).catch(function(){});}catch(x){}}
function goiMayChu(){if(window.HT_EXEC)return Promise.resolve(1);try{return window.claude.use('mcp').then(function(m){if(!m)throw 0;return m.callTool('Claude Code Remote','fire_trigger',{trigger_id:TRIG});});}catch(x){return Promise.reject(x);}}
function lamMoiKQ(){var ms=document.getElementById('kgKqMsg');function t(x){KG.kqMsg=x;if(ms)ms.textContent=x;}
  t('⏳ Đang báo máy chủ lấy kết quả mới…');goiMayChu().then(function(){t('✅ Máy chủ đang cập nhật – khoảng 1–3 phút, bảng tự hiện bài mới.');var n=0,iv=setInterval(function(){n++;napKQ();if(n>=9||!KG.mo)clearInterval(iv);},20000);})
  .catch(function(){t('Chưa gọi được máy chủ ngay (cần cho phép “Claude Code Remote” cho trang). Kết quả vẫn tự cập nhật mỗi giờ (phút 37).');});}

/* ---------- giao bài ---------- */
/* ---------- cấu hình giao đề (28/12/2026): mở không cần mã, số lần thoát, mức nộp sớm nhất ---------- */
function CH(){var c=ls('cfg')||{};return {mk:c.mk==='ma'?'ma':'khong',th:[3,5,7].indexOf(c.th)>=0?c.th:5,tt:c.tt===75?75:67};}
function datCH(k,v){var c=CH();c[k]=v;ls('cfg',c);}
var KHG={};
function khoaDe(b){/* khóa AES riêng của đề (dẫn xuất từ mật khẩu giáo viên + muối của đề): chỉ mở được đề này, không lộ mật khẩu */
  var id=(b.pk||b.id);if(KHG[id])return Promise.resolve(KHG[id]);if(!MAXEM||!window.crypto||!crypto.subtle)return Promise.reject('mk');
  var hp=b.pk?docHeader(b.pk).then(function(j){return {salt:j.salt,it:j.it};}):new Promise(function(ok,no){napJS('kt/kiemtra.js?v='+VKT,function(){return window.KTX&&window.KTX.hdr;}).then(function(){ok(window.KTX.hdr());},no);});
  return hp.then(function(h){if(!h||!h.salt||!h.it)throw 'hdr';return crypto.subtle.importKey('raw',new TextEncoder().encode(MAXEM),'PBKDF2',false,['deriveBits']).then(function(base){return crypto.subtle.deriveBits({name:'PBKDF2',salt:b64(h.salt),iterations:h.it,hash:'SHA-256'},base,256);});})
   .then(function(bits){var u=new Uint8Array(bits),t='';for(var i=0;i<u.length;i++)t+=String.fromCharCode(u[i]);KHG[id]=btoa(t);return KHG[id];});}
function lopDaChon(){var a=ls('lop');return Array.isArray(a)?a:[];}
function khung(){var b=KG.bai||GOC,p=KG.phut||b.phut||45;var now=vnNow();now.setUTCSeconds(0,0);
  if(KG.che==='ngay'){var w=parseInt((document.getElementById('kgW')||{}).value||ls('w')||15,10);var mo=new Date(now.getTime()),dong=new Date(now.getTime()+(p+w)*60000);return {mo:fmt(mo),dong:fmt(dong),p:p};}
  var d=(document.getElementById('kgD')||{}).value,m=(document.getElementById('kgM')||{}).value,n=(document.getElementById('kgN')||{}).value;
  if(!d||!m||!n)return {loi:'Chọn ngày, giờ mở và giờ đóng.'};var mo2=d+' '+m,dg=d+' '+n;if(dg<=mo2)return {loi:'Giờ đóng phải sau giờ mở.'};
  if((tms(dg)-tms(mo2))/60000<p)return {mo:mo2,dong:dg,p:p,canh:'Lưu ý: khoảng mở ('+Math.round((tms(dg)-tms(mo2))/60000)+' phút) ngắn hơn thời gian làm bài ('+p+' phút) – em vào muộn vẫn làm đủ '+p+' phút tính từ lúc mở đề.'};return {mo:mo2,dong:dg,p:p};}
function lienKet(){var go=document.getElementById('kgGo'),hu=document.getElementById('kgHuy'),ms=document.getElementById('kgMsg');if(!go||!window.gvKy)return;var b=KG.bai||GOC;
  var lop=[].map.call(document.querySelectorAll('.kgL:checked'),function(x){return x.value;});var k=khung();
  var ok=lop.length&&!k.loi;go.classList.toggle('ktg-dis',!ok);
  if(!ok){go.removeAttribute('href');ms.textContent=!lop.length?'Chọn ít nhất một lớp.':k.loi;}
  else ms.textContent=(KG.che==='ngay'?'Bấm “Giao ngay”: các em đang mở trang nhận bài sau khoảng 1–3 phút. Mở từ '+k.mo.slice(11)+' đến '+k.dong.slice(11)+' (ai vào trong khoảng này cũng được làm đủ '+k.p+' phút).':'Hẹn giờ: mở '+hh(k.mo)+', đóng '+hh(k.dong)+'. Mỗi em làm '+k.p+' phút.')+(k.canh?' '+k.canh:'');
  var hh2='HUY|'+b.id+'|g'+Date.now();gvKy(hh2).then(function(x){hu.href=EX+'?giao='+encodeURIComponent(hh2)+'&ky='+x;});
  if(!ok)return;var c=CH(),seq=(KG.seq=(KG.seq||0)+1),ma='g'+Date.now();go.classList.add('ktg-dis');
  (c.mk==='khong'?khoaDe(b).catch(function(){return '';}):Promise.resolve('')).then(function(kh){if(seq!==KG.seq)return;
    if(c.mk==='khong'&&!kh){ms.textContent+=' ⚠ Chưa tạo được khóa mở đề (thầy vào lại màn hình giáo viên) – lần giao này các em vẫn cần thầy nhập mã.';}
    var gg='GIAO|'+b.id+'|'+lop.join(',')+'|'+k.mo+'|'+k.dong+'|'+k.p+'|'+(b.pk||'')+'|'+kh+'|th='+c.th+';tt='+c.tt+'|'+ma;
    return gvKy(gg).then(function(x){if(seq!==KG.seq)return;go.href=EX+'?giao='+encodeURIComponent(gg)+'&ky='+x;go.classList.remove('ktg-dis');});});}
function banLich(huy){var ms=document.getElementById('kgMsg');function t(x){if(ms)ms.textContent=x;}
  t('⏳ Đã mở trang xác nhận. Đang báo máy chủ đưa lịch lên trang học sinh…');
  setTimeout(function(){goiMayChu().then(function(){t(huy?'✅ Máy chủ đang cập nhật: khoảng 1–3 phút nữa bài được khóa trên máy các em.':'✅ Máy chủ đang cập nhật: khoảng 1–3 phút nữa, nút Kiểm tra trên máy các em tự sáng lên và hiện thông báo “Thầy cô đã giao bài”. Các em chỉ cần đang mở trang.');var n=0,iv=setInterval(function(){n++;try{var s=document.getElementById('ktx-gjs');if(s)s.remove();var sc=document.createElement('script');sc.id='ktx-gjs';sc.src=(window.HT_EXEC?window.HT_EXEC+'?dl=giao&t=':'kt/giao.js?t=')+Date.now();sc.onload=function(){if(KG.mo){KG.keep=1;ve();}};document.head.appendChild(sc);}catch(x){}if(n>=8||!KG.mo)clearInterval(iv);},25000);})
  .catch(function(){t('Đã ghi lệnh (xem trang xác nhận). Chưa gọi được máy chủ ngay (cần cho phép “Claude Code Remote” cho trang) – trang học sinh nhận lịch ở lần cập nhật kế tiếp (phút 37 mỗi giờ).');});},6000);}

/* ---------- giao diện ---------- */
function lichHtml(){var now=Date.now(),a=(window.ktxDsGiao?ktxDsGiao():[]).filter(function(g){return tms(g.dong)>now-6*3600e3;}).sort(function(x,y){return tms(y.mo)-tms(x.mo);}).slice(0,6);
  if(!a.length)return '<p class="small muted">Chưa có lần giao bài nào gần đây.</p>';
  return '<ul class="kgv-lich">'+a.map(function(g){var b=baiTheoId(g.de),st=now<tms(g.mo)?'<span class="kgv-tag kgv-cho">CHỜ MỞ</span>':now<tms(g.dong)?'<span class="kgv-tag kgv-mo">ĐANG MỞ</span>':'<span class="kgv-tag kgv-xong">ĐÃ ĐÓNG</span>';
    return '<li>'+st+'<b>'+e(b?b.ten:g.de)+'</b><span>· Lớp '+e((g.lop||[]).join(', '))+' · '+e(hh(g.mo))+' → '+e(String(g.dong).slice(11))+(g.phut?' · '+g.phut+' phút':'')+'</span></li>';}).join('')+'</ul>';}
function thongKe(ds){var d=ds.map(function(r){return parseFloat(String(r[5]).replace(',','.'));}).filter(function(x){return !isNaN(x);});if(!d.length)return '';var tb=d.reduce(function(a,b){return a+b;},0)/d.length;
  var c=[0,0,0,0];d.forEach(function(x){c[x<5?0:x<6.5?1:x<8?2:3]++;});
  return '<div class="kgv-stat"><div><b>'+d.length+'</b>bài đã nộp</div><div><b>'+String(Math.round(tb*100)/100).replace('.',',')+'</b>điểm TB</div><div><b>'+c[3]+'</b>từ 8 trở lên</div><div><b>'+c[2]+'</b>6,5 – dưới 8</div><div><b>'+c[1]+'</b>5 – dưới 6,5</div><div><b>'+c[0]+'</b>dưới 5</div></div>';}
function ve(){vaoCSS();
  var app=document.getElementById('ktg-o');if(!app){app=document.createElement('div');app.id='ktg-o';document.body.appendChild(app);document.documentElement.style.overflow='hidden';}
  var b=KG.bai||GOC,p=KG.phut||b.phut||45,g=window.ktxGiao?ktxGiao():null,LOP=window.LOP||{};
  var h='<div class="ktg-top"><b>📝 Kiểm tra trên lớp · MÀN HÌNH GIÁO VIÊN</b><button class="ktg-x" id="kgBack">✕ Đóng</button></div><div class="ktg-w">';
  h+='<section class="card ktg-c ktg-hd"><small>CHỈ THẦY THẤY TRANG NÀY · HỌC SINH KHÔNG THẤY</small><b>'+e(b.ten)+'</b><span>'+e(b.mon||'Toán')+' · '+soCau(b)+' câu · '+(b.ma||[]).length+' mã đề: '+e((b.ma||[]).join(' · '))+'</span>'+
     '<p class="ktg-st" style="margin:8px 0 0">'+(g?'<em class="kgv-tag kgv-mo" style="font-style:normal">ĐANG MỞ</em> '+e((baiTheoId(g.de)||{}).ten||g.de)+' – lớp '+e((g.lop||[]).join(', '))+' đến '+e(String(g.dong).slice(11)):'<em class="kgv-tag" style="font-style:normal;background:#4a4237;color:#fff">ĐANG KHÓA</em> học sinh bấm nút chỉ thấy “Chờ giáo viên giao bài”.')+'</p></section>';
  /* ① + ② */
  var lc=lopDaChon(),dsl=Object.keys(LOP).sort();
  h+='<div class="ktg-g2"><section class="card ktg-c"><h3>① Giao bài cho lớp</h3><div class="ktg-fm">'+
    '<div class="kgv-row"><b>Bài kiểm tra</b><select class="kgv-sel" id="kgB" style="flex:1">'+KG.ds.map(function(x){return '<option value="'+e(x.id)+'"'+(x.id===b.id?' selected':'')+'>'+e(x.ten)+' ('+e(x.mon||'Toán')+', '+soCau(x)+' câu)</option>';}).join('')+'</select></div>'+
    '<div class="kgv-row"><b>Lớp</b><div class="ktg-fl">'+dsl.map(function(l){return '<label><input type="checkbox" class="kgL" value="'+e(l)+'"'+(lc.indexOf(l)>=0?' checked':'')+'> '+e(l)+'</label>';}).join('')+'</div></div>'+
    '<div class="kgv-row"><b>Thời gian làm bài</b><div class="kgv-chips">'+PH.map(function(x){return '<button type="button" class="kgv-chip'+(x===p?' on':'')+'" data-ph="'+x+'">'+x+'′</button>';}).join('')+'<input class="kgv-num" id="kgP" type="number" min="5" max="180" value="'+p+'" aria-label="Số phút"> phút</div></div>'+
    cfgHtml()+
    '<div class="kgv-mode"><button type="button" data-che="ngay" class="'+(KG.che==='ngay'?'on':'')+'">⚡ Giao ngay</button><button type="button" data-che="hen" class="'+(KG.che==='hen'?'on':'')+'">🗓 Hẹn giờ</button></div>';
  if(KG.che==='ngay'){var w=ls('w')||15;h+='<div class="kgv-box">Mở <b>ngay khi bấm</b>. Cho vào làm trong vòng <select class="kgv-sel" id="kgW" style="width:auto;display:inline-block;min-height:38px">'+[5,10,15,20,30,45,60].map(function(x){return '<option value="'+x+'"'+(x==w?' selected':'')+'>'+(p+x)+' phút (làm bài + '+x+' phút vào muộn)</option>';}).join('')+'</select><br><small>Hết khoảng này nút tự khóa. Mỗi em luôn làm đủ '+p+' phút tính từ lúc em mở đề.</small></div>';}
  else{var td=vnNow().toISOString(),dd=td.slice(0,10);h+='<div class="ktg-fr"><label><b>Ngày</b><input type="date" id="kgD" value="'+(KG.hD||dd)+'"></label><label><b>Mở lúc</b><input type="time" id="kgM" value="'+(KG.hM||'07:00')+'"></label><label><b>Đóng lúc</b><input type="time" id="kgN" value="'+(KG.hN||'11:30')+'"></label></div>';}
  h+='<a class="btn pri ktg-go" id="kgGo" target="_blank" rel="noopener" href="#">'+(KG.che==='ngay'?'⚡ Giao ngay':'📤 Hẹn giờ giao bài')+'</a><a class="btn ktg-go" id="kgHuy" target="_blank" rel="noopener" href="#">⛔ Thu hồi / khóa bài này</a><p class="small muted" id="kgMsg"></p>'+
    '<div><b>Lịch giao gần đây</b>'+lichHtml()+'</div></div></section>';
  var C=CH();
  h+='<section class="card ktg-c"><h3>② Mở đề cho học sinh</h3>'+(C.mk==='khong'?'<div class="ktg-code" style="font-size:1.35em;letter-spacing:.02em">🔓 Không cần nhập mã</div><p>Đến giờ mở, các em chọn <b>đúng lớp, đúng tên</b> rồi bấm <b>Bắt đầu làm bài</b>. Trước giờ mở và sau giờ đóng, đề bị khóa. Mỗi em làm một lần; mỗi em được máy cấp ngẫu nhiên một mã đề. Khi cần, thầy vẫn nhập được mật khẩu giáo viên vào máy em để mở đề.</p>':'<div class="ktg-code" style="font-size:1.6em;letter-spacing:.04em">🔐 Mật khẩu giáo viên</div><p><b>Mã mở đề chính là mật khẩu giáo viên.</b> Đến giờ, học sinh chọn lớp, chọn tên; thầy đi tới từng máy, tự nhập mật khẩu vào ô ③ rồi bấm “Mở đề”. Mỗi em được máy cấp ngẫu nhiên một mã đề.</p>')+
    '<div class="ktg-btns"><button class="btn pri" id="kgXem">📖 Xem đề và đáp án</button><button class="btn" id="kgThu">👁️ Làm thử như học sinh</button></div></section></div>';
  /* ③ kết quả */
  var kq={},all=(KG.kq||[]).filter(function(r){return (b.ma||[]).indexOf(String(r[4]).replace(/^'/,''))>=0;});
  var lopsKQ={};all.forEach(function(r){lopsKQ[String(r[1]).replace(/^'/,'')]=1;});lc.forEach(function(l){lopsKQ[l]=1;});var tabs=Object.keys(lopsKQ).filter(function(l){return LOP[l];}).sort();
  if(!KG.lop||tabs.indexOf(KG.lop)<0)KG.lop=tabs[0]||'';
  var mine=all.filter(function(r){return String(r[1]).replace(/^'/,'')===KG.lop;});mine.forEach(function(r){kq[String(r[2])]=r;});
  var L=LOP[KG.lop]||[],nop=L.filter(function(x){return kq[String(x[0])];}).length;
  h+='<section class="card ktg-c"><h3>③ Kết quả từng em · '+e(b.ten)+'</h3>'+
   '<div class="ktg-btns" style="margin:0 0 8px"><button class="btn" id="kgKq">🔄 Lấy kết quả mới nhất</button><button class="btn pri" id="kgChua">🎓 Chữa bài trên lớp</button></div><p class="small muted" id="kgKqMsg">'+e(KG.kqMsg||'')+'</p>'+
   '<p class="small muted">'+(KG.kq?(KG.kqNguon==='sheet'?'Đọc trực tiếp bảng tính.':'Tự cập nhật mỗi giờ (mã hóa – chỉ thầy xem được)'+(KG.kqAt?', lần đưa lên gần nhất '+e(KG.kqAt.slice(11))+' '+e(KG.kqAt.slice(8,10)+'/'+KG.kqAt.slice(5,7)):'')+'.'):e(KG.kqErr||'Đang mở kết quả…'))+'</p>';
  if(tabs.length){h+='<div class="ktg-tabs">'+tabs.map(function(k){return '<button class="ktg-tab'+(k===KG.lop?' on':'')+'" data-kgl="'+e(k)+'">'+e(k)+'</button>';}).join('')+'</div>';
    h+='<p class="small"><b>Đã nộp: '+nop+'/'+L.length+'</b> em lớp '+e(KG.lop)+'</p>'+thongKe(mine);
    h+='<div class="ktg-tw"><table class="ktg-t"><thead><tr><th>STT</th><th>Họ và tên</th><th>Mã đề</th><th>Điểm</th><th>I</th><th>II</th><th>III</th><th>Thoát</th><th>Làm</th><th>Nộp lúc</th></tr></thead><tbody>'+L.map(function(x){var r=kq[String(x[0])];var c=function(i){return r?e(String(r[i]).replace(/^'/,'')):'';};
      return '<tr'+(r?' class="ok"':'')+'><td>'+x[0]+'</td><td class="l">'+e(x[1])+(r&&r[14]&&r[14]!=='Hợp lệ'?' <b style="color:#b42318">⚠ '+c(14)+'</b>':'')+(r&&r[12]&&r[12]!=='Học sinh nộp bài'?'<br><small style="color:#b42318">'+c(12)+'</small>':'')+'</td><td><b>'+(r?c(4):'–')+'</b></td><td>'+(r?'<b>'+c(5)+'</b>':'–')+'</td><td>'+c(6)+'</td><td>'+c(7)+'</td><td>'+c(8)+'</td><td>'+c(9)+'</td><td>'+c(10)+'</td><td>'+(r?e(String(r[11]).replace(/^'/,'').slice(11,16)):'')+'</td></tr>';}).join('')+'</tbody></table></div>';}
  else h+='<p class="small muted">Chọn lớp ở mục ① để xem danh sách.</p>';
  h+='</section>';
  h+=khoDeHtml(b);
  h+='<section class="card ktg-c"><details class="kgv-dt"><summary>Hai màn hình – phân biệt nhanh</summary><div class="ktg-g2" style="margin-top:8px"><div class="ktg-scr"><b>👩‍🎓 Màn hình HỌC SINH</b><ol><li>Nút “📝 KIỂM TRA TRÊN LỚP” ở trang đầu.</li><li>Chưa giao bài: hộp “Chờ giáo viên giao bài”.</li><li>Đã giao: hiện thông báo “Thầy cô đã giao bài” → chọn lớp → chọn tên → bấm Bắt đầu làm bài (giao kiểu “nhập mã” thì thầy cô nhập mã) → làm bài toàn màn hình.</li><li>Nộp (sau ít nhất 2/3 thời gian, hoặc tự nộp khi hết giờ / thoát 5 lần) → thấy điểm → bấm “Gửi điểm cho thầy cô” hoặc đưa QR cho thầy quét.</li></ol></div><div class="ktg-scr ktg-gv"><b>👨‍🏫 Màn hình GIÁO VIÊN (trang này)</b><ol><li>Vào: ô “Giáo viên bộ môn – Nguyễn Minh Trường” → nhập mật khẩu → Sổ điểm → “📝 Kiểm tra trên lớp”.</li><li>Giao ngay hoặc hẹn giờ; chọn thời gian làm bài.</li><li>Xem kết quả từng em; quản lí đề, ma trận, bảng đặc tả ở mục ④ Kho đề kiểm tra.</li></ol></div></div></details></section></div>';
  var sy=app.scrollTop;app.innerHTML=h;app.scrollTop=KG.keep?sy:0;KG.keep=0;lienKet();
}
function cfgHtml(){var c=CH();function ch(k,v,t){return '<button type="button" class="kgv-chip'+(c[k]===v?' on':'')+'" data-cfg="'+k+':'+v+'">'+t+'</button>';}
  return '<div class="kkd-cfg"><h4>⚙ Cấu hình giao đề</h4>'+
   '<div class="kgv-row"><b>Mở đề</b><div class="kgv-chips">'+ch('mk','khong','🔓 Không cần mã')+ch('mk','ma','🔐 Thầy nhập mã')+'</div></div>'+
   '<div class="kgv-row"><b>Nộp bài sớm nhất</b><div class="kgv-chips">'+ch('tt',67,'Sau 2/3 thời gian')+ch('tt',75,'Sau 3/4 thời gian')+'</div></div>'+
   '<div class="kgv-row"><b>Thoát màn hình</b><div class="kgv-chips">'+ch('th',3,'3 lần')+ch('th',5,'5 lần')+ch('th',7,'7 lần')+'</div><small>đến số lần này máy tự nộp bài</small></div>'+
   '<small>Luôn áp dụng: đúng giờ mở – đóng, đúng lớp được giao, chọn đúng tên, mỗi em làm một lần.</small></div>';}
function soGiao(id){return (window.ktxDsGiao?ktxDsGiao():[]).filter(function(g){return g.de===id;}).length;}
function khoDeHtml(b){var ds=KG.ds,du=ds.filter(function(x){return x.mt&&x.dt;}).length;
  function slot(x,sl,ten){var v=x[sl],ok=!!v;return '<div class="kkd-s '+(ok?'ok':'no')+'"><span>'+ten+'</span><em title="'+e(ok?v.ten:'')+'">'+(ok?'✓ '+e(v.ten||'Đã có'):'Chưa có')+'</em><div class="kkd-bb">'+(ok?'<button class="btn" data-xmt="'+sl+':'+e(x.id)+'">Xem</button>':'')+'<button class="btn'+(ok?'':' pri')+'" data-up="'+sl+':'+e(x.id)+'">'+(ok?'Thay':'＋ Tải lên')+'</button></div></div>';}
  var h='<section class="card ktg-c" id="kgKho"><div class="kkd-hd"><h3 style="margin:0">④ Kho đề kiểm tra · đề, ma trận, bảng đặc tả</h3><button class="btn pri" id="kgUp">＋ Tạo hồ sơ đề mới (Word)</button></div>'+
   '<p class="small muted">Mỗi hồ sơ gồm: <b>đề</b> (Word – Equation/MathType, đáp án đúng <b>gạch chân hoặc tô đỏ</b>; trang tự trộn mã đề và <b>mã hóa bằng mật khẩu giáo viên</b>), <b>ma trận</b> và <b>bảng đặc tả</b> (Word, Excel hoặc PDF), <b>lời giải</b> (mục “Lời giải” trong tệp Word). Hồ sơ lưu trên trang, mở được ở mọi máy của thầy.</p>'+
   '<div class="kkd-sum"><div><b>'+ds.length+'</b>hồ sơ đề</div><div><b>'+du+'/'+ds.length+'</b>đủ ma trận + đặc tả</div><div><b>'+ds.filter(function(x){return x.lg;}).length+'</b>có lời giải</div><div><b>'+(window.ktxDsGiao?ktxDsGiao().length:0)+'</b>lần giao gần đây</div></div>';
  ds.forEach(function(x){var n=soGiao(x.id);
    h+='<div class="kkd-card'+(x.id===b.id?' on':'')+'"><div class="kkd-t"><b>'+e(x.ten)+'</b><small>'+e(x.mon||'Toán')+' · '+(x.phut||45)+' phút · '+soCau(x)+' câu · '+(x.ma||[]).length+' mã đề'+(x.goc?' · đề có sẵn':(x.at?' · tải lên '+e(String(x.at).slice(0,10)):''))+(n?' · đã giao '+n+' lần':'')+'</small></div>'+
     '<div class="kkd-slots"><div class="kkd-s ok"><span>📝 Đề</span><em>✓ '+(x.ma||[]).length+' mã: '+e((x.ma||[]).join(', '))+'</em><div class="kkd-bb"><button class="btn" data-xde="'+e(x.id)+'">Xem đề + đáp án</button></div></div>'+slot(x,'mt','📊 Ma trận')+slot(x,'dt','📋 Bảng đặc tả')+
     '<div class="kkd-s '+(x.lg?'ok':'no')+'"><span>📖 Lời giải</span><em>'+(x.lg?'✓ Có lời giải chi tiết':'Chưa có')+'</em>'+(x.lg?'':'<small class="muted">Thêm mục “Lời giải” vào tệp Word rồi tải lại đề.</small>')+'</div></div>'+
     '<div class="kkd-act">'+(x.id===b.id?'<span class="kgv-tag kgv-mo" style="align-self:center">ĐANG CHỌN ĐỂ GIAO</span>':'<button class="btn pri" data-chon="'+e(x.id)+'">✔ Chọn để giao</button>')+'<button class="btn" data-thu="'+e(x.id)+'">👁️ Làm thử như học sinh</button><button class="btn" data-giao="'+e(x.id)+'">📤 Giao đề này</button></div></div>';});
  return h+(KG.mtXem?'<div id="kgMtV">'+KG.mtXem+'</div>':'')+'</section>';}
function veLai(){if(KG.mo){KG.keep=1;ve();}}
function maTranHtml(x,j,sl){var dt=sl==='dt',h='<div class="kgv-box" style="margin-top:10px"><div class="kkd-hd"><b>'+(dt?'📋 Bảng đặc tả':'📊 Ma trận')+' – '+e(x.ten)+'</b><button class="btn" data-dongmt="1">✕ Đóng</button></div>';
  var lv=dt?null:x.lvs;if(lv){var M=['NB','TH','VD','VDC','?'],P=[['mcq','Phần I – Nhiều lựa chọn'],['tf','Phần II – Đúng/sai'],['sa','Phần III – Trả lời ngắn']];
    h+='<div class="kgv-mt"><table><tr><th>Phần</th>'+M.map(function(m){return '<th>'+(m==='?'?'Chưa ghi mức':m)+'</th>';}).join('')+'<th>Số câu</th><th>Điểm</th></tr>'+P.filter(function(pp){return (x.so||{})[pp[0]];}).map(function(pp){var r=lv[pp[0]]||{};return '<tr><td>'+pp[1]+'</td>'+M.map(function(m){return '<td style="text-align:center">'+(r[m]||'')+'</td>';}).join('')+'<td style="text-align:center"><b>'+x.so[pp[0]]+'</b></td><td style="text-align:center">'+String(Math.round(x.so[pp[0]]*((x.dm||{})[pp[0]]||0)*100)/100).replace('.',',')+'</td></tr>';}).join('')+'</table></div><small>Thống kê tự động từ đề (mức độ lấy theo nhãn (NB)/(TH)/(VD)/(VDC) đầu câu).</small>';}
  else if(x.goc&&!dt&&!(j&&(j.tables||j.pdf)))h+='<p>Đề có sẵn: Phần I 6 câu (3 điểm), Phần II 2 câu (4 điểm), Phần III 3 câu (3 điểm). Ma trận theo ma trận Tổ Toán CK I.</p>';
  if(j&&j.pdf)h+='<p><a class="btn" href="'+(window.HT_BLOB?window.HT_BLOB(j.pdf,1):'/_blob/'+encodeURIComponent(j.pdf))+'" target="_blank" rel="noopener">📄 Mở '+(dt?'bảng đặc tả':'ma trận')+' (PDF)</a></p>';
  if(!j&&!lv&&!(x.goc&&!dt))h+='<p class="small muted">Chưa có tệp. Thầy bấm “＋ Tải lên”.</p>';
  if(j&&j.tables)j.tables.forEach(function(t,ti){h+='<div class="kgv-mt">'+(j.sheets&&j.sheets[ti]?'<b>'+e(j.sheets[ti])+'</b>':'')+'<table>'+t.map(function(r,ri){return '<tr>'+r.map(function(c){var cs=Array.isArray(c)?c[1]:1,tx=Array.isArray(c)?c[0]:c;return '<'+(ri===0?'th':'td')+(cs>1?' colspan="'+(+cs)+'"':'')+'>'+e(tx)+'</'+(ri===0?'th':'td')+'>';}).join('')+'</tr>';}).join('')+'</table></div>';});
  h+='<div class="ktg-btns"><button class="btn" data-up="'+(dt?'dt':'mt')+':'+e(x.id)+'">📎 '+(x[dt?'dt':'mt']?'Thay':'Tải lên')+' tệp '+(dt?'bảng đặc tả':'ma trận')+' (Word/Excel/PDF)</button></div>';
  return h+'</div>';}
function xemMaTran(id,sl){sl=sl||'mt';var x=baiTheoId(id);if(!x)return;KG.mtXem='<p class="small muted">Đang mở…</p>';veLai();
  var p=x[sl]&&x[sl].id?docHeader(x[sl].id).catch(function(){return null;}):Promise.resolve(null);
  p.then(function(j){KG.mtXem=maTranHtml(x,j,sl);veLai();var v=document.getElementById('kgMtV');if(v)v.scrollIntoView({block:'nearest'});});}
function napKW(cb){napJS('kt/dewd.js?v=5',function(){return !!window.KW;}).then(cb,function(){alert('Chưa tải được phần đọc đề Word – kiểm tra mạng rồi bấm lại.');});}
function gan(){var app=document.getElementById('ktg-o');
  app.onchange=function(ev){var t=ev.target;
    if(t.id==='kgB'){KG.bai=baiTheoId(t.value)||GOC;KG.phut=0;ls('chon',KG.bai.id);KG.keep=1;return ve();}
    if(t.classList.contains('kgL')){ls('lop',[].map.call(document.querySelectorAll('.kgL:checked'),function(x){return x.value;}));KG.keep=1;return ve();}
    if(t.id==='kgP'){var v=parseInt(t.value,10);if(v>=5&&v<=180){KG.phut=v;KG.keep=1;return ve();}}
    if(t.id==='kgW'){ls('w',parseInt(t.value,10));}
    if(t.id==='kgD')KG.hD=t.value;if(t.id==='kgM')KG.hM=t.value;if(t.id==='kgN')KG.hN=t.value;lienKet();};
  app.oninput=function(ev){if(/^kg[DMN]$/.test(ev.target.id))lienKet();};
  app.onclick=function(ev){var a2=ev.target.closest('a.ktg-go');if(a2){if(!a2.getAttribute('href')||a2.getAttribute('href')==='#'||a2.classList.contains('ktg-dis')){ev.preventDefault();return;}var huy=a2.id==='kgHuy';setTimeout(lienKet,400);banLich(huy);return;}
    var b=ev.target.closest('button');if(!b)return;
    if(b.id==='kgBack'){dung();app.remove();document.documentElement.style.overflow='';return;}
    if(b.dataset.ph){KG.phut=+b.dataset.ph;KG.keep=1;return ve();}
    if(b.dataset.che){KG.che=b.dataset.che;KG.keep=1;return ve();}
    if(b.dataset.kgl){KG.lop=b.dataset.kgl;KG.keep=1;return ve();}
    if(b.dataset.chon){KG.bai=baiTheoId(b.dataset.chon)||GOC;KG.phut=0;ls('chon',KG.bai.id);KG.mtXem='';KG.keep=1;return ve();}
    if(b.dataset.mt)return xemMaTran(b.dataset.mt);
    if(b.dataset.cfg){var q=b.dataset.cfg.split(':'),v=q[0]==='mk'?q[1]:+q[1];datCH(q[0],v);KG.keep=1;return ve();}
    if(b.dataset.xmt){var q2=b.dataset.xmt.split(':');return xemMaTran(q2.slice(1).join(':'),q2[0]);}
    if(b.dataset.dongmt){KG.mtXem='';KG.keep=1;return ve();}
    if(b.dataset.up){var q3=b.dataset.up.split(':'),sl=q3[0],x=baiTheoId(q3.slice(1).join(':'));if(!x)return;return napKW(function(){window.KW.maTran(x,function(mt){x[sl]=mt;luuDs();KG.keep=1;xemMaTran(x.id,sl);},sl);});}
    if(b.dataset.xde||b.dataset.thu){var bx=baiTheoId(b.dataset.xde||b.dataset.thu)||GOC;window.ktxPackXem=bx.pk||'';return napKT(function(){if(b.dataset.xde)window.KTX.xem(MAXEM);else window.KTX.thu();});}
    if(b.dataset.giao){KG.bai=baiTheoId(b.dataset.giao)||GOC;KG.phut=0;ls('chon',KG.bai.id);KG.mtXem='';ve();var app2=document.getElementById('ktg-o'),g1=document.getElementById('kgB');if(app2&&g1){var r=g1.getBoundingClientRect();app2.scrollTop+=r.top-80;}return;}
    if(b.id==='kgKq')return lamMoiKQ();
    if(b.id==='kgChua'){var bc=KG.bai||GOC;return napJS('kt/chua.js?v=3',function(){return !!window.KCH;}).then(function(){window.KCH.mo({bai:bc,rows:KG.kq||[],pw:MAXEM,lop:KG.lop,vkt:VKT});},function(){alert('Chưa tải được phần Chữa bài – kiểm tra mạng rồi bấm lại.');});}
    if(b.id==='kgUp')return napKW(function(){window.KW.mo({tranhMa:[].concat.apply([],KG.ds.map(function(x){return x.ma||[];})),xong:function(hd){themDe(hd);KG.bai=baiTheoId(hd.id);ls('chon',hd.id);KG.mtXem='';ve();}});});
    if(b.id==='kgXem'||b.id==='kgThu'){var bb=KG.bai||GOC;window.ktxPackXem=bb.pk||'';return napKT(function(){if(b.id==='kgXem')window.KTX.xem(MAXEM);else window.KTX.thu();});}
  };}
var tk=null;
function dung(){KG.stops.forEach(function(f){try{f();}catch(x){}});KG.stops=[];KG.mo=false;window.ktgOn=false;if(tk){clearInterval(tk);tk=null;}window.ktxPackXem='';MAXEM='';}
window.KGV={mo:function(){dung();KG.mo=true;window.ktgOn=true;napDs();chonMacDinh();ve();gan();
  tk=setInterval(function(){if(!KG.mo)return;if(KG.che==='ngay')lienKet();},20000);
  if(window.gvGiai&&window.KTX_MAB)gvGiai(window.KTX_MAB).then(function(c){MAXEM=c;}).catch(function(){});
  KG.kqErr='';napKQ();docSheet();}};
})();
