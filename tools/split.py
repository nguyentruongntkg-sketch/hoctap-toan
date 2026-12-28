"""Tách index.html (bản GitHub) thành khung + tệp riêng cache lâu dài.
Nguồn: SRC (index đầy đủ). Kết quả: OUT/index.html + OUT/d/*.js|css (tên kèm ?v=hash)."""
import re,sys,os,hashlib,json
SRC,OUT=sys.argv[1],sys.argv[2]
s=open(SRC,encoding='utf8').read()
os.makedirs(OUT+'/d',exist_ok=True)
def h8(t): return hashlib.sha1(t.encode('utf8')).hexdigest()[:8]
def put(name,txt):
    open(OUT+'/d/'+name,'w',encoding='utf8').write(txt);return 'd/'+name+'?v='+h8(txt)
def block(start_pat,tag):
    i=s.index(start_pat);j=s.index('</'+tag+'>',i)+len(tag)+3;return i,j
rep=[]
# 1) KaTeX CSS (fonts)
i,j=block('<style>@font-face{font-display:block;font-family:KaTeX_AMS','style')
rep.append((i,j,'<link rel="stylesheet" href="%s">'%put('katex.css',s[i+7:j-8])))
# 2) static scripts kept in order, loaded blocking
for pat,name in [('<script>!function(e,t){"object"==typeof exports','katex.js'),
                 ("<script>/* Bộ sinh câu hỏi đổi số - Toán 10",'gen10.js'),
                 ("<script>/* Đề ôn tập theo ma trận kiểm tra cuối học kì I Toán 10",'mt10.js'),
                 ("<script>/* Bộ sinh câu hỏi đổi số - Toán 11",'gen11.js'),
                 ('<script>window.MH={','mh.js')]:
    i,j=block(pat,'script');rep.append((i,j,'<script src="%s"></script>'%put(name,s[i+8:j-9])))
# 3) bank block -> bank10/11/12 + inline rest
i,j=block('<script>window.BANK=','script');blk=s[i+8:j-9]
a=blk.index(';window.BANK11=');b=blk.index(';window.BANK12=');c=blk.index(';window.LOP=')
parts={10:blk[:a]+';',11:blk[a+1:b]+';',12:blk[b+1:c]+';'}
rest=blk[c+1:]
cnt={};ver={}
for g,t in parts.items():
    v=t[t.index('=')+1:].rstrip().rstrip(';');cnt[g]=len(json.loads(v)['exams'])
    url=put('bank%d.js'%g,t);ver[g]=url
loader=('<script>'+rest+'</script>\n<script>/* Ngân hàng câu hỏi tách theo khối: chỉ nạp khối em đang học */\n'
 'window.BANKN=%s;window.BANKU=%s;\n'
 "(function(){var g=10;try{var o=JSON.parse(localStorage.getItem('ontap_toan10_cki_opt')||'null');if(o&&(o.g===11||o.g===12))g=o.g;}catch(e){}"
 "window.BANKREQ={};window.BANKREQ[g]=1;document.write('<script src=\"'+window.BANKU[g]+'\"><\\/script>');})();</script>")%(json.dumps(cnt),json.dumps(ver))
rep.append((i,j,loader))
for i,j,t in sorted(rep,reverse=True): s=s[:i]+t+s[j:]
# 4) engine patches
P=[("var DATA=window.BANK, GEN=window.GEN;\nvar BANKS={10:window.BANK,11:window.BANK11,12:window.BANK12};\nvar GRADES=[10,11,12].filter(function(g){return BANKS[g]&&BANKS[g].exams&&BANKS[g].exams.length;});\nvar IMGS={};GRADES.forEach(function(g){var m=BANKS[g].imgs||{};for(var k in m)IMGS[k]=m[k];});",
    "var DATA=window.BANK, GEN=window.GEN;\nvar BANKS={10:window.BANK,11:window.BANK11,12:window.BANK12};\nvar BANKN=window.BANKN||{};\nvar GRADES=[10,11,12].filter(function(g){return (BANKS[g]&&BANKS[g].exams&&BANKS[g].exams.length)||BANKN[g];});\nvar IMGS={};[10,11,12].forEach(function(g){var m=(BANKS[g]&&BANKS[g].imgs)||{};for(var k in m)IMGS[k]=m[k];});"),
   ("var POOL={mcq:[],tf:[],sa:[],es:[]};\nDATA.exams.forEach(function(e){e.items.forEach(function(it){if(it.t!=='es'||it.pts===1)POOL[it.t].push(it);});});",
    "var POOL={mcq:[],tf:[],sa:[],es:[]};\nfunction poolFill(){if(!DATA)return;['mcq','tf','sa','es'].forEach(function(k){POOL[k].length=0;});DATA.exams.forEach(function(e){e.items.forEach(function(it){if(it.t!=='es'||it.pts===1)POOL[it.t].push(it);});});}poolFill();"),
   ("return g===10?DATA.exams.length+MTN.length:BANKS[g].exams.length;}",
    "var nb=BANKS[g]?BANKS[g].exams.length:(BANKN[g]||0);return g===10?nb+MTN.length:nb;}"),
   ("function gvVao(){TEACH=true;window.ktxGV=true;try{hinhNap(10);hinhNap(11);hinhNap(12);}catch(_){}}",
    "function gvVao(){TEACH=true;window.ktxGV=true;try{hinhNap(10);hinhNap(11);hinhNap(12);bankNap(10);bankNap(11);bankNap(12);}catch(_){}}"),
]
for a,b in P:
    assert s.count(a)==1,a[:60]; s=s.replace(a,b)
lazy=r'''
/* ---------- nạp ngân hàng câu hỏi theo khối (tệp d/bankNN.js) ---------- */
var BANKCB={},BANKST={};
function bankOK(g){return !!BANKS[g];}
function bankDangKy(g){var b=g===10?window.BANK:window['BANK'+g];if(!b)return false;BANKS[g]=b;if(g===10){DATA=b;poolFill();}var m=b.imgs||{};for(var k in m)IMGS[k]=m[k];BIDX=null;return true;}
function bankChe(on,g){var e=document.getElementById('bnkWait');if(!on){if(e)e.remove();return;}if(e)return;e=document.createElement('div');e.id='bnkWait';e.setAttribute('role','status');e.innerHTML='<div class="bnkw"><span class="bnks"></span>Đang tải đề Toán '+g+'…</div>';document.body.appendChild(e);}
function bankNap(g,cb){g=+g;if(!g||[10,11,12].indexOf(g)<0){cb&&cb();return;}if(BANKS[g]||bankDangKy(g)){cb&&cb();return;}
  (BANKCB[g]=BANKCB[g]||[]).push(cb||function(){});if(BANKST[g]==='dang')return;BANKST[g]='dang';
  var tl=0;(function thu(){var sc=document.createElement('script');sc.src=(window.BANKU||{})[g]||('d/bank'+g+'.js');
   sc.onload=function(){BANKST[g]='';if(bankDangKy(g)){var L=BANKCB[g];BANKCB[g]=[];L.forEach(function(f){try{f();}catch(e){console.error(e);}});}};
   sc.onerror=function(){sc.remove();if(++tl<3)setTimeout(thu,1500*tl);else{BANKST[g]='';bankChe(false);var w=document.createElement('div');w.className='bnkw bnke';w.textContent='Chưa tải được đề Toán '+g+'. Em kiểm tra mạng rồi tải lại trang.';document.body.appendChild(w);setTimeout(function(){w.remove();},6000);}};
   document.head.appendChild(sc);})();}
function canBank(fn,gi,dflt){return function(){var a=arguments,self=this,g=+a[gi]||dflt();if(!g||BANKS[g]||bankDangKy(g))return fn.apply(self,a);bankChe(true,g);bankNap(g,function(){bankChe(false);fn.apply(self,a);});};}
(function(){var dOpt=function(){return optG(lsGet('opt',{}))||HG||10;},dHG=function(){return HG||10;};
 home=canBank(home,0,dOpt);mucHome=canBank(mucHome,0,dOpt);weekHome=canBank(weekHome,0,dOpt);stemHome=canBank(stemHome,0,dOpt);
 teacher=canBank(teacher,0,dHG);teacherWeek=canBank(teacherWeek,0,dHG);twAll=canBank(twAll,0,dHG);info=canBank(info,0,dHG);
 dashGo=canBank(dashGo,1,dOpt);goSec=canBank(goSec,1,dOpt);scores=canBank(scores,1,function(){return HG||10;});
 hocStart=canBank(hocStart,0,dOpt);
 var css=document.createElement('style');css.textContent='#bnkWait{position:fixed;inset:0;z-index:7000;display:flex;align-items:center;justify-content:center;background:rgba(255,250,240,.55)}.bnkw{display:flex;align-items:center;gap:10px;background:#fff;border:2px solid #e3c063;border-radius:14px;padding:12px 18px;font-weight:800;color:#8a1f42;box-shadow:0 5px 0 #c9971f,0 10px 24px rgba(0,0,0,.18)}.bnke{position:fixed;left:50%;bottom:80px;transform:translateX(-50%);z-index:7001;color:#7a1d1d}.bnks{width:18px;height:18px;border-radius:50%;border:3px solid #f0d58a;border-top-color:#8a1f42;animation:bnkr .8s linear infinite}@keyframes bnkr{to{transform:rotate(360deg)}}';document.head.appendChild(css);
 setTimeout(function(){var g=optG(lsGet('opt',{}))||10;bankNap(g);},50);
})();
'''
a="\nteacherInit();\ntry{if(HOT&&HOT.snapshot)"
assert s.count(a)==1; s=s.replace(a,lazy+a)
open(OUT+'/index.html','w',encoding='utf8').write(s)
print('index',len(s.encode('utf8'))//1024,'K; counts',cnt)
for f in sorted(os.listdir(OUT+'/d')): print(' d/'+f,os.path.getsize(OUT+'/d/'+f)//1024,'K')
