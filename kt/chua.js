/* kt/chua.js – Chữa bài trên lớp (chỉ màn hình giáo viên, sau khi nhập mật khẩu) – 28/12/2026
   Chiếu từng câu của bài kiểm tra trên lớp: đề → kết quả lớp (tỉ lệ chọn từng phương án) → đáp án.
   Dữ liệu: gói đề (giải mã bằng mật khẩu GV) + kết quả từng em (cột bài làm trong tab "Kiểm tra trên máy"). */
(function(){
if(window.KCH)return;
function e(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function b64(s){var b=atob(s),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a;}
function giai(pack,pw){var en=new TextEncoder();return crypto.subtle.importKey('raw',en.encode(pw),'PBKDF2',false,['deriveKey']).then(function(k){return crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(pack.salt),iterations:pack.it,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['decrypt']);}).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:b64(pack.iv)},k,b64(pack.ct));}).then(function(buf){var P=JSON.parse(new TextDecoder().decode(buf));if(P.img&&P.img.length)P.de=JSON.parse(JSON.stringify(P.de).replace(/kimg:(\d+)/g,function(m,i){return P.img[+i]||'';}));return P;});}
function napPack(bai,vkt){if(bai.pk)return fetch(window.HT_BLOB?window.HT_BLOB(bai.pk):'/_blob/'+encodeURIComponent(bai.pk),{cache:'force-cache'}).then(function(r){if(!r.ok)throw new Error('Không tải được gói đề.');return r.json();});
  return fetch('kt/kiemtra.js?v='+(vkt||'17'),{cache:'force-cache'}).then(function(r){return r.text();}).then(function(t){var m=/var PACK0=(\{[\s\S]*?\}),PACK=PACK0;/.exec(t);if(!m)throw new Error('Không đọc được đề có sẵn.');return JSON.parse(m[1]);});}
function napLG(bai,pack,pw){var u=bai.pk?(pack.lg?(window.HT_BLOB?window.HT_BLOB(pack.lg):'/_blob/'+encodeURIComponent(pack.lg)):null):'kt/loigiai.json?v=1';if(!u)return Promise.resolve(null);
  return fetch(u,{cache:'force-cache'}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){return giai(j,pw);}).catch(function(){return null;});}
function solOf(g){var L=S.L;if(!L)return null;if(L.sol&&Array.isArray(L.sol)){var x=(L.sol[g.mi]||{})[g.k];return x?x[g.i]:null;}if(L.so){var y=(L.so[g.k]||[])[g.o];return y?(typeof y==='string'?{h:y}:y):null;}return null;}
function c(x){return String(x==null?'':x).replace(/^'/,'').trim();}
function so(x){var v=parseFloat(String(x).replace(/\s/g,'').replace(',','.'));return isNaN(v)?null:v;}
function vn(x,k){return (Math.round(x*Math.pow(10,k||0))/Math.pow(10,k||0)).toString().replace('.',',');}
var TEN={mcq:'Phần I · Nhiều lựa chọn',tf:'Phần II · Đúng/sai',sa:'Phần III · Trả lời ngắn'};
/* ---- dựng nhóm câu gốc + thống kê ---- */
function dung(P,rows,lop){var G=[],idx={},ma={};P.de.forEach(function(d,mi){ma[String(d.ma)]=mi;});
  P.de.forEach(function(d,mi){['mcq','tf','sa'].forEach(function(k){(d[k]||[]).forEach(function(q,i){var gid=q.o!=null?k+':'+q.o:d.ma+':'+k+':'+i;var g=idx[gid];
    if(!g){g={id:gid,k:k,o:q.o!=null?q.o:i,ma:q.o!=null?null:d.ma,mi:mi,i:i,n:0,dung:0,ch:[0,0,0,0,0],it:[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],itD:[0,0,0,0],sa:{},key:null};idx[gid]=g;G.push(g);}
    if(q.o!=null&&mi<g.mi){g.mi=mi;g.i=i;}});});});
  G.forEach(function(g){var q=P.de[g.mi][g.k][g.i],K=P.keys[g.mi][g.k][g.i];g.q=q;g.key=g.k==='mcq'?(q.ord?q.ord[K]:K):K;});
  var seen={},R=[];rows.forEach(function(r){if(c(r[14])&&c(r[14])!=='Hợp lệ')return;var l=c(r[1]);if(lop&&l!==lop)return;var m=c(r[4]);if(ma[m]===undefined)return;seen[l+'|'+c(r[2])+'|'+m]=r;});
  Object.keys(seen).forEach(function(k){R.push(seen[k]);});
  R.forEach(function(r){var mi=ma[c(r[4])],d=P.de[mi],K=P.keys[mi],s=c(r[13]);if(!s)return;var p=s.split('/'),pm=p[0]||'',pt=(p[1]||'').split('.'),ps=(p.slice(2).join('/')||'').split(';');
    (d.mcq||[]).forEach(function(q,i){var g=idx[q.o!=null?'mcq:'+q.o:d.ma+':mcq:'+i];var ch='ABCD'.indexOf(pm[i]);g.n++;var orig=ch<0?4:(q.ord?q.ord[ch]:ch);g.ch[orig]++;if(ch>=0&&ch===K.mcq[i])g.dung++;});
    (d.tf||[]).forEach(function(q,i){var g=idx[q.o!=null?'tf:'+q.o:d.ma+':tf:'+i];var a=pt[i]||'',ok=0;g.n++;for(var j=0;j<4;j++){var v=a[j];var t=v==='D'?0:v==='S'?1:2;g.it[j][t]++;if(v===K.tf[i][j]){g.itD[j]++;ok++;}}if(ok===4)g.dung++;});
    (d.sa||[]).forEach(function(q,i){var g=idx[q.o!=null?'sa:'+q.o:d.ma+':sa:'+i];var a=String(ps[i]||'').trim(),x=so(a),y=so(K.sa[i]);g.n++;var key=a===''?'(bỏ trống)':(x!=null?vn(x,4):a);g.sa[key]=(g.sa[key]||0)+1;if(x!=null&&y!=null&&Math.abs(x-y)<1e-9)g.dung++;});});
  G.forEach(function(g,j){g.stt=j+1;g.tl=g.n?g.dung/g.n:null;if(g.k==='tf')g.tlY=g.n?g.itD.reduce(function(a,b){return a+b;},0)/(4*g.n):null;});
  return {G:G,R:R};}
/* ---- giao diện ---- */
var css='#kch-o{position:fixed;inset:0;z-index:9300;overflow:auto;background:#f5ecdc;font-family:"Be Vietnam Pro","Segoe UI",Roboto,Arial,sans-serif;color:#2b2118;font-size:16px;line-height:1.55}'+
'.kch-top{position:sticky;top:0;z-index:3;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 14px;background:linear-gradient(135deg,#9b2448,#6e1736);color:#fde7a6;box-shadow:0 3px 0 #d9b25c}.kch-top b{flex:1;min-width:180px}.kch-x{border:2px solid #fde7a6;background:transparent;color:#fde7a6;border-radius:12px;padding:6px 12px;font:inherit;font-weight:800;cursor:pointer}.kch-top select{min-height:38px;border-radius:10px;border:2px solid #fde7a6;background:#fffaf0;color:#6e1736;font:inherit;font-weight:800;padding:2px 8px}'+
'.kch-w{max-width:1100px;margin:0 auto;padding:14px}.kch-c{background:#fffcf5;border:1px solid #ecd9ae;border-radius:18px;box-shadow:0 4px 0 #e6cf9c;padding:14px 16px;margin-bottom:14px}.kch-c h3{margin:0 0 8px;color:#7d1d3f}'+
'.kch-st{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}.kch-st div{background:#fffaf0;border:1px solid #ecd9ae;border-radius:12px;padding:8px;text-align:center;font-weight:700}.kch-st b{display:block;font-size:1.45em;color:#7d1d3f}'+
'.kch-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.kch-t{border:0;border-radius:14px;padding:10px;text-align:left;font:inherit;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.18);color:#2b2118}.kch-t b{display:block;font-size:.85em}.kch-t big{display:block;font-size:1.5em;font-weight:900}.kch-t small{font-size:.8em;font-weight:700;opacity:.85}.kch-t:active{transform:translateY(3px);box-shadow:0 1px 0 rgba(0,0,0,.18)}'+
'.kch-r{background:#fde2e1}.kch-y{background:#fdf0c8}.kch-gr{background:#dcf5e6}.kch-n{background:#eee8dc}'+
'.kch-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 10px}.kch-b{border:0;border-radius:12px;min-height:42px;padding:6px 14px;font:inherit;font-weight:900;cursor:pointer;background:#fffaf0;color:#7d1d3f;box-shadow:0 0 0 2px #d9b25c inset,0 3px 0 #b8862b}.kch-b.pri{background:linear-gradient(180deg,#a8284f,#6e1736);color:#fde7a6;box-shadow:0 3px 0 #4a0f24}.kch-b.on{background:#7d1d3f;color:#fde7a6}'+
/* chế độ chiếu */
'#kch-p{position:fixed;inset:0;z-index:9400;background:#fffcf5;display:flex;flex-direction:column;font-family:"Be Vietnam Pro","Segoe UI",Roboto,Arial,sans-serif;color:#2b2118}'+
'.kch-pt{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px 14px;background:linear-gradient(135deg,#9b2448,#6e1736);color:#fde7a6}.kch-pt b{flex:1;min-width:160px}.kch-pt .kch-b{min-height:38px;padding:4px 12px}'+
'.kch-pb{flex:1;overflow:auto;padding:clamp(12px,2.5vw,36px) clamp(14px,4vw,64px);font-size:var(--kz,clamp(18px,2.3vw,34px));line-height:1.5}'+
'.kch-pb .katex{font-size:1.05em}.kch-pb img{max-width:min(100%,900px);height:auto;display:block;margin:10px auto}.kch-pb table{border-collapse:collapse;margin:8px 0}.kch-pb td,.kch-pb th{border:1px solid #c9b48a;padding:4px 10px}'+
'.kch-qh{font-size:.6em;font-weight:900;color:#b45309;letter-spacing:.04em;margin-bottom:6px}.kch-op{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:.4em;margin-top:.5em}'+
'.kch-o{position:relative;border:3px solid #ecd9ae;border-radius:16px;padding:.35em .6em .35em 2.2em;background:#fff;overflow:hidden}.kch-o>i{position:absolute;left:.5em;top:.35em;font-style:normal;font-weight:900;color:#7d1d3f}.kch-o .bar{position:absolute;left:0;bottom:0;height:.35em;background:#c08a2e;transition:width .4s}.kch-o .pc{float:right;font-weight:900;font-size:.75em;color:#7d1d3f;margin-left:.5em}'+
'.kch-o.ok{border-color:#15803d;background:#ecfdf3}.kch-o.ok .bar{background:#15803d}.kch-o.ok>i{color:#15803d}'+
'.kch-it{display:grid;grid-template-columns:auto 1fr auto;gap:.5em;align-items:start;padding:.3em 0;border-bottom:2px dashed #ecd9ae}.kch-it>b{color:#7d1d3f}.kch-ds{font-size:.7em;font-weight:900;white-space:nowrap}.kch-ds .d{color:#15803d}.kch-ds .s{color:#b42318}'+
'.kch-kq{margin-top:.6em;font-size:.75em;background:#fffaf0;border:2px solid #ecd9ae;border-radius:14px;padding:.5em .8em}.kch-sa{display:flex;flex-wrap:wrap;gap:.4em;margin-top:.3em}.kch-sa span{border-radius:10px;padding:.15em .5em;background:#f3ead6;font-weight:800}.kch-sa span.ok{background:#dcf5e6;color:#15803d}'+
'.kch-ans{margin-top:.6em;font-size:.8em;font-weight:900;color:#15803d}.kch-pf{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:8px 14px;border-top:2px solid #ecd9ae;background:#fffaf0}.kch-pf .kch-b{min-height:48px;font-size:1.05em}'+
'.kch-dots{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;flex:1}.kch-dots button{width:30px;height:30px;border-radius:50%;border:0;font:inherit;font-size:.75em;font-weight:900;cursor:pointer}.kch-dots button.on{outline:3px solid #7d1d3f}'+
'.kch-gm{margin-top:.6em;font-size:.7em;background:#eef4ff;border-left:6px solid #1c57c4;border-radius:12px;padding:.5em .8em}'+
'.kch-lg{margin-top:.8em;border:3px solid #d9b25c;border-radius:18px;background:#fffdf7;overflow:hidden;box-shadow:0 5px 0 #e6cf9c}.kch-lgh{display:flex;flex-wrap:wrap;gap:.4em .8em;align-items:center;background:linear-gradient(135deg,#9b2448,#6e1736);color:#fde7a6;font-weight:900;font-size:.62em;letter-spacing:.04em;padding:.5em .9em}.kch-lgh span{background:rgba(255,255,255,.15);border-radius:999px;padding:.1em .7em;letter-spacing:0;font-weight:800}.kch-lgb{padding:.5em .9em;font-size:.85em}.kch-lgb p{margin:.3em 0}.kch-lgf{border-top:2px dashed #ecd9ae;padding:.4em .9em;font-size:.6em;color:#5b4a2a}'+
'#kch-o .kch-top select{width:auto!important;flex:0 0 auto;max-width:48%}'+
'@media (max-width:600px){.kch-pf .kch-dots{display:none}.kch-pt b{flex-basis:100%;font-size:.85em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kch-pt .kch-b{min-height:34px;padding:2px 10px;font-size:.85em}.kch-top b{flex-basis:100%}}';
var S=null;
function lopsOf(rows){var o={};rows.forEach(function(r){var l=c(r[1]);if(l)o[l]=1;});return Object.keys(o).sort();}
function mau(t){return t==null?'kch-n':t<0.4?'kch-r':t<0.7?'kch-y':'kch-gr';}
function pct(n,d){return d?Math.round(100*n/d)+'%':'–';}
function nhan(g){return (g.ma?'Mã '+g.ma+' · ':'')+'Câu '+({mcq:'I',tf:'II',sa:'III'})[g.k]+'.'+(g.o+1);}
function tq(){var o=document.getElementById('kch-o');if(!o){o=document.createElement('div');o.id='kch-o';document.body.appendChild(o);}
  if(!document.getElementById('kch-css')){var st=document.createElement('style');st.id='kch-css';st.textContent=css;document.head.appendChild(st);}
  var D=dung(S.P,S.rows,S.lop);S.D=D;var G=D.G.slice();if(S.sx)G.sort(function(a,b){return (a.tl==null?2:a.tl)-(b.tl==null?2:b.tl);});
  var tb=D.R.length?D.R.reduce(function(a,r){return a+(so(c(r[5]))||0);},0)/D.R.length:null,kho=D.G.filter(function(g){return g.tl!=null&&g.tl<0.4;}).length;
  var h='<div class="kch-top"><b>🎓 Chữa bài trên lớp · '+e(S.bai.ten)+'</b><select id="kchL"><option value="">Tất cả lớp</option>'+lopsOf(S.rows).map(function(l){return '<option'+(l===S.lop?' selected':'')+'>'+e(l)+'</option>';}).join('')+'</select><button class="kch-x" data-a="x">✕ Đóng</button></div><div class="kch-w">';
  h+='<section class="kch-c"><div class="kch-st"><div><b>'+D.R.length+'</b>bài đã nộp</div><div><b>'+(tb==null?'–':vn(tb,2))+'</b>điểm TB</div><div><b>'+D.G.length+'</b>câu '+(D.G[0]&&D.G[0].ma?'(theo từng mã)':'')+'</div><div><b>'+kho+'</b>câu dưới 40% đúng</div></div>'+
    (D.R.length?'':'<p style="margin:8px 0 0;color:#8a6a2a;font-weight:700">Chưa có bài nộp của '+(S.lop?'lớp '+e(S.lop):'các lớp')+' – vẫn chiếu được đề và đáp án; kết quả lớp hiện khi có bài.</p>')+'</section>';
  h+='<section class="kch-c"><h3>Bản đồ câu khó</h3><div class="kch-tools"><button class="kch-b pri" data-p="0">▶ Chiếu từ câu đầu</button><button class="kch-b'+(S.sx?' on':'')+'" data-a="sx">'+(S.sx?'✓ ':'')+'Sắp theo câu khó trước</button><span style="font-size:.85em;font-weight:700">🟥 dưới 40% · 🟨 40–69% · 🟩 từ 70% đúng</span></div>'+
    '<div class="kch-g">'+G.map(function(g){var j=D.G.indexOf(g);return '<button class="kch-t '+mau(g.tl)+'" data-p="'+j+'"><b>'+e(nhan(g))+'</b><big>'+(g.tl==null?'–':Math.round(g.tl*100)+'%')+'</big><small>'+(g.n?g.dung+'/'+g.n+' em đúng'+(g.k==='tf'?' cả 4 ý':''):'chưa có bài')+'</small></button>';}).join('')+'</div>'+
    (S.L?'':'<p style="font-size:.85em;margin:6px 0 0;color:#8a6a2a">Đề này chưa có lời giải chi tiết đi kèm.</p>')+'<p style="font-size:.85em;margin:10px 0 0">Bấm một ô để chiếu câu đó. Khi chiếu: <b>→ / ←</b> chuyển câu, <b>Space</b> lần lượt hiện kết quả lớp → đáp án → lời giải chi tiết, <b>F</b> toàn màn hình, <b>Esc</b> thoát.</p></section></div>';
  o.innerHTML=h;}
function qHtml(g){var q=g.q,P=S.P,h='<div class="kch-qh">'+e(TEN[g.k])+' · '+e(nhan(g).toUpperCase())+(S.lop?' · LỚP '+e(S.lop):'')+'</div><div>'+q.stem+'</div>',kq=S.b>=1&&g.n,da=S.b>=2;
  if(g.k==='mcq'){var ord=q.ord;h+='<div class="kch-op">'+[0,1,2,3].map(function(orig){var j=ord?ord.indexOf(orig):orig;var n=g.ch[orig],ok=da&&orig===g.key;return '<div class="kch-o'+(ok?' ok':'')+'"><i>'+'ABCD'[orig]+'.</i>'+(kq?'<span class="pc">'+pct(n,g.n)+'</span>':'')+'<span>'+q.opts[j]+'</span>'+(kq?'<span class="bar" style="width:'+(g.n?100*n/g.n:0)+'%"></span>':'')+'</div>';}).join('')+'</div>';
    if(kq&&g.ch[4])h+='<div class="kch-kq">Bỏ trống: '+g.ch[4]+' em</div>';}
  if(g.k==='tf'){h+=q.items.map(function(it,j){var dk=g.key[j];return '<div class="kch-it"><b>'+'abcd'[j]+')</b><div>'+it+'</div><div class="kch-ds">'+(kq?'<span class="d">Đ '+pct(g.it[j][0],g.n)+'</span> · <span class="s">S '+pct(g.it[j][1],g.n)+'</span>':'')+(da?'<br><span style="color:'+(dk==='D'?'#15803d':'#b42318')+'">→ '+(dk==='D'?'ĐÚNG':'SAI')+'</span>':'')+'</div></div>';}).join('');}
  if(g.k==='sa'&&kq){var a=Object.keys(g.sa).sort(function(x,y){return g.sa[y]-g.sa[x];}).slice(0,12),y=so(g.key);h+='<div class="kch-kq">Các em trả lời:<div class="kch-sa">'+a.map(function(k){var ok=da&&so(k)!=null&&y!=null&&Math.abs(so(k)-y)<1e-9;return '<span'+(ok?' class="ok"':'')+'>'+e(k)+' · '+g.sa[k]+'</span>';}).join('')+'</div></div>';}
  if(kq)h+='<div class="kch-kq"><b>'+g.dung+'/'+g.n+'</b> em đúng'+(g.k==='tf'?' cả 4 ý (trung bình mỗi ý '+pct(g.itD.reduce(function(s,v){return s+v;},0),4*g.n)+')':'')+' · '+pct(g.dung,g.n)+'</div>';
  if(da&&g.k==='mcq')h+='<div class="kch-ans">Đáp án: '+'ABCD'[g.key]+'</div>';
  if(da&&g.k==='sa')h+='<div class="kch-ans">Đáp án: '+e(g.key)+'</div>';
  if(da&&g.k==='mcq'&&g.n){var wr=-1,wn=0;[0,1,2,3].forEach(function(x){if(x!==g.key&&g.ch[x]>wn){wn=g.ch[x];wr=x;}});if(wr>=0&&wn/g.n>=0.2)h+='<div class="kch-gm">💬 <b>Câu hỏi gợi mở:</b> '+pct(wn,g.n)+' em chọn <b>'+'ABCD'[wr]+'</b>. Phương án này sai ở bước nào? Em đã nhầm điều gì?</div>';}
  if(da&&g.k==='tf'&&g.n){var wj=-1,wv=1;[0,1,2,3].forEach(function(j){var r=g.itD[j]/g.n;if(r<wv){wv=r;wj=j;}});if(wj>=0&&wv<0.6)h+='<div class="kch-gm">💬 <b>Câu hỏi gợi mở:</b> ý <b>'+'abcd'[wj]+')</b> chỉ '+pct(g.itD[wj],g.n)+' em đánh giá đúng. Cần kiểm tra điều kiện nào để kết luận ý này?</div>';}
  var so=solOf(g);
  if(S.b>=3){h+=so&&so.h?'<div class="kch-lg"><div class="kch-lgh">📖 LỜI GIẢI CHI TIẾT'+(so.dang?'<span>Dạng: '+e(so.dang)+'</span>':'')+(so.lv?'<span>Mức độ: '+e(so.lv)+'</span>':'')+'</div><div class="kch-lgb">'+so.h+'</div><div class="kch-lgf">✍️ <b>Ghi nhớ:</b> các em chép lại lời giải, đánh dấu bước mình làm sai và tự làm lại câu này.</div></div>':'<div class="kch-lg"><div class="kch-lgh">📖 LỜI GIẢI CHI TIẾT</div><div class="kch-lgb" style="color:#8a6a2a">Câu này chưa có lời giải trong tệp đề. Khi soạn đề Word, thầy ghi lời giải ngay sau câu, bắt đầu bằng dòng “Lời giải”.</div></div>';}
  if(S.b===0&&g.n)h+='<p style="font-size:.6em;color:#8a6a2a;margin-top:.8em">Bấm “Kết quả lớp” (hoặc Space) sau khi các em nêu đáp án của mình.</p>';
  return h;}
function chieu(){var D=S.D,g=D.G[S.j],p=document.getElementById('kch-p');if(!p){p=document.createElement('div');p.id='kch-p';document.body.appendChild(p);}
  var h='<div class="kch-pt"><b>Câu '+(S.j+1)+'/'+D.G.length+' · '+e(S.bai.ten)+'</b><button class="kch-b" data-z="-1">A−</button><button class="kch-b" data-z="1">A+</button><button class="kch-b" data-a="lg">📖 Lời giải</button><button class="kch-b" data-a="fs">⛶ Toàn màn hình</button><button class="kch-b" data-a="tq">▦ Bản đồ câu</button></div>'+
    '<div class="kch-pb" style="--kz:'+(S.z?S.z+'px':'')+'">'+qHtml(g)+'</div>'+
    '<div class="kch-pf"><button class="kch-b" data-a="lui"'+(S.j?'':' disabled')+'>← Câu trước</button><div class="kch-dots">'+D.G.map(function(x,i){return '<button class="'+mau(x.tl)+(i===S.j?' on':'')+'" data-p="'+i+'">'+(i+1)+'</button>';}).join('')+'</div>'+
    '<button class="kch-b'+(S.b<3?' pri':'')+'" data-a="buoc">'+(S.b===0&&g.n?'📊 Kết quả lớp':S.b<2?'✔ Đáp án':S.b<3?'📖 Lời giải chi tiết':'Câu sau →')+'</button></div>';
  p.innerHTML=h;}
function toi(){var g=S.D.G[S.j];if(S.b===0&&!g.n)S.b=1;if(S.b<3){S.b++;chieu();if(S.b===3){var l=document.querySelector('.kch-lg');if(l)l.scrollIntoView({behavior:'smooth',block:'start'});}return;}if(S.j<S.D.G.length-1){S.j++;S.b=0;chieu();}}
function dongP(){var p=document.getElementById('kch-p');if(p)p.remove();try{if(document.fullscreenElement)document.exitFullscreen();}catch(x){}tq();}
function dong(){var p=document.getElementById('kch-p');if(p)p.remove();var o=document.getElementById('kch-o');if(o)o.remove();S=null;}
document.addEventListener('click',function(ev){if(!S)return;var b=ev.target.closest&&ev.target.closest('button');if(!b||!(b.closest('#kch-o')||b.closest('#kch-p')))return;var d=b.dataset;
  if(d.a==='x')return dong();if(d.a==='sx'){S.sx=!S.sx;return tq();}
  if(d.p!==undefined){S.j=+d.p;S.b=0;return chieu();}
  if(d.a==='buoc')return toi();if(d.a==='lg'){S.b=3;chieu();var l=document.querySelector('.kch-lg');if(l)l.scrollIntoView({behavior:'smooth',block:'start'});return;}if(d.a==='lui'){if(S.j){S.j--;S.b=0;chieu();}return;}
  if(d.a==='tq')return dongP();
  if(d.a==='fs'){try{var p=document.getElementById('kch-p');if(document.fullscreenElement)document.exitFullscreen();else (p.requestFullscreen||p.webkitRequestFullscreen).call(p);}catch(x){}return;}
  if(d.z){var cur=S.z||parseFloat(getComputedStyle(document.querySelector('.kch-pb')).fontSize)||24;S.z=Math.max(14,Math.min(60,cur+(+d.z)*3));return chieu();}});
document.addEventListener('change',function(ev){if(S&&ev.target.id==='kchL'){S.lop=ev.target.value;tq();}});
document.addEventListener('keydown',function(ev){if(!S||!document.getElementById('kch-p'))return;var k=ev.key;
  if(k==='ArrowRight'||k===' '||k==='PageDown'){ev.preventDefault();if(k==='ArrowRight'&&S.b>=3||k==='PageDown'){if(S.j<S.D.G.length-1){S.j++;S.b=0;chieu();}}else toi();}
  else if(k==='ArrowLeft'||k==='PageUp'){ev.preventDefault();if(S.j){S.j--;S.b=0;chieu();}}
  else if(k==='Escape'){if(!document.fullscreenElement)dongP();}
  else if(k==='f'||k==='F'){var p=document.getElementById('kch-p');try{if(document.fullscreenElement)document.exitFullscreen();else (p.requestFullscreen||p.webkitRequestFullscreen).call(p);}catch(x){}}});
window.KCH={mo:function(o){var w=document.createElement('div');w.id='kch-o';w.innerHTML='<div style="padding:40px;text-align:center;font-weight:800;color:#7d1d3f">⏳ Đang mở đề và kết quả…</div>';var old=document.getElementById('kch-o');if(old)old.remove();document.body.appendChild(w);
  if(!document.getElementById('kch-css')){var st=document.createElement('style');st.id='kch-css';st.textContent=css;document.head.appendChild(st);}
  if(!o.pw){w.innerHTML='<div class="kch-w"><div class="kch-c">Thầy cần vào lại phần giáo viên (nhập mật khẩu) rồi mở Chữa bài.</div><button class="kch-b" data-a="x">Đóng</button></div>';S={};return;}
  var PK=null;napPack(o.bai,o.vkt).then(function(pk){PK=pk;return Promise.all([giai(pk,o.pw),napLG(o.bai,pk,o.pw)]);}).then(function(a){var P=a[0];var lop=o.lop||'';if(lop&&!dung(P,o.rows||[],lop).R.length)lop='';S={P:P,L:a[1],bai:o.bai,rows:o.rows||[],lop:lop,sx:false,j:0,b:0,z:0};tq();})
  .catch(function(x){w.innerHTML='<div class="kch-w"><div class="kch-c" style="color:#b42318;font-weight:800">Chưa mở được đề: '+e((x&&x.message)||'lỗi')+'</div><button class="kch-b" data-a="x">Đóng</button></div>';S={};});},
  _dung:dung};
})();
