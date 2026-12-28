/* kt/dewd.js – Đưa đề kiểm tra Word (.docx) và ma trận lên trang (chỉ màn hình giáo viên) – 27/12/2026
   Đọc Word: Câu N., A. B. C. D., a) b) c) d), "Đáp án: ...", công thức Equation/MathType (Office Math) → LaTeX → KaTeX,
   ảnh PNG/JPG. Đáp án đúng: gạch chân hoặc tô đỏ (hoặc dòng "Chọn B" / "Đáp án: B"). Thầy cô sửa đáp án ngay trên bản xem trước.
   Trộn thành nhiều mã đề, mã hóa bằng mật khẩu giáo viên (PBKDF2 + AES-GCM), đưa lên bằng assets. */
(function(){
if(window.KW)return;
var JSZIP='https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',XLSX='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
var NW='http://schemas.openxmlformats.org/wordprocessingml/2006/main',NM='http://schemas.openxmlformats.org/officeDocument/2006/math',NR='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
function e(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function napJS(src,test){return new Promise(function(ok,no){if(test())return ok();var s=document.createElement('script');s.src=src;s.onload=function(){test()?ok():no(new Error('Không tải được thư viện'));};s.onerror=function(){s.remove();no(new Error('Không tải được thư viện đọc tệp (kiểm tra mạng).'));};document.head.appendChild(s);});}
function kids(n,ln,ns){var a=[];for(var c=n.firstChild;c;c=c.nextSibling)if(c.nodeType===1&&(!ln||c.localName===ln)&&(!ns||c.namespaceURI===ns))a.push(c);return a;}
function kid(n,ln){if(!n)return null;for(var c=n.firstChild;c;c=c.nextSibling)if(c.nodeType===1&&c.localName===ln)return c;return null;}
function attr(n,a){if(!n)return null;return n.getAttributeNS(NW,a)||n.getAttributeNS(NM,a)||n.getAttribute('w:'+a)||n.getAttribute('m:'+a)||n.getAttribute(a);}
function pv(n,pr,k){var p=kid(n,pr),x=p&&kid(p,k);return x?attr(x,'val'):null;}
/* ---------------- Office Math → LaTeX ---------------- */
var UM={'≤':'\\le ','≥':'\\ge ','≠':'\\ne ','±':'\\pm ','∓':'\\mp ','×':'\\times ','·':'\\cdot ','⋅':'\\cdot ','÷':'\\div ','∞':'\\infty ','∈':'\\in ','∉':'\\notin ','⊂':'\\subset ','⊃':'\\supset ','⊆':'\\subseteq ','⊇':'\\supseteq ','∪':'\\cup ','∩':'\\cap ','∅':'\\varnothing ','→':'\\to ','⇒':'\\Rightarrow ','⇔':'\\Leftrightarrow ','←':'\\leftarrow ','↔':'\\leftrightarrow ','∀':'\\forall ','∃':'\\exists ','α':'\\alpha ','β':'\\beta ','γ':'\\gamma ','δ':'\\delta ','Δ':'\\Delta ','∆':'\\Delta ','ε':'\\varepsilon ','θ':'\\theta ','λ':'\\lambda ','μ':'\\mu ','π':'\\pi ','ρ':'\\rho ','σ':'\\sigma ','Σ':'\\Sigma ','φ':'\\varphi ','ϕ':'\\varphi ','ω':'\\omega ','Ω':'\\Omega ','°':'^{\\circ}','∠':'\\angle ','⊥':'\\perp ','∥':'\\parallel ','//':'\\parallel ','≈':'\\approx ','≡':'\\equiv ','∼':'\\sim ','…':'\\ldots ','⋯':'\\cdots ','′':"'",'−':'-','ℝ':'\\mathbb{R}','ℕ':'\\mathbb{N}','ℤ':'\\mathbb{Z}','ℚ':'\\mathbb{Q}','∖':'\\setminus ','\u00a0':' ','∘':'\\circ ','△':'\\triangle ','⊄':'\\not\\subset ','≅':'\\cong ','∝':'\\propto ','√':'\\surd '};
var FN={sin:1,cos:1,tan:1,cot:1,log:1,ln:1,lg:1,exp:1,lim:1,max:1,min:1,arcsin:1,arccos:1,arctan:1,sinh:1,cosh:1};
function tt(s,eq){var o='';for(var i=0;i<s.length;i++){var c=s[i];
  if(UM[c]!==undefined)o+=UM[c];else if('{}%#_$'.indexOf(c)>=0)o+='\\'+c;else if(c==='&')o+=eq?'':'\\&';else if(c==='\\')o+='\\backslash ';else if(c==='^')o+='\\hat{}';else if(c==='~')o+='\\sim ';else{var cp=s.codePointAt(i);
    if(cp>=0x1D400&&cp<=0x1D7FF){var m=mathAlpha(cp);o+=m;i++;}else o+=c;}}
  return o.replace(/\b(arcsin|arccos|arctan|sinh|cosh|sin|cos|tan|cot|log|ln|lim|max|min)\b/g,'\\$1 ');}
function mathAlpha(cp){var b=[[0x1D400,'A'],[0x1D41A,'a'],[0x1D434,'A'],[0x1D44E,'a'],[0x1D468,'A'],[0x1D482,'a']];for(var i=b.length-1;i>=0;i--){var o=cp-b[i][0];if(o>=0&&o<26)return String.fromCharCode(b[i][1].charCodeAt(0)+o);}if(cp===0x1D6D1||cp===0x1D70B)return '\\pi ';return '';}
var DL={'(':'(',')':')','[':'[',']':']','{':'\\{','}':'\\}','|':'|','‖':'\\|','⟨':'\\langle','⟩':'\\rangle','⌊':'\\lfloor','⌋':'\\rfloor','⌈':'\\lceil','⌉':'\\rceil','':'.'};
function om(n,eq){if(!n)return '';var ln=n.localName,c,x;
  switch(ln){
  case 'r':var s='';kids(n).forEach(function(k){if(k.localName==='t')s+=k.textContent;else if(k.localName==='br')s+=' ';});return tt(s,eq);
  case 'f':var ty=pv(n,'fPr','type'),a=om(kid(n,'num'),eq),b=om(kid(n,'den'),eq);if(ty==='lin'||ty==='skw')return '{'+a+'}/{'+b+'}';if(ty==='noBar')return '\\genfrac{}{}{0pt}{}{'+a+'}{'+b+'}';return '\\dfrac{'+a+'}{'+b+'}';
  case 'sSup':return '{'+om(kid(n,'e'),eq)+'}^{'+om(kid(n,'sup'),eq)+'}';
  case 'sSub':return '{'+om(kid(n,'e'),eq)+'}_{'+om(kid(n,'sub'),eq)+'}';
  case 'sSubSup':return '{'+om(kid(n,'e'),eq)+'}_{'+om(kid(n,'sub'),eq)+'}^{'+om(kid(n,'sup'),eq)+'}';
  case 'sPre':return '{}_{'+om(kid(n,'sub'),eq)+'}^{'+om(kid(n,'sup'),eq)+'}{'+om(kid(n,'e'),eq)+'}';
  case 'rad':var dg=om(kid(n,'deg'),eq),hid=pv(n,'radPr','degHide');return (dg&&hid!=='1'&&hid!=='on'&&hid!=='true')?'\\sqrt['+dg+']{'+om(kid(n,'e'),eq)+'}':'\\sqrt{'+om(kid(n,'e'),eq)+'}';
  case 'd':var bc=pv(n,'dPr','begChr'),ec=pv(n,'dPr','endChr'),sc=pv(n,'dPr','sepChr');if(bc===null)bc='(';if(ec===null)ec=')';if(sc===null)sc='|';
    var es=kids(n,'e');if(bc==='{'&&!ec&&es.length===1){var ea=kid(es[0],'eqArr');if(ea&&kids(es[0]).length===1)return '\\begin{cases}'+kids(ea,'e').map(function(r){return om(r,true);}).join('\\\\')+'\\end{cases}';}
    if(bc==='['&&!ec&&es.length===1){var eb=kid(es[0],'eqArr');if(eb&&kids(es[0]).length===1)return '\\left[\\begin{array}{l}'+kids(eb,'e').map(function(r){return om(r,true);}).join('\\\\')+'\\end{array}\\right.';}
    return '\\left'+(DL[bc]!==undefined?DL[bc]:bc)+es.map(function(x2){return om(x2,eq);}).join(sc==='|'?'\\mid ':tt(sc))+'\\right'+(DL[ec]!==undefined?DL[ec]:ec);
  case 'eqArr':return '\\begin{array}{l}'+kids(n,'e').map(function(r){return om(r,true);}).join('\\\\')+'\\end{array}';
  case 'acc':var ch=pv(n,'accPr','chr');if(ch===null)ch='\u0302';var body=om(kid(n,'e'),eq);
    if(/[\u20d7\u2192\u20d1]/.test(ch))return '\\overrightarrow{'+body+'}';if(/[\u0304\u00af\u0305]/.test(ch))return '\\overline{'+body+'}';if(/\u0303/.test(ch))return '\\widetilde{'+body+'}';if(/\u0307/.test(ch))return '\\dot{'+body+'}';if(/\u20d6|\u2190/.test(ch))return '\\overleftarrow{'+body+'}';return '\\widehat{'+body+'}';
  case 'bar':return (pv(n,'barPr','pos')==='top'?'\\overline{':'\\underline{')+om(kid(n,'e'),eq)+'}';
  case 'nary':var nc=pv(n,'naryPr','chr')||'∫',op={'∑':'\\sum','∏':'\\prod','∫':'\\int','∬':'\\iint','∭':'\\iiint','∮':'\\oint','⋃':'\\bigcup','⋂':'\\bigcap'}[nc]||tt(nc);var sb=om(kid(n,'sub'),eq),sp=om(kid(n,'sup'),eq);return op+(sb?'_{'+sb+'}':'')+(sp?'^{'+sp+'}':'')+'{'+om(kid(n,'e'),eq)+'}';
  case 'func':var fn=om(kid(n,'fName'),eq).trim();if(/^[a-z]+$/.test(fn)&&FN[fn])fn='\\'+fn;return fn+'{'+om(kid(n,'e'),eq)+'}';
  case 'limLow':var le=om(kid(n,'e'),eq).trim();if(le==='lim')le='\\lim';return le+'_{'+om(kid(n,'lim'),eq)+'}';
  case 'limUpp':return om(kid(n,'e'),eq)+'^{'+om(kid(n,'lim'),eq)+'}';
  case 'm':return '\\begin{matrix}'+kids(n,'mr').map(function(r){return kids(r,'e').map(function(c2){return om(c2,eq);}).join('&');}).join('\\\\')+'\\end{matrix}';
  case 'groupChr':var gp=pv(n,'groupChrPr','pos'),gc=pv(n,'groupChrPr','chr')||'\u23df';var gb=om(kid(n,'e'),eq);if(/\u2192/.test(gc))return '\\xrightarrow{'+gb+'}';return gp==='top'?'\\overbrace{'+gb+'}':'\\underbrace{'+gb+'}';
  case 'rPr':case 'fPr':case 'dPr':case 'accPr':case 'barPr':case 'naryPr':case 'funcPr':case 'radPr':case 'sSupPr':case 'sSubPr':case 'sSubSupPr':case 'eqArrPr':case 'mPr':case 'limLowPr':case 'limUppPr':case 'groupChrPr':case 'ctrlPr':case 'oMathParaPr':case 'boxPr':case 'borderBoxPr':case 'phantPr':case 'sPrePr':return '';
  default:return kids(n).map(function(k){return om(k,eq);}).join('');}}
/* ---------------- Word → đoạn (đơn vị: ký tự có định dạng / công thức / ảnh) ---------------- */
function laDo(c){if(!c||c==='auto')return false;var r=parseInt(c.slice(0,2),16),g=parseInt(c.slice(2,4),16),b=parseInt(c.slice(4,6),16);return r>=0xB0&&g<0x70&&b<0x70;}
function docxDoan(zip){return zip.file('word/document.xml').async('string').then(function(x){
  var relF=zip.file('word/_rels/document.xml.rels');return (relF?relF.async('string'):Promise.resolve('')).then(function(rx){
  var rel={};if(rx){var rd=new DOMParser().parseFromString(rx,'application/xml');[].forEach.call(rd.getElementsByTagName('Relationship'),function(r){rel[r.getAttribute('Id')]=r.getAttribute('Target');});}
  var d=new DOMParser().parseFromString(x,'application/xml'),body=d.getElementsByTagNameNS(NW,'body')[0],paras=[],anh=[],canh={};
  function run(r,P){var pr=kid(r,'rPr'),u=pr&&kid(pr,'u'),uv=u?attr(u,'val'):null,col=pr&&kid(pr,'color'),hl=pr&&(kid(pr,'highlight')||kid(pr,'shd'));
    var mk=!!(u&&uv!=='none')||laDo(col&&attr(col,'val'))||!!(hl&&kid(pr,'highlight')&&attr(kid(pr,'highlight'),'val')!=='none');
    kids(r).forEach(function(k){var ln=k.localName;
      if(ln==='t'){var s=k.textContent;for(var i=0;i<s.length;i++)P.push({c:s[i],k:mk});}
      else if(ln==='tab')P.push({c:' ',k:false});else if(ln==='br'||ln==='cr')P.push({c:'\n',k:false,br:1});
      else if(ln==='drawing'||ln==='pict'||ln==='object'){var bl=k.getElementsByTagNameNS('http://schemas.openxmlformats.org/drawingml/2006/main','blip')[0],id=bl?bl.getAttributeNS(NR,'embed'):null;
        if(!id){var im=k.getElementsByTagName('v:imagedata')[0];id=im?(im.getAttributeNS(NR,'id')||im.getAttribute('r:id')):null;}
        if(k.localName==='object'&&/Equation|MathType/i.test(k.innerHTML||(new XMLSerializer().serializeToString(k))))canh.mt=1;
        if(id&&rel[id]){var u2={img:rel[id],c:'\u0002'};anh.push(u2);P.push(u2);}}});}
  function dPara(p){var P=[];(function walk(n){kids(n).forEach(function(k){var ln=k.localName;
      if(ln==='r'&&k.namespaceURI===NW)run(k,P);else if(ln==='oMath')P.push({m:om(k),c:'\u0001'});else if(ln==='oMathPara'){kids(k,'oMath').forEach(function(o){P.push({m:om(o),c:'\u0001',blk:1});});}
      else if(ln==='hyperlink'||ln==='ins'||ln==='smartTag'||ln==='sdt'||ln==='sdtContent'||ln==='fldSimple'||ln==='customXml')walk(k);});})(p);paras.push(P);}
  (function walkB(n){kids(n).forEach(function(k){var ln=k.localName;if(ln==='p')dPara(k);else if(ln==='tbl'){kids(k,'tr').forEach(function(tr){kids(tr,'tc').forEach(function(tc){walkB(tc);});});}else if(ln==='sdt'||ln==='sdtContent'||ln==='customXml')walkB(k);});})(body);
  return Promise.all(anh.map(function(u){var path=('word/'+u.img).replace(/\/[^/]+\/\.\.\//g,'/');var f=zip.file(path);var ext=(path.split('.').pop()||'').toLowerCase();
      if(!f||['png','jpg','jpeg','gif','webp'].indexOf(ext)<0){u.bad=1;canh.anh=(canh.anh||0)+1;return null;}
      return f.async('base64').then(function(b){var src='data:image/'+(ext==='jpg'?'jpeg':ext)+';base64,'+b;return thuNho(src,b.length).then(function(x){u.src=x;});});})).then(function(){return {paras:paras,canh:canh};});});});}
function thuNho(src,n){if(n<160000)return Promise.resolve(src);return new Promise(function(ok){var im=new Image();im.onload=function(){try{var w=im.naturalWidth,h=im.naturalHeight,k=Math.min(1,900/w);var c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);var a=c.toDataURL('image/png'),j=c.toDataURL('image/jpeg',0.85);var best=a.length<j.length*1.6?a:j;ok(best.length<src.length?best:src);}catch(x){ok(src);}};im.onerror=function(){ok(src);};im.src=src;});}
/* ---------------- hiển thị ---------------- */
function kt(tex,blk){try{return window.katex.renderToString(tex,{throwOnError:false,displayMode:!!blk,strict:'ignore'});}catch(x){return '<code>'+e(tex)+'</code>';}}
function texLine(s){var o='',re=/\$\$([^$]+)\$\$|\$([^$]+)\$/g,i=0,m;while((m=re.exec(s))){o+=e(s.slice(i,m.index))+kt(m[1]||m[2],!!m[1]);i=re.lastIndex;}return o+e(s.slice(i));}
function html(U){var o='',buf='';function fl(){if(buf){o+=texLine(buf);buf='';}}
  U.forEach(function(u){if(u.m!==undefined){fl();o+=u.blk?'<div style="text-align:center;margin:4px 0">'+kt(u.m,true)+'</div>':kt(u.m);}else if(u.img){fl();o+=u.src?'<img src="'+u.src+'" alt="" style="max-width:100%;height:auto;display:block;margin:6px auto">':'<i style="color:#b42318">[ảnh dạng '+e(String(u.img).split('.').pop())+' – chưa hiện được]</i>';}else if(u.br||u.c==='\n'){fl();o+='<br>';}else buf+=u.c;});fl();
  return o.replace(/^(\s|<br>)+|(\s|<br>)+$/g,'');}
function str(U){return U.map(function(u){return u.c;}).join('');}
function trim(U){var a=0,b=U.length;while(a<b&&/\s/.test(U[a].c))a++;while(b>a&&/\s/.test(U[b-1].c))b--;return U.slice(a,b);}
function marked(U){return U.some(function(u){return u.k&&!/\s/.test(u.c);});}
/* ---------------- tách câu ---------------- */
function tachCau(paras){var Q=[],q=null,sec=0,stop=false;
  paras.forEach(function(P){if(stop)return;var s=str(P).replace(/\u0001|\u0002/g,'§').trim();if(!s&&!P.length)return;
    var up=s.replace(/§/g,'');
    var mP=/^\s*PH[ẦA]N\s+(IV|III|II|I|4|3|2|1)(?![\wÀ-ỹ])\s*([.:\-–]|$)/i.exec(up);if(mP&&up.length<200){sec={'I':1,'II':2,'III':3,'IV':4,'1':1,'2':2,'3':3,'4':4}[mP[1].toUpperCase()];if(/TỰ LUẬN/i.test(up))sec=4;q=null;return;}
    if(up.length<80&&up===up.toUpperCase()&&/ĐÁP ÁN|HƯỚNG DẪN|LỜI GIẢI|BẢNG ĐÁP ÁN/.test(up)&&!/^CÂU/i.test(up)){stop=true;return;}
    var mC=/^\s*Câu\s*(\d+)\s*[.:)]?\s*/i.exec(str(P));
    if(mC&&sec===4){q=null;return;}
    if(mC){q={n:+mC[1],sec:sec,U:[],hint:'',sol:false};Q.push(q);P=P.slice(mC[0].length);s=str(P);}
    if(!q||sec===4)return;
    var mH=/^\s*(Chọn|Đáp án|Đáp số|Trả lời|Kết quả|KQ)\s*(đúng)?\s*[:.]?\s*(.*)$/i.exec(str(P));
    if(mH&&q.sol&&!q.hint&&/^([A-D]|-?[\d\s]+([.,]\d+)?)\.?$/i.test(mH[3].trim()))q.hint=mH[3].trim();
    if(mH&&!q.sol&&/^([A-D]|-?[\d\s]+([.,]\d+)?|(([a-d]\s*[).]\s*)?[ĐSDđsd]\s*[,;]?\s*){4})\.?$/i.test(mH[3].trim())){q.hint=mH[3].trim();return;}
    var mS=/^\s*(Lời giải|Hướng dẫn giải|Hướng dẫn|Giải)\s*[:.]?\s*/i.exec(str(P));
    if(mS&&!q.sol){q.sol=true;q.S=P.slice(mS[0].length);return;}
    if(q.sol){if(q.S.length)q.S.push({c:'\n',k:false,br:1});q.S=q.S.concat(P);return;}
    if(q.U.length)q.U.push({c:'\n',k:false,br:1});q.U=q.U.concat(P);});
  return Q.map(phanLoai).filter(Boolean);}
function nhan(U,re,lab){var s=str(U),c=[],m;re.lastIndex=0;while((m=re.exec(s))){c.push({p:m.index+m[1].length,L:m[2],e:m.index+m[0].length});}
  for(var a=c.length-1;a>=0;a--){if(c[a].L.toLowerCase()!==lab[0])continue;var seq=[c[a]],j=a+1;for(var k=1;k<lab.length;k++){while(j<c.length&&c[j].L.toLowerCase()!==lab[k])j++;if(j>=c.length)break;seq.push(c[j]);j++;}if(seq.length===lab.length)return seq;}return null;}
function phanLoai(q){var U=trim(q.U),lv='';var s=str(U);var mL=/^\s*[\(\[]\s*(NB|TH|VDC|VD)\s*[\)\]]\s*/i.exec(s);if(mL){lv=mL[1].toUpperCase();U=trim(U.slice(mL[0].length));}
  var A=nhan(U,/(^|[\s\n])([A-D])\s*[.)]\s*/g,['a','b','c','d']);var T=A?null:nhan(U,/(^|[\s\n])([a-d])\s*[).]\s*/g,['a','b','c','d']);
  var o={n:q.n,lv:lv,warn:[]};
  if(A&&q.sec!==3){o.t='mcq';o.stem=html(trim(U.slice(0,A[0].p)));o.opts=[];var mk=[];A.forEach(function(x,i){var end=i<3?A[i+1].p:U.length;var seg=U.slice(x.p,end);o.opts.push(html(trim(U.slice(x.e,end))));mk.push(marked(seg));});
    var dk=mk.map(function(v,i){return v?i:-1;}).filter(function(i){return i>=0;});var h=/^([A-D])\b/i.exec(q.hint);o.key=dk.length===1?dk[0]:(h?'ABCD'.indexOf(h[1].toUpperCase()):null);
    if(o.key===null)o.warn.push(dk.length>1?'Nhiều phương án cùng được đánh dấu – thầy chọn lại đáp án.':'Chưa tìm thấy đáp án (gạch chân/tô đỏ) – thầy bấm chọn đáp án.');
    o.khoa=/cả (hai|ba|bốn)|tất cả|đều (đúng|sai)|\b[A-D]\s*(và|,)\s*[A-D]\b/i.test(o.opts.join(' '));}
  else if(T&&q.sec!==1&&q.sec!==3){o.t='tf';o.stem=html(trim(U.slice(0,T[0].p)));o.items=[];o.key=[];T.forEach(function(x,i){var end=i<3?T[i+1].p:U.length,seg=U.slice(x.p,end);o.items.push(html(trim(U.slice(x.e,end))));o.key.push(marked(seg)?'D':'S');});
    var hs=(q.hint||'').replace(/[a-d]\s*[).]/gi,'').toUpperCase().replace(/[^ĐDS]/g,'').replace(/Đ/g,'D');if(hs.length===4)o.key=hs.split('');else if(o.key.indexOf('D')<0)o.warn.push('Chưa thấy ý nào được đánh dấu Đúng – thầy kiểm tra lại (bấm Đ/S để sửa).');}
  else{o.t='sa';o.stem=html(U);var mv=/-?\d+(?:[.,]\d+)?/.exec(q.hint||'');o.key=mv?mv[0].replace('.',','):'';if(!o.key)o.warn.push('Chưa có đáp số (dòng “Đáp án: …”) – thầy nhập đáp số.');}
  o.sol=q.S&&trim(q.S).length?html(trim(q.S)):'';
  if(!o.stem&&o.t!=='mcq')o.warn.push('Câu trống.');return o;}
/* ---------------- ma trận ---------------- */
function maTranTuDocx(zip){return zip.file('word/document.xml').async('string').then(function(x){var d=new DOMParser().parseFromString(x,'application/xml'),T=[];
  [].forEach.call(d.getElementsByTagNameNS(NW,'tbl'),function(t){if(t.parentNode&&t.parentNode.localName==='tc')return;var R=[];kids(t,'tr').forEach(function(tr){var r=[];kids(tr,'tc').forEach(function(tc){var cs=parseInt(pv(tc,'tcPr','gridSpan')||'1',10);var tx='';(function w(n){kids(n).forEach(function(k){if(k.localName==='t'&&k.namespaceURI===NW)tx+=k.textContent;else if(k.localName==='oMath')tx+=om(k);else if(k.localName==='p'){if(tx&&!/\s$/.test(tx))tx+=' ';w(k);}else w(k);});})(tc);tx=tx.trim().slice(0,400);r.push(cs>1?[tx,cs]:tx);});R.push(r);});if(R.length)T.push(R.slice(0,200));});return {tables:T.slice(0,12)};});}
function guiTep(blob,type){return (window.HT_TEP?Promise.resolve(window.HT_TEP):window.claude.use('assets')).then(function(as){if(!as)throw {code:'not_granted'};return as.upload(blob,{type:type});});}
function loiTai(x){var c=x&&x.code;return c==='not_granted'||c==='capability_disabled'?'Trình xem này chưa cho trang lưu tệp. Thầy mở trang bằng tài khoản chủ trang (đã đăng nhập claude.ai), tải lại trang rồi thử lại.':c==='too_large'?'Tệp quá lớn (tối đa 32 MB) – thầy thu nhỏ ảnh trong đề.':c==='rate_limited'?'Gửi quá nhanh – chờ một chút rồi bấm lại.':c==='unsupported_type'?String(x.message||'Loại tệp không hỗ trợ.'):'Chưa đưa lên được ('+(c||(x&&x.message)||'lỗi')+'). Thầy thử lại.';}
function guiMaTran(file,de,ten,loai){var nm=file.name||'ma-tran',ext=(nm.split('.').pop()||'').toLowerCase();
  if(ext==='pdf')return guiTep(file,'application/pdf').then(function(r){var j={ktmt:1,de:de,ten:nm,pdf:r.id};if(loai==='dt')j.loai='dt';return guiTep(new Blob([JSON.stringify(j)],{type:'application/json'}),'application/json').then(function(r2){return {id:r2.id,ten:nm,kind:'pdf',pdf:r.id};});});
  var p;if(ext==='docx')p=napJS(JSZIP,function(){return !!window.JSZip;}).then(function(){return JSZip.loadAsync(file);}).then(maTranTuDocx);
  else if(ext==='xlsx'||ext==='xls'||ext==='csv')p=napJS(XLSX,function(){return !!window.XLSX;}).then(function(){return file.arrayBuffer();}).then(function(buf){var wb=XLSX.read(buf,{type:'array'});var T=[],S=[];wb.SheetNames.slice(0,8).forEach(function(sn){var a=XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,defval:'',raw:false}).filter(function(r){return r.some(function(c){return String(c).trim();});}).slice(0,200).map(function(r){return r.map(function(c){return String(c).slice(0,400);});});if(a.length){T.push(a);S.push(sn);}});return {tables:T,sheets:S};});
  else return Promise.reject({message:'Ma trận cần là tệp Word (.docx), Excel (.xlsx) hoặc PDF.'});
  return p.then(function(j){if(!j.tables.length)throw {message:'Không thấy bảng nào trong tệp ma trận.'};j.ktmt=1;j.de=de;j.ten=nm;if(loai==='dt')j.loai='dt';return guiTep(new Blob([JSON.stringify(j)],{type:'application/json'}),'application/json').then(function(r){return {id:r.id,ten:nm,kind:'bang'};});});}
/* ---------------- trộn đề, mã hóa ---------------- */
function rnd(n){return crypto.getRandomValues(new Uint32Array(1))[0]%n;}
function tron(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function taoMa(n,tranh){var s={},o=[];(tranh||[]).forEach(function(x){s[x]=1;});while(o.length<n){var m=String(1000+rnd(9000));if(!s[m]){s[m]=1;o.push(m);}}return o;}
var LVT={NB:'Nhận biết',TH:'Thông hiểu',VD:'Vận dụng',VDC:'Vận dụng cao'};
function dungGoi(Q,cfg){var P={mcq:Q.filter(function(q){return q.t==='mcq';}),tf:Q.filter(function(q){return q.t==='tf';}),sa:Q.filter(function(q){return q.t==='sa';})};
  var ma=taoMa(cfg.soMa,cfg.tranh),de=[],keys=[];
  ma.forEach(function(m,mi){var d={ma:m,mcq:[],tf:[],sa:[]},k={mcq:[],tf:[],sa:[]};
    var o1=mi&&cfg.tronCau?tron(P.mcq):P.mcq,o2=mi&&cfg.tronCau?tron(P.tf):P.tf,o3=mi&&cfg.tronCau?tron(P.sa):P.sa;
    o1.forEach(function(q){var ord=[0,1,2,3];if(mi&&cfg.tronPA&&!q.khoa)ord=tron(ord);d.mcq.push({stem:q.stem,opts:ord.map(function(i){return q.opts[i];}),o:P.mcq.indexOf(q),ord:ord});k.mcq.push(ord.indexOf(q.key));});
    o2.forEach(function(q){d.tf.push({stem:q.stem,items:q.items.slice(),o:P.tf.indexOf(q)});k.tf.push(q.key.slice());});
    o3.forEach(function(q){d.sa.push({stem:q.stem,o:P.sa.indexOf(q)});k.sa.push(String(q.key).replace('.',','));});de.push(d);keys.push(k);});
  var lvs={};['mcq','tf','sa'].forEach(function(t){var r={};P[t].forEach(function(q){var l=q.lv||'?';r[l]=(r[l]||0)+1;});lvs[t]=r;});
  var IM=[],ix={};var txt=JSON.stringify(de).replace(/data:image\/[a-z]+;base64,[A-Za-z0-9+\/=]+/g,function(m){if(ix[m]===undefined){ix[m]=IM.length;IM.push(m);}return 'kimg:'+ix[m];});
  var coLG=Q.some(function(q){return q.sol;}),lg=coLG?JSON.stringify({so:{mcq:P.mcq.map(function(q){return q.sol?{h:q.sol,lv:LVT[q.lv]||''}:null;}),tf:P.tf.map(function(q){return q.sol?{h:q.sol,lv:LVT[q.lv]||''}:null;}),sa:P.sa.map(function(q){return q.sol?{h:q.sol,lv:LVT[q.lv]||''}:null;})}}):'';
  return {lg:lg,plain:JSON.stringify({de:JSON.parse(txt),keys:keys,img:IM}),ma:ma,so:{mcq:P.mcq.length,tf:P.tf.length,sa:P.sa.length},lvs:lvs};}
/* ---------------- giao diện ---------------- */
var css='#kwd-o{position:fixed;inset:0;z-index:9100;overflow:auto;background:#f5ecdc;font-family:"Be Vietnam Pro","Segoe UI",Roboto,Arial,sans-serif;color:#2b2118;font-size:16px;line-height:1.55}'+
'.kwd-top{position:sticky;top:0;z-index:3;display:flex;gap:10px;align-items:center;padding:12px 16px;background:linear-gradient(135deg,#9b2448,#6e1736);color:#fde7a6;box-shadow:0 3px 0 #d9b25c}.kwd-top b{flex:1}.kwd-x{border:2px solid #fde7a6;background:transparent;color:#fde7a6;border-radius:12px;padding:6px 14px;font:inherit;font-weight:800;cursor:pointer}'+
'.kwd-w{max-width:980px;margin:0 auto;padding:14px}.kwd-c{background:#fffcf5;border:1px solid #ecd9ae;border-radius:18px;box-shadow:0 4px 0 #e6cf9c;padding:16px 18px;margin-bottom:14px}.kwd-c h3{margin:0 0 8px;color:#7d1d3f}'+
'.kwd-btn{border:0;border-radius:14px;min-height:46px;padding:10px 16px;font:inherit;font-weight:900;cursor:pointer;background:#fffaf0;color:#7d1d3f;box-shadow:0 0 0 2px #d9b25c inset,0 4px 0 #b8862b}.kwd-btn.pri{background:linear-gradient(180deg,#a8284f,#6e1736);color:#fde7a6;box-shadow:0 4px 0 #4a0f24}.kwd-btn:disabled{opacity:.5;cursor:wait}'+
'.kwd-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}.kwd-f label{display:flex;flex-direction:column;gap:4px;font-weight:800;color:#5b4a2a;font-size:.92em}.kwd-f input,.kwd-f select{min-height:44px;border:2px solid #d9b25c;border-radius:12px;padding:4px 10px;font:inherit;background:#fff;min-width:0}'+
'.kwd-drop{border:3px dashed #d9b25c;border-radius:16px;padding:18px;text-align:center;background:#fffaf0;font-weight:700}.kwd-drop input{margin-top:8px;max-width:100%}'+
'.kwd-q{border:1px solid #ecd9ae;border-radius:14px;padding:10px 12px;margin:10px 0;background:#fff}.kwd-q.loi{border:2px solid #b42318}.kwd-qh{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:6px}.kwd-qh b{color:#7d1d3f}.kwd-tag{font-size:.8em;font-weight:900;border-radius:8px;padding:1px 8px;background:#f7e3a6;color:#6e1736}'+
'.kwd-op{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:6px;margin-top:6px}.kwd-o{display:flex;gap:6px;align-items:flex-start;border:2px solid #ecd9ae;border-radius:10px;padding:6px 8px;cursor:pointer;background:#fffcf5;text-align:left;font:inherit}.kwd-o.on{border-color:#15803d;background:#ecfdf3}.kwd-o i{font-style:normal;font-weight:900;color:#7d1d3f}'+
'.kwd-it{display:flex;gap:8px;align-items:flex-start;padding:4px 0;border-bottom:1px dashed #ecd9ae}.kwd-it>div{flex:1}.kwd-ds{display:flex;gap:4px}.kwd-ds button{min-width:40px;border:2px solid #d9b25c;background:#fff;border-radius:10px;font:inherit;font-weight:900;cursor:pointer}.kwd-ds button.on{background:#7d1d3f;color:#fde7a6;border-color:#7d1d3f}'+
'.kwd-w2{color:#b42318;font-weight:800;font-size:.92em;margin-top:4px}.kwd-sa{min-height:40px;border:2px solid #d9b25c;border-radius:10px;padding:4px 8px;font:inherit;font-weight:800;width:140px}'+
'.kwd-sum{display:flex;flex-wrap:wrap;gap:8px}.kwd-sum span{background:#fffaf0;border:1px solid #ecd9ae;border-radius:10px;padding:4px 10px;font-weight:700}.kwd-ok{color:#15803d;font-weight:900}.kwd-er{color:#b42318;font-weight:800}'+
'#kwd-o select.kwd-ty{width:auto!important;min-height:30px!important;padding:2px 6px!important;flex:0 0 auto}.kwd-hd{font-size:.92em}.kwd-hd li{margin:2px 0}.kwd-mt td,.kwd-mt th{border:1px solid #c9b48a;padding:3px 8px;text-align:center}.kwd-mt{border-collapse:collapse;margin:6px 0}';
var S=null,OPT={};
function shell(h){var o=document.getElementById('kwd-o');if(!o){o=document.createElement('div');o.id='kwd-o';document.body.appendChild(o);}if(!document.getElementById('kwd-css')){var st=document.createElement('style');st.id='kwd-css';st.textContent=css;document.head.appendChild(st);}o.innerHTML=h;return o;}
function dong(){var o=document.getElementById('kwd-o');if(o)o.remove();S=null;}
function huongDan(){return '<details class="kwd-hd"><summary><b>Cách soạn Word để trang đọc đúng</b></summary><ul>'+
  '<li>Có thể chia <b>PHẦN I / PHẦN II / PHẦN III</b> (không bắt buộc). Phần tự luận (PHẦN IV, “TỰ LUẬN”) được bỏ qua.</li>'+
  '<li>Mỗi câu bắt đầu bằng <b>“Câu 1.”</b>, “Câu 2:”…; muốn trang tự thống kê ma trận, ghi mức độ ngay sau: <b>Câu 1. (NB)</b> … (TH), (VD), (VDC).</li>'+
  '<li>Nhiều lựa chọn: các phương án <b>A. B. C. D.</b> (cùng dòng, nhiều dòng hoặc trong bảng). Phương án đúng: <b>gạch chân hoặc tô chữ đỏ</b> (hoặc dòng “Chọn B”).</li>'+
  '<li>Đúng/sai: các ý <b>a) b) c) d)</b>; ý <b>Đúng</b> thì gạch chân hoặc tô đỏ (hoặc dòng “Đáp án: Đ S Đ S”).</li>'+
  '<li>Trả lời ngắn: thêm dòng <b>“Đáp án: 2,5”</b> ngay sau câu.</li>'+
  '<li><b>Lời giải chi tiết:</b> ghi ngay sau mỗi câu, bắt đầu bằng dòng “Lời giải” – trang mã hóa riêng, chỉ hiện ở chế độ Chữa bài trên lớp của giáo viên, học sinh không thấy khi làm bài.</li><li>Công thức: Equation hoặc MathType (lưu dạng Office Math). Hình: chèn ảnh PNG/JPG. Mục “ĐÁP ÁN/HƯỚNG DẪN” cuối đề được bỏ qua.</li>'+
  '<li>Sau khi đọc, thầy <b>xem lại và bấm sửa đáp án</b> ngay trên trang trước khi đưa lên.</li></ul></details>';}
function buoc1(msg){shell('<div class="kwd-top"><b>＋ ĐƯA ĐỀ KIỂM TRA LÊN TRANG</b><button class="kwd-x" id="kwdX">✕ Đóng</button></div><div class="kwd-w"><section class="kwd-c"><h3>1. Chọn tệp Word đề kiểm tra</h3>'+
  '<div class="kwd-drop">📄 Tệp đề (.docx) – có đáp án đánh dấu<br><input type="file" id="kwdF" accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"></div>'+
  '<p class="kwd-er" id="kwdE">'+e(msg||'')+'</p>'+huongDan()+'</section></div>');
  document.getElementById('kwdX').onclick=dong;document.getElementById('kwdF').onchange=function(){var f=this.files&&this.files[0];if(!f)return;docDe(f);};}
function docDe(f){var er=document.getElementById('kwdE');er.className='';er.textContent='⏳ Đang đọc '+f.name+'…';
  Promise.all([napJS(JSZIP,function(){return !!window.JSZip;}),window.katex?Promise.resolve():Promise.reject(new Error('Thiếu KaTeX'))]).then(function(){return JSZip.loadAsync(f);}).then(docxDoan).then(function(r){
    var Q=tachCau(r.paras);if(!Q.length)throw new Error('Không tìm thấy câu hỏi nào. Mỗi câu cần bắt đầu bằng “Câu 1.”, “Câu 2.”…');
    var ten=f.name.replace(/\.docx$/i,'').replace(/[_]+/g,' ').trim();var c={mcq:0,tf:0,sa:0};Q.forEach(function(q){c[q.t]++;});
    var dm={mcq:0,tf:0,sa:0},w={mcq:3,tf:4,sa:3},tw=0;['mcq','tf','sa'].forEach(function(t){if(c[t])tw+=w[t];});['mcq','tf','sa'].forEach(function(t){if(c[t])dm[t]=Math.round(10*w[t]/tw/c[t]*100)/100;});
    S={Q:Q,canh:r.canh,ten:ten.slice(0,80),mon:/1[12]/.test(ten)?('Toán '+ten.match(/1[12]/)[0]):'Toán 10',phut:45,soMa:4,dm:dm,tronCau:true,tronPA:true,mtF:null,ten0:f.name,xong:OPT.xong,tranh:OPT.tranhMa||[]};buoc2();})
  .catch(function(x){er.className='kwd-er';er.textContent=(x&&x.message)||'Không đọc được tệp Word này.';});}
function tong(){var c={mcq:0,tf:0,sa:0};S.Q.forEach(function(q){c[q.t]++;});return Math.round((c.mcq*S.dm.mcq+c.tf*S.dm.tf+c.sa*S.dm.sa)*100)/100;}
function qHtml(q,i){var h='<div class="kwd-q'+(q.warn.length?' loi':'')+'" data-q="'+i+'"><div class="kwd-qh"><b>Câu '+q.n+'</b><span class="kwd-tag">'+({mcq:'Nhiều lựa chọn',tf:'Đúng/sai',sa:'Trả lời ngắn'})[q.t]+'</span>'+(q.lv?'<span class="kwd-tag">'+q.lv+'</span>':'')+(q.sol?'<span class="kwd-tag" style="background:#dcf5e6;color:#15803d">📖 có lời giải</span>':'')+'<select class="kwd-ty" data-ty="'+i+'" style="margin-left:auto;border:1px solid #d9b25c;border-radius:8px;font:inherit;font-size:.85em"><option value="mcq"'+(q.t==='mcq'?' selected':'')+'>Phần I</option><option value="tf"'+(q.t==='tf'?' selected':'')+'>Phần II</option><option value="sa"'+(q.t==='sa'?' selected':'')+'>Phần III</option><option value="x">Bỏ câu này</option></select></div><div>'+q.stem+'</div>';
  if(q.t==='mcq')h+='<div class="kwd-op">'+q.opts.map(function(o,j){return '<button type="button" class="kwd-o'+(q.key===j?' on':'')+'" data-k="'+i+':'+j+'"><i>'+'ABCD'[j]+'.</i><span>'+o+'</span></button>';}).join('')+'</div>';
  if(q.t==='tf')h+=q.items.map(function(o,j){return '<div class="kwd-it"><b>'+'abcd'[j]+')</b><div>'+o+'</div><div class="kwd-ds"><button type="button" data-d="'+i+':'+j+':D" class="'+(q.key[j]==='D'?'on':'')+'">Đ</button><button type="button" data-d="'+i+':'+j+':S" class="'+(q.key[j]==='S'?'on':'')+'">S</button></div></div>';}).join('');
  if(q.t==='sa')h+='<div style="margin-top:6px"><b>Đáp số:</b> <input class="kwd-sa" data-sa="'+i+'" value="'+e(q.key)+'" placeholder="vd 2,5" inputmode="decimal"></div>';
  return h+(q.warn.length?'<div class="kwd-w2">⚠ '+q.warn.map(e).join(' ')+'</div>':'')+'</div>';}
function kiem(){S.Q.forEach(function(q){q.warn=[];if(q.t==='mcq'){if(!q.opts||q.opts.length!==4)q.warn.push('Cần đủ 4 phương án A–D.');else if(q.key===null||q.key<0)q.warn.push('Chưa chọn đáp án – bấm vào phương án đúng.');}
  if(q.t==='tf'&&(!q.items||q.items.length!==4))q.warn.push('Cần đủ 4 ý a) b) c) d).');if(q.t==='sa'&&!/^-?\d+(,\d+)?$/.test(String(q.key||'')))q.warn.push('Đáp số cần là một số (dùng dấu phẩy thập phân), vd 2,5.');});
  return S.Q.filter(function(q){return q.warn.length;}).length;}
function buoc2(){var nl=kiem(),c={mcq:0,tf:0,sa:0};S.Q.forEach(function(q){c[q.t]++;});var tg=tong();
  var lv={};S.Q.forEach(function(q){var k=q.t+'|'+(q.lv||'?');lv[k]=(lv[k]||0)+1;});var M=['NB','TH','VD','VDC','?'];
  var h='<div class="kwd-top"><b>＋ ĐƯA ĐỀ LÊN TRANG · xem lại và sửa đáp án</b><button class="kwd-x" id="kwdX">✕ Đóng</button></div><div class="kwd-w">';
  h+='<section class="kwd-c"><h3>2. Thông tin bài kiểm tra</h3><div class="kwd-f"><label>Tên bài<input id="kwT" value="'+e(S.ten)+'" maxlength="80"></label><label>Khối<select id="kwM">'+['Toán 10','Toán 11','Toán 12'].map(function(m){return '<option'+(m===S.mon?' selected':'')+'>'+m+'</option>';}).join('')+'</select></label>'+
   '<label>Thời gian làm bài (phút)<input id="kwP" type="number" min="5" max="180" value="'+S.phut+'"></label><label>Số mã đề<select id="kwS">'+[1,2,3,4,5,6,8].map(function(n){return '<option'+(n===S.soMa?' selected':'')+'>'+n+'</option>';}).join('')+'</select></label>'+
   '<label>Điểm mỗi câu Phần I<input id="kw1" type="number" step="0.05" min="0" value="'+S.dm.mcq+'"'+(c.mcq?'':' disabled')+'></label><label>Điểm tối đa mỗi câu Phần II<input id="kw2" type="number" step="0.05" min="0" value="'+S.dm.tf+'"'+(c.tf?'':' disabled')+'></label><label>Điểm mỗi câu Phần III<input id="kw3" type="number" step="0.05" min="0" value="'+S.dm.sa+'"'+(c.sa?'':' disabled')+'></label></div>'+
   '<p style="margin:10px 0 0"><label><input type="checkbox" id="kwTC"'+(S.tronCau?' checked':'')+'> Trộn thứ tự câu trong từng phần</label> &nbsp; <label><input type="checkbox" id="kwTP"'+(S.tronPA?' checked':'')+'> Trộn phương án A–D</label> <small>(mã đầu giữ nguyên thứ tự gốc; câu có “Cả A và B…” không trộn phương án)</small></p>'+
   '<div class="kwd-sum" style="margin-top:10px"><span>Phần I: <b>'+c.mcq+'</b> câu</span><span>Phần II: <b>'+c.tf+'</b> câu</span><span>Phần III: <b>'+c.sa+'</b> câu</span><span>Tổng điểm: <b class="'+(Math.abs(tg-10)<0.011?'kwd-ok':'kwd-er')+'">'+String(tg).replace('.',',')+'</b>'+(Math.abs(tg-10)<0.011?'':' (nên bằng 10)')+'</span><span>Phần II chấm: 1 ý 10%, 2 ý 25%, 3 ý 50%, 4 ý 100% điểm câu</span></div>'+
   '<table class="kwd-mt"><tr><th>Ma trận tự động</th>'+M.map(function(m){return '<th>'+(m==='?'?'Chưa ghi':m)+'</th>';}).join('')+'</tr>'+[['mcq','Phần I'],['tf','Phần II'],['sa','Phần III']].filter(function(p){return c[p[0]];}).map(function(p){return '<tr><td>'+p[1]+'</td>'+M.map(function(m){return '<td>'+(lv[p[0]+'|'+m]||'')+'</td>';}).join('')+'</tr>';}).join('')+'</table>'+
   '<div class="kwd-f" style="margin-top:8px"><label>Tệp ma trận / bảng đặc tả (không bắt buộc): Word, Excel hoặc PDF<input type="file" id="kwMT" accept=".docx,.xlsx,.xls,.csv,.pdf"></label></div>'+(S.mtF?'<p class="small">Đã chọn: <b>'+e(S.mtF.name)+'</b></p>':'')+
   (S.canh.anh?'<p class="kwd-er">⚠ Có '+S.canh.anh+' hình/công thức dạng ảnh WMF/EMF (MathType cũ) chưa hiện được. Thầy đổi sang Equation (MathType → Convert Equations → Office Math) hoặc chèn lại hình dạng PNG/JPG.</p>':'')+
   '</section><section class="kwd-c"><h3>3. Xem lại đề – bấm để sửa đáp án ('+S.Q.length+' câu'+(nl?', <span class="kwd-er">'+nl+' câu cần xem lại</span>':', <span class="kwd-ok">đủ đáp án</span>')+')</h3>'+S.Q.map(qHtml).join('')+'</section>'+
   '<section class="kwd-c"><h3>4. Mã hóa và đưa lên trang</h3><p>Đề được trộn thành '+S.soMa+' mã, <b>mã hóa bằng mật khẩu giáo viên</b> rồi lưu cùng trang. Học sinh chỉ mở được khi thầy nhập mã mở đề (mật khẩu giáo viên) vào máy. Sau khi đưa lên, thầy chọn đề này ở mục ① rồi Giao bài.</p>'+
   '<button class="kwd-btn pri" id="kwGo"'+(nl?' disabled':'')+'>🔐 Mã hóa và đưa đề lên trang</button> <button class="kwd-btn" id="kwLai">↺ Chọn tệp khác</button><p id="kwMsg" class="'+(nl?'kwd-er':'')+'">'+(nl?'Còn '+nl+' câu cần xem lại (viền đỏ) trước khi đưa lên.':'')+'</p></section></div>';
  var o=shell(h),sy=S.sy||0;o.scrollTop=sy;S.sy=0;
  function giu(){S.sy=o.scrollTop;}
  document.getElementById('kwdX').onclick=dong;document.getElementById('kwLai').onclick=function(){buoc1();};
  o.onchange=function(ev){var t=ev.target;giu();
    if(t.id==='kwT')S.ten=t.value.trim().slice(0,80)||S.ten;if(t.id==='kwM')S.mon=t.value;if(t.id==='kwP'){var v=parseInt(t.value,10);if(v>=5&&v<=180)S.phut=v;}if(t.id==='kwS')S.soMa=+t.value;
    if(t.id==='kw1')S.dm.mcq=Math.max(0,+t.value||0);if(t.id==='kw2')S.dm.tf=Math.max(0,+t.value||0);if(t.id==='kw3')S.dm.sa=Math.max(0,+t.value||0);
    if(t.id==='kwTC')S.tronCau=t.checked;if(t.id==='kwTP')S.tronPA=t.checked;if(t.id==='kwMT'){S.mtF=t.files&&t.files[0]||null;}
    if(t.dataset.sa!==undefined){S.Q[+t.dataset.sa].key=t.value.trim().replace('.',',');}
    if(t.dataset.ty!==undefined){var q=S.Q[+t.dataset.ty];if(t.value==='x'){S.Q.splice(+t.dataset.ty,1);}else if(t.value!==q.t){alert('Câu này được đọc theo cấu trúc '+({mcq:'A. B. C. D.',tf:'a) b) c) d)',sa:'trả lời ngắn'})[q.t]+'. Muốn đổi phần, thầy sửa lại trong Word (đúng kí hiệu phương án) rồi chọn lại tệp.');}}
    buoc2();};
  o.onclick=function(ev){var b=ev.target.closest('button');if(!b)return;
    if(b.dataset.k){var p=b.dataset.k.split(':');giu();S.Q[+p[0]].key=+p[1];return buoc2();}
    if(b.dataset.d){var p2=b.dataset.d.split(':');giu();S.Q[+p2[0]].key[+p2[1]]=p2[2];return buoc2();}
    if(b.id==='kwGo')return dua(b);};}
function dua(btn){var ms=document.getElementById('kwMsg');function t(x,c){ms.className=c||'';ms.textContent=x;}
  if(kiem()){t('Còn câu cần xem lại.','kwd-er');return;}if(!window.gvMaHoa){t('Thầy cần vào phần giáo viên (nhập mật khẩu) trước.','kwd-er');return;}
  btn.disabled=true;t('⏳ Đang trộn '+S.soMa+' mã đề và mã hóa…');
  var g=dungGoi(S.Q,{soMa:S.soMa,tronCau:S.tronCau,tronPA:S.tronPA,tranh:S.tranh});var id='kt-'+Date.now().toString(36);
  var lgId='';(g.lg?window.gvMaHoa(g.lg).then(function(en2){t('⏳ Đang đưa lời giải chi tiết lên (mã hóa)…');return guiTep(new Blob([JSON.stringify({ktlg:1,de:id,it:en2.it,salt:en2.salt,iv:en2.iv,ct:en2.ct})],{type:'application/json'}),'application/json').then(function(r){lgId=r.id;});}):Promise.resolve()).then(function(){return window.gvMaHoa(g.plain);}).then(function(enc){var dm={mcq:S.dm.mcq,tf:S.dm.tf,sa:S.dm.sa};
    var pack={ktpk:1,v:1,id:id,lg:lgId||undefined,ten:S.ten,mon:S.mon,phut:S.phut,ma:g.ma,so:g.so,dm:dm,lvs:g.lvs,at:new Date(Date.now()+7*3600e3).toISOString().slice(0,16).replace('T',' '),it:enc.it,salt:enc.salt,iv:enc.iv,ct:enc.ct};
    var js=JSON.stringify(pack);t('⏳ Đang đưa đề lên trang ('+Math.round(js.length/1024)+' KB)…');
    return guiTep(new Blob([js],{type:'application/json'}),'application/json').then(function(r){var hd={id:id,pk:r.id,ten:pack.ten,mon:pack.mon,phut:pack.phut,ma:pack.ma,so:pack.so,dm:dm,lvs:pack.lvs,at:pack.at};
      if(!S.mtF)return hd;t('⏳ Đang đưa ma trận lên…');return guiMaTran(S.mtF,id,S.ten).then(function(mt){hd.mt=mt;return hd;},function(x){hd.mtLoi=(x&&x.message)||loiTai(x);return hd;});});})
  .then(function(hd){var cb=S.xong;shell('<div class="kwd-top"><b>✅ ĐÃ ĐƯA ĐỀ LÊN TRANG</b><button class="kwd-x" id="kwdX">✕ Đóng</button></div><div class="kwd-w"><section class="kwd-c"><h3>'+e(hd.ten)+'</h3><p>'+e(hd.mon)+' · '+hd.phut+' phút · '+(hd.so.mcq+hd.so.tf+hd.so.sa)+' câu · <b>'+hd.ma.length+' mã đề: '+e(hd.ma.join(', '))+'</b></p>'+(hd.mt?'<p class="kwd-ok">Đã gắn ma trận: '+e(hd.mt.ten)+'</p>':'')+(hd.mtLoi?'<p class="kwd-er">Ma trận chưa đưa lên được: '+e(hd.mtLoi)+' – thầy gắn lại sau ở mục ④.</p>':'')+
      '<p>Đề đã được mã hóa bằng mật khẩu giáo viên. Bước tiếp: ở mục <b>①</b> chọn đề này, chọn lớp, thời gian rồi bấm <b>⚡ Giao ngay</b> hoặc <b>Hẹn giờ</b>. Thầy nên bấm “📖 Xem đề và đáp án” để kiểm tra lại một lượt.</p><button class="kwd-btn pri" id="kwOk">Về màn hình giáo viên</button></section></div>');
      document.getElementById('kwdX').onclick=document.getElementById('kwOk').onclick=function(){dong();if(cb)cb(hd);};})
  .catch(function(x){btn.disabled=false;t(loiTai(x),'kwd-er');});}
window.KW={mo:function(opt){OPT=opt||{};S=null;buoc1();},
  maTran:function(bai,cb,loai){var o=shell('<div class="kwd-top"><b>'+(loai==='dt'?'📋 BẢNG ĐẶC TẢ':'📊 MA TRẬN')+' – '+e(bai.ten)+'</b><button class="kwd-x" id="kwdX">✕ Đóng</button></div><div class="kwd-w"><section class="kwd-c"><div class="kwd-drop">Tệp '+(loai==='dt'?'bảng đặc tả':'ma trận')+': Word (.docx), Excel (.xlsx) hoặc PDF<br><input type="file" id="kwMT2" accept=".docx,.xlsx,.xls,.csv,.pdf"></div><p id="kwM2"></p></section></div>');
    document.getElementById('kwdX').onclick=dong;document.getElementById('kwMT2').onchange=function(){var f=this.files&&this.files[0],m=document.getElementById('kwM2');if(!f)return;m.className='';m.textContent='⏳ Đang đọc và đưa lên…';
      guiMaTran(f,bai.id,bai.ten,loai).then(function(mt){dong();cb(mt);},function(x){m.className='kwd-er';m.textContent=(x&&x.message&&!x.code)?x.message:loiTai(x);});};},
  _test:{tachCau:tachCau,docxDoan:docxDoan,om:om,dungGoi:dungGoi}};
})();
