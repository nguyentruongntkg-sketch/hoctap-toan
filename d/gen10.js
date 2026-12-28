/* Bộ sinh câu hỏi đổi số - Toán 10 cuối học kì I (KNTT) */
(function(){
'use strict';
var RNG=Math.random;
function R(a,b){return a+Math.floor(RNG()*(b-a+1));}
function pick(a){return a[Math.floor(RNG()*a.length)];}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(RNG()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a;}
function nz(a,b){var x;do{x=R(a,b);}while(x===0);return x;}
function round(x,d){var p=Math.pow(10,d);return Math.round(x*p+1e-9*Math.sign(x))/p;}
// so -> chuoi co dau phay
function fmt(x,d){if(d!==undefined)x=round(x,d);var s=String(round(x,10));if(s.indexOf('e')>=0)s=x.toFixed(6);return s.replace('.',',');}
function m(x,d){return fmt(x,d).replace(',','{,}');}
function big(n){var s=String(Math.abs(n));var o='';while(s.length>3){o='\\,'+s.slice(-3)+o;s=s.slice(0,-3);}return (n<0?'-':'')+s+o;}
function bigT(n){var s=String(Math.abs(n));var o='';while(s.length>3){o='.'+s.slice(-3)+o;s=s.slice(0,-3);}return (n<0?'-':'')+s+o;}
function frac(p,q){if(q<0){p=-p;q=-q;}var g=gcd(p,q)||1;p/=g;q/=g;if(q===1)return String(p);return (p<0?'-':'')+'\\frac{'+Math.abs(p)+'}{'+q+'}';}
function ssq(n){var k=1,mm=n;for(var i=2;i*i<=mm;i++){while(mm%(i*i)===0){mm/=i*i;k*=i;}}return [k,mm];}
function sq(n){if(n<0)return null;var r=ssq(n);if(r[1]===1)return String(r[0]);return (r[0]===1?'':r[0])+'\\sqrt{'+r[1]+'}';}
function pt(x,y){return '\\left('+x+';\\,'+y+'\\right)';}
function vec(s){return '\\overrightarrow{'+s+'}';}
function sgnTerm(c,v,first){if(c===0)return '';var s=c<0?'-':(first?'':'+');var a=Math.abs(c);return s+(a===1&&v?'':a)+v;}
function lin(a,b,c,vx,vy){vx=vx||'x';vy=vy||'y';var s=sgnTerm(a,vx,true);s+=sgnTerm(b,vy,s==='');if(c)s+=sgnTerm(c,'',s==='');return s||'0';}
function letters(n){var pool=shuf(['A','B','C','D','E','M','N','P','Q','I','K','H']);return pool.slice(0,n);}
function ap(x,ans){return Math.abs(x-Math.round(x*1e6)/1e6)<1e-9&&Math.abs(x-ans)<1e-9?'=':'\\approx ';}
function r3(num,den){var g=gcd(num,den);num/=g;den/=g;if(den===1)return (num===1?'':num)+'\\sqrt{3}';return '\\frac{'+(num===1?'':num)+'\\sqrt{3}}{'+den+'}';}
var NONE='\\text{không xác định}';
function E(msg){throw new Error(msg);}
function norm(s){return String(s).replace(/\s+/g,'').replace(/\\left|\\right|\\,/g,'');}
function mcq(t,lv,q,ok,ds,sol,dang){
  var all=[ok].concat(ds);if(all.length!==4)E('so phuong an');
  var seen={};all.forEach(function(o){var k=norm(o);if(seen[k])E('trung phuong an '+o);seen[k]=1;});
  return {type:'mcq',topic:t,lv:lv,dang:dang||'',q:q,opts:all,key:0,sol:sol,gen:true};
}
function tf(t,lv,q,items,sol,dang){ // items: [[text,bool,explain],...]
  if(items.length!==4)E('tf');
  return {type:'tf',topic:t,lv:lv,dang:dang||'',q:q,st:items.map(function(i){return i[0];}),key:items.map(function(i){return i[1]?'D':'S';}),sol:items.map(function(i,k){return 'abcd'[k]+') '+(i[1]?'Đúng. ':'Sai. ')+i[2];}).join('\n')+(sol?'\n'+sol:''),gen:true};
}
function sa(t,lv,q,ans,sol,dang){var s=fmt(ans);if(s.replace('-','').replace(',','').length>4&&s.length>4)E('dap an qua dai '+s);return {type:'sa',topic:t,lv:lv,dang:dang||'',q:q,key:s,sol:sol,gen:true};}
function es(t,lv,q,sol,dang){return {type:'es',topic:t,lv:lv,dang:dang||'',q:q,sol:sol,gen:true};}
function ek(x,kq){x.kq=kq;return x;}
function r2(x){return Math.round(x*100)/100;}
// bien mot menh de thanh "sai lech" cho cau dung sai
function maybe(trueText,falseText){return RNG()<0.5?[trueText,true]:[falseText,false];}

/* ================== CHU DE 1: MENH DE ================== */
var OPS={'>':'>','≥':'\\ge','<':'<','≤':'\\le','=':'=','≠':'\\ne'};
var NEG={'>':'≤','≥':'<','<':'≥','≤':'>','=':'≠','≠':'='};
var WRONG={'>':'<','≥':'≤','<':'>','≤':'≥','=':'>','≠':'<'};
function g_phudinh(){
  var b=nz(-6,6),c=nz(-9,9);var expr='x^{2}'+(b>0?'+':'-')+(Math.abs(b)===1?'':Math.abs(b))+'x'+(c>0?'+':'-')+Math.abs(c);
  var q0=pick(['\\forall','\\exists']);var op=pick(['>','≥','<','≤','=','≠']);
  var set=pick(['\\mathbb{R}','\\mathbb{R}','\\mathbb{Z}','\\mathbb{N}']);
  var Q1=q0==='\\forall'?'\\exists':'\\forall';
  function S(q,o){return '$'+q+' x\\in '+set+',\\ '+expr+OPS[o]+'0$';}
  var ok=S(Q1,NEG[op]);
  var ds=[S(q0,NEG[op]),S(Q1,WRONG[op]),S(Q1,op)];
  return mcq(1,'NB','Mệnh đề phủ định của mệnh đề “'+S(q0,op)+'” là',ok,ds,
   'Phủ định của “$\\forall x\\in X,\\ P(x)$” là “$\\exists x\\in X,\\ \\overline{P(x)}$”; phủ định của “$\\exists x\\in X,\\ P(x)$” là “$\\forall x\\in X,\\ \\overline{P(x)}$”. Đồng thời phủ định “$'+OPS[op]+'$” thành “$'+OPS[NEG[op]]+'$”. Vậy mệnh đề phủ định là '+ok+'.','Phủ định mệnh đề có lượng từ');
}
function g_menhde(){
  var good=pick(['$'+R(11,40)*2+'$ là số chẵn.','$'+pick([13,17,19,23,29,31,37,41,43])+'$ là số nguyên tố.','$\\sqrt{'+pick([2,3,5,7,11])+'}$ là số vô tỉ.','$'+R(2,9)+'+'+R(2,9)+'='+R(10,20)+'$.','Phương trình $x^{2}+'+R(1,9)+'=0$ có nghiệm thực.']);
  var bad=shuf(['Hôm nay trời đẹp quá!','Bạn đã làm bài tập Toán chưa?','Hãy giải phương trình $x^{2}-'+R(2,9)+'x=0$.','Số $'+R(10,99)+'$ có phải là số chẵn không?','Mấy giờ rồi?','$x+'+R(1,9)+'>'+R(2,9)+'$.','Bài toán này khó quá!']).slice(0,3);
  return mcq(1,'NB','Câu nào sau đây là mệnh đề?',good,bad,'Mệnh đề là câu khẳng định có tính đúng hoặc sai xác định. Câu hỏi, câu cảm thán, câu cầu khiến và câu chứa biến chưa xác định giá trị không phải là mệnh đề. Đáp án: '+good,'Nhận biết mệnh đề');
}
function g_menhdechuabien(){
  var r1=R(-4,2),r2=r1+R(2,5);var s=r1+r2,p=r1*r2;
  var ex='x^{2}'+(s===0?'':(s>0?'-':'+')+(Math.abs(s)===1?'':Math.abs(s))+'x')+(p===0?'':(p>0?'+':'-')+Math.abs(p));
  function fac(r){return r===0?'x':'(x'+(r>0?'-'+r:'+'+(-r))+')';}var fx=(r1===0?fac(r1)+fac(r2):r2===0?fac(r2)+fac(r1):fac(r1)+fac(r2));
  var inside=R(r1,r2);var outs=shuf([r1-1,r1-2,r1-3,r2+1,r2+2,r2+3]).slice(0,3);
  return mcq(1,'TH','Cho mệnh đề chứa biến $P(x)$: “$'+ex+'\\le 0$”. Mệnh đề nào sau đây đúng?','$P('+inside+')$',outs.map(function(v){return '$P('+v+')$';}),
   'Ta có $'+ex+'='+fx+'\\le 0\\Leftrightarrow '+r1+'\\le x\\le '+r2+'$. Chỉ có $x='+inside+'$ thỏa mãn nên $P('+inside+')$ đúng.','Mệnh đề chứa biến');
}
/* ================== CHU DE 2: TAP HOP ================== */
function iv(l,lc,r,rc){return {l:l,lc:lc,r:r,rc:rc};}
function ivT(I){var L=I.l===-Infinity?'(-\\infty':(I.lc?'[':'(')+I.l;var Rr=I.r===Infinity?'+\\infty)':I.r+(I.rc?']':')');return L+';\\,'+Rr;}
function g_khoang(){
  var a=R(-6,0),c=a+R(1,4),b=c+R(1,4),d=b+R(1,4);
  var A=iv(a,RNG()<.5,b,RNG()<.5),B=iv(c,RNG()<.5,d,RNG()<.5);
  var op=pick(['cap','cup','hieu','hieu2']);var ok,ds,name,how;
  if(op==='cap'){name='A\\cap B';ok=iv(c,B.lc,b,A.rc);ds=[iv(c,!B.lc,b,A.rc),iv(c,B.lc,b,!A.rc),iv(a,A.lc,d,B.rc)];how='Phần chung của hai tập là từ $'+c+'$ đến $'+b+'$.';}
  else if(op==='cup'){name='A\\cup B';ok=iv(a,A.lc,d,B.rc);ds=[iv(a,!A.lc,d,B.rc),iv(a,A.lc,d,!B.rc),iv(c,B.lc,b,A.rc)];how='Hợp hai tập là từ $'+a+'$ đến $'+d+'$.';}
  else if(op==='hieu'){name='A\\setminus B';ok=iv(a,A.lc,c,!B.lc);ds=[iv(a,A.lc,c,B.lc),iv(a,!A.lc,c,!B.lc),iv(b,!A.rc,d,B.rc)];how='Lấy các phần tử thuộc $A$ nhưng không thuộc $B$: từ $'+a+'$ đến $'+c+'$, đầu mút $'+c+'$ '+(B.lc?'không lấy vì thuộc $B$':'được lấy vì không thuộc $B$')+'.';}
  else {name='B\\setminus A';ok=iv(b,!A.rc,d,B.rc);ds=[iv(b,A.rc,d,B.rc),iv(b,!A.rc,d,!B.rc),iv(a,A.lc,c,!B.lc)];how='Lấy các phần tử thuộc $B$ nhưng không thuộc $A$: từ $'+b+'$ đến $'+d+'$, đầu mút $'+b+'$ '+(A.rc?'không lấy vì thuộc $A$':'được lấy vì không thuộc $A$')+'.';}
  return mcq(2,'TH','Cho hai tập hợp $A='+ivT(A)+'$ và $B='+ivT(B)+'$. Tập hợp $'+name+'$ bằng','$'+ivT(ok)+'$',ds.map(function(x){return '$'+ivT(x)+'$';}),how+' Vậy $'+name+'='+ivT(ok)+'$.','Phép toán trên khoảng, đoạn');
}
function setT(a){return '\\left\\{'+a.join(';\\,')+'\\right\\}';}
function g_taphuuhan(){
  var U=shuf([0,1,2,3,4,5,6,7,8,9,10,11,12]);var A=U.slice(0,5).sort(function(x,y){return x-y;});var common=U.slice(0,R(2,3));var B=common.concat(U.slice(5,5+R(2,3))).sort(function(x,y){return x-y;});
  var cap=A.filter(function(x){return B.indexOf(x)>=0;}),cup=A.concat(B.filter(function(x){return A.indexOf(x)<0;})).sort(function(x,y){return x-y;}),AmB=A.filter(function(x){return B.indexOf(x)<0;}),BmA=B.filter(function(x){return A.indexOf(x)<0;});
  var op=pick([['A\\cap B',cap],['A\\cup B',cup],['A\\setminus B',AmB],['B\\setminus A',BmA]]);
  var pool=[cap,cup,AmB,BmA].filter(function(s){return s!==op[1]&&s.length;});
  var ds=pool.map(function(s){return '$'+setT(s)+'$';});
  return mcq(2,'NB','Cho hai tập hợp $A='+setT(A)+'$ và $B='+setT(B)+'$. Tập hợp $'+op[0]+'$ là','$'+setT(op[1])+'$',ds,'Theo định nghĩa phép toán tập hợp, $'+op[0]+'='+setT(op[1])+'$.','Phép toán trên tập hợp hữu hạn');
}
function g_demnguyen(){
  var a=R(-5,1),b=a+R(3,7);var lc=RNG()<.5,rc=RNG()<.5;var n=b-a+1-(lc?0:1)-(rc?0:1);
  return mcq(2,'TH','Tập hợp $A='+ivT(iv(a,lc,b,rc))+'$ có bao nhiêu phần tử là số nguyên?','$'+n+'$',['$'+(n+1)+'$','$'+(n-1)+'$','$'+(n+2)+'$'],
   'Các số nguyên thuộc $A$ là các số nguyên $x$ thỏa mãn $'+a+(lc?'\\le':'<')+' x'+(rc?'\\le':'<')+b+'$, có $'+n+'$ số.','Đếm phần tử');
}
function g_bu(){
  var a=R(-5,5);var cl=RNG()<.5;var kind=RNG()<.5;var A=kind?iv(a,cl,Infinity,false):iv(-Infinity,false,a,cl);
  var ok=kind?iv(-Infinity,false,a,!cl):iv(a,!cl,Infinity,false);var w1=kind?iv(-Infinity,false,a,cl):iv(a,cl,Infinity,false);
  var w2=kind?iv(a,!cl,Infinity,false):iv(-Infinity,false,a,!cl);var w3=kind?iv(-Infinity,false,-a===a?a-1:-a,!cl):iv(-a===a?a+1:-a,!cl,Infinity,false);
  return mcq(2,'NB','Cho tập hợp $A='+ivT(A)+'$. Phần bù của $A$ trong $\\mathbb{R}$ là','$'+ivT(ok)+'$',['$'+ivT(w1)+'$','$'+ivT(w2)+'$','$'+ivT(w3)+'$'],'$C_{\\mathbb{R}}A=\\mathbb{R}\\setminus A='+ivT(ok)+'$.','Phần bù');
}
function sa_venn(){
  var n=R(35,45),both=R(4,12),a=both+R(6,15),b=both+R(6,15);var none=n-(a+b-both);if(none<0)E('venn');
  var ctx=pick([['môn Toán','môn Ngữ văn'],['câu lạc bộ Tiếng Anh','câu lạc bộ Tin học'],['bóng đá','cầu lông'],['tiết mục múa','tiết mục hát']]);
  var mode=R(0,1);
  if(mode===0)return sa(2,'VD','Lớp 10A có $'+n+'$ học sinh, trong đó có $'+a+'$ bạn thích '+ctx[0]+', $'+b+'$ bạn thích '+ctx[1]+' và $'+none+'$ bạn không thích cả hai. Hỏi có bao nhiêu bạn thích cả '+ctx[0]+' và '+ctx[1]+'?',both,
   'Số bạn thích ít nhất một trong hai là $'+n+'-'+none+'='+(n-none)+'$. Ta có $|A\\cap B|=|A|+|B|-|A\\cup B|='+a+'+'+b+'-'+(n-none)+'='+both+'$.','Biểu đồ Ven');
  return sa(2,'TH','Trong một lớp, có $'+a+'$ bạn thích '+ctx[0]+', $'+b+'$ bạn thích '+ctx[1]+' và $'+both+'$ bạn thích cả hai. Hỏi có bao nhiêu bạn thích ít nhất một trong hai?',a+b-both,
   '$|A\\cup B|=|A|+|B|-|A\\cap B|='+a+'+'+b+'-'+both+'='+(a+b-both)+'$.','Biểu đồ Ven');
}
function tf_taphop(){
  var a=R(-5,-1),c=a+R(2,4),b=c+R(2,4),d=b+R(1,4);var A=iv(a,true,b,false),B=iv(c,false,d,true);
  var i1=maybe('$A\\cap B='+ivT(iv(c,false,b,false))+'$.','$A\\cap B='+ivT(iv(c,true,b,false))+'$.');i1.push('$A\\cap B=('+c+';\\,'+b+')$ vì $'+c+'\\notin B$, $'+b+'\\notin A$.');
  var i2=maybe('$A\\cup B='+ivT(iv(a,true,d,true))+'$.','$A\\cup B='+ivT(iv(a,true,d,false))+'$.');i2.push('$A\\cup B=['+a+';\\,'+d+']$.');
  var nAB=c-a+1;var i3=maybe('Tập hợp $A\\setminus B$ có đúng $'+nAB+'$ phần tử là số nguyên.','Tập hợp $A\\setminus B$ có đúng $'+(nAB+pick([-1,1]))+'$ phần tử là số nguyên.');i3.push('$A\\setminus B=['+a+';\\,'+c+']$ có $'+nAB+'$ số nguyên.');
  // C=[m;m+k] subset A
  var k=R(1,3);var cnt=(b-k)-a; // m>=a, m+k<b -> m<=b-k-1
  var i4=maybe('Có đúng $'+cnt+'$ giá trị nguyên của $m$ để $C=[m;\\,m+'+k+']\\subset A$.','Có đúng $'+(cnt+1)+'$ giá trị nguyên của $m$ để $C=[m;\\,m+'+k+']\\subset A$.');
  i4.push('$C\\subset A\\Leftrightarrow m\\ge '+a+'$ và $m+'+k+'<'+b+'$ $\\Leftrightarrow '+a+'\\le m<'+(b-k)+'$, có $'+cnt+'$ giá trị nguyên.');
  return tf(2,'VD','Cho hai tập hợp $A='+ivT(A)+'$ và $B='+ivT(B)+'$.',[i1,i2,i3,i4],'','Tập hợp số');
}
/* ================== CHU DE 3, 4: BAT PHUONG TRINH ================== */
var IOP=['>','≥','<','≤'];function holds(v,op,c){return op==='>'?v>c:op==='≥'?v>=c:op==='<'?v<c:v<=c;}
function g_capnghiem(){
  for(var t=0;t<200;t++){
    var a=nz(-4,4),b=nz(-4,4),c=R(-6,6),op=pick(IOP);var ps=[];while(ps.length<4){var p=[R(-3,4),R(-3,4)];if(!ps.some(function(q){return q[0]===p[0]&&q[1]===p[1];}))ps.push(p);}
    var good=ps.filter(function(p){return holds(a*p[0]+b*p[1],op,c);});if(good.length!==1)continue;
    var g=good[0];var others=ps.filter(function(p){return p!==g;});
    return mcq(3,'NB','Cặp số nào sau đây là một nghiệm của bất phương trình $'+lin(a,b)+OPS[op]+c+'$?','$'+pt(g[0],g[1])+'$',others.map(function(p){return '$'+pt(p[0],p[1])+'$';}),
      'Thay $'+pt(g[0],g[1])+'$ vào vế trái: $'+(a*g[0]+b*g[1])+OPS[op]+c+'$ đúng. Các cặp còn lại cho bất đẳng thức sai.','Thử cặp nghiệm');
  }E('capnghiem');
}
function g_nhanbiet_bpt(){
  var a=nz(1,6),b=nz(1,7),c=R(1,9);var op=pick(IOP);
  var ok='$'+lin(a,-b)+OPS[op]+c+'$';var ds=shuf(['$x^{2}+'+(b===1?'':b)+'y'+OPS[op]+c+'$','$'+(a===1?'':a)+'x-y^{2}'+OPS[op]+c+'$','$'+(a===1?'':a)+'xy+y'+OPS[op]+c+'$','$x+y^{3}'+OPS[op]+c+'$','$\\frac{'+a+'}{x}+y'+OPS[op]+c+'$']).slice(0,3);
  return mcq(3,'NB','Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?',ok,ds,'Bất phương trình bậc nhất hai ẩn có dạng $ax+by+c<0$ (hoặc $>,\\le,\\ge$) với $a,b$ không đồng thời bằng $0$. Đáp án: '+ok,'Nhận biết');
}
function sysT(rows){return '\\left\\{\\begin{array}{l}'+rows.join('\\\\')+'\\end{array}\\right.';}
function g_he_diem(){
  for(var t=0;t<300;t++){
    var r=[[nz(-3,3),nz(-3,3),R(-5,5),pick(IOP)],[nz(-3,3),nz(-3,3),R(-5,5),pick(IOP)]];
    var ps=[];while(ps.length<4){var p=[R(-3,3),R(-3,3)];if(!ps.some(function(q){return q[0]===p[0]&&q[1]===p[1];}))ps.push(p);}
    var good=ps.filter(function(p){return r.every(function(e){return holds(e[0]*p[0]+e[1]*p[1],e[3],e[2]);});});if(good.length!==1)continue;
    var g=good[0];var sys=sysT(r.map(function(e){return lin(e[0],e[1])+OPS[e[3]]+e[2];}));
    return mcq(4,'TH','Điểm nào sau đây thuộc miền nghiệm của hệ bất phương trình $'+sys+'$?','$'+pt(g[0],g[1])+'$',ps.filter(function(p){return p!==g;}).map(function(p){return '$'+pt(p[0],p[1])+'$';}),
     'Thay $'+pt(g[0],g[1])+'$: $'+(r[0][0]*g[0]+r[0][1]*g[1])+OPS[r[0][3]]+r[0][2]+'$ và $'+(r[1][0]*g[0]+r[1][1]*g[1])+OPS[r[1][3]]+r[1][2]+'$ đều đúng. Mỗi điểm còn lại vi phạm ít nhất một bất phương trình.','Điểm thuộc miền nghiệm');
  }E('he');
}
// bai toan toi uu
function lpMake(){
  for(var t=0;t<500;t++){
    var x0=R(2,12)*pick([1,1,5,10]),y0=R(2,12)*pick([1,1,5,10]);if(x0>80||y0>80)continue;
    var a1=R(1,4),b1=R(1,4),a2=R(1,4),b2=R(1,4);if(a1*b2===a2*b1)continue;
    if(!(a1/b1>a2/b2)){var s=a1;a1=a2;a2=s;s=b1;b1=b2;b2=s;}
    var c1=a1*x0+b1*y0,c2=a2*x0+b2*y0;var X=Math.min(c1/a1,c2/a2),Y=Math.min(c1/b1,c2/b2);
    if(Math.abs(X-c1/a1)>1e-9||Math.abs(Y-c2/b2)>1e-9)continue;
    var p=R(1,9)*10,q=R(1,9)*10;var r=p/q;if(!(r<a1/b1&&r>a2/b2))continue;
    var V=[[0,0],[X,0],[x0,y0],[0,Y]].map(function(v){return [v[0],v[1],p*v[0]+q*v[1]];});
    var mx=V.reduce(function(m,v){return v[2]>m[2]?v:m;});if(mx[0]!==x0||mx[1]!==y0)continue;
    if(Math.abs(X-Math.round(X))>1e-9||Math.abs(Y-Math.round(Y))>1e-9)continue;
    if(V.filter(function(v){return Math.abs(v[2]-mx[2])<1e-9;}).length>1)continue;
    return {x0:x0,y0:y0,a1:a1,b1:b1,a2:a2,b2:b2,c1:c1,c2:c2,X:X,Y:Y,p:p,q:q,V:V,F:p*x0+q*y0};
  }E('lp');
}
var LPCTX=[
 {sp:['sản phẩm loại I','sản phẩm loại II'],r1:'giờ làm máy',r2:'giờ hoàn thiện',u:'nghìn đồng'},
 {sp:['giỏ mây','đèn tre'],r1:'kg nguyên liệu',r2:'giờ công',u:'nghìn đồng'},
 {sp:['bàn','ghế'],r1:'giờ cắt gỗ',r2:'giờ lắp ráp',u:'nghìn đồng'},
 {sp:['bánh nướng','bánh dẻo'],r1:'kg bột',r2:'kg đường',u:'nghìn đồng'}];
function lpText(L,c){
  return 'Một cơ sở sản xuất hai loại sản phẩm là '+c.sp[0]+' và '+c.sp[1]+'. Mỗi '+c.sp[0]+' cần $'+L.a1+'$ '+c.r1+' và $'+L.a2+'$ '+c.r2+', lãi $'+L.p+'$ '+c.u+'; mỗi '+c.sp[1]+' cần $'+L.b1+'$ '+c.r1+' và $'+L.b2+'$ '+c.r2+', lãi $'+L.q+'$ '+c.u+'. Cơ sở có tối đa $'+L.c1+'$ '+c.r1+' và $'+L.c2+'$ '+c.r2+'.';
}
function lpSol(L,c){
  var s='Gọi $x,y$ lần lượt là số '+c.sp[0]+' và số '+c.sp[1]+' ($x,y\\ge 0$). Ta có hệ $'+sysT([lin(L.a1,L.b1)+'\\le '+L.c1,lin(L.a2,L.b2)+'\\le '+L.c2,'x\\ge 0,\\ y\\ge 0'])+'$.\n';
  s+='Lợi nhuận $F(x;y)='+L.p+'x+'+L.q+'y$ ('+c.u+'). Miền nghiệm là tứ giác với các đỉnh $O(0;0)$, $'+pt(L.X,0)+'$, $'+pt(L.x0,L.y0)+'$, $'+pt(0,L.Y)+'$.\n';
  s+='Tính $F$ tại các đỉnh: '+L.V.map(function(v){return '$F'+pt(v[0],v[1])+'='+big(v[2])+'$';}).join('; ')+'.\n';
  s+='Giá trị lớn nhất là $'+big(L.F)+'$ '+c.u+', đạt khi sản xuất $'+L.x0+'$ '+c.sp[0]+' và $'+L.y0+'$ '+c.sp[1]+'.';return s;
}
function sa_lp(){
  for(var t=0;t<50;t++){var L=lpMake();var c=pick(LPCTX);var ask=R(0,2);var ans=ask===0?L.x0:ask===1?L.y0:L.F/1000;
    if(String(fmt(ans)).length>4)continue;
    var qt=ask===0?'Hỏi cơ sở cần sản xuất bao nhiêu '+c.sp[0]+' để thu được lợi nhuận lớn nhất?':ask===1?'Hỏi cơ sở cần sản xuất bao nhiêu '+c.sp[1]+' để thu được lợi nhuận lớn nhất?':'Hỏi lợi nhuận lớn nhất cơ sở thu được là bao nhiêu triệu đồng?';
    return sa(4,'VD',lpText(L,c)+' '+qt,ans,lpSol(L,c),'Tối ưu tuyến tính');}
  E('salp');
}
function es_lp(){var L=lpMake();var c=pick(LPCTX);return ek(es(4,'VD',lpText(L,c)+' Hỏi cơ sở cần sản xuất bao nhiêu sản phẩm mỗi loại để thu được lợi nhuận lớn nhất?',lpSol(L,c).split('\n').map(function(l){return l+' ($0{,}25$ điểm)';}).join('\n'),'Tối ưu tuyến tính'),[{l:'Số '+c.sp[0]+'; số '+c.sp[1],v:[L.x0,L.y0],st:3}]);}
function tf_lp(){
  var L=lpMake();var c=pick(LPCTX);
  var i1=maybe('Hệ ràng buộc gồm $'+lin(L.a1,L.b1)+'\\le '+L.c1+'$, $'+lin(L.a2,L.b2)+'\\le '+L.c2+'$, $x\\ge 0$, $y\\ge 0$.','Hệ ràng buộc gồm $'+lin(L.b1,L.a1)+'\\le '+L.c1+'$, $'+lin(L.b2,L.a2)+'\\le '+L.c2+'$, $x\\ge 0$, $y\\ge 0$.');i1.push('Mỗi '+c.sp[0]+' cần $'+L.a1+'$ và mỗi '+c.sp[1]+' cần $'+L.b1+'$ '+c.r1+', nên $'+lin(L.a1,L.b1)+'\\le '+L.c1+'$; tương tự $'+lin(L.a2,L.b2)+'\\le '+L.c2+'$.');
  var px=L.x0+R(1,3),py=L.y0+R(0,2);var ins=(L.a1*px+L.b1*py<=L.c1)&&(L.a2*px+L.b2*py<=L.c2);
  var i2=[ 'Cơ sở có thể sản xuất đồng thời $'+px+'$ '+c.sp[0]+' và $'+py+'$ '+c.sp[1]+'.',ins,'Thay $'+pt(px,py)+'$: $'+(L.a1*px+L.b1*py)+(L.a1*px+L.b1*py<=L.c1?'\\le ':'>')+L.c1+'$, $'+(L.a2*px+L.b2*py)+(L.a2*px+L.b2*py<=L.c2?'\\le ':'>')+L.c2+'$.'];
  var i3=maybe('Miền nghiệm của hệ có một đỉnh là $'+pt(L.x0,L.y0)+'$.','Miền nghiệm của hệ có một đỉnh là $'+pt(L.y0===L.x0?L.x0+1:L.y0,L.x0)+'$.');i3.push('Giải hệ $'+lin(L.a1,L.b1)+'='+L.c1+'$, $'+lin(L.a2,L.b2)+'='+L.c2+'$ được $x='+L.x0+'$, $y='+L.y0+'$.');
  var wrongF=L.V.filter(function(v){return v[2]!==L.F&&v[2]>0;});var wf=wrongF.length?pick(wrongF)[2]:L.F+L.p;
  var i4=maybe('Lợi nhuận lớn nhất là $'+big(L.F)+'$ '+c.u+'.','Lợi nhuận lớn nhất là $'+big(wf)+'$ '+c.u+'.');i4.push('So sánh giá trị tại các đỉnh: '+L.V.map(function(v){return '$F'+pt(v[0],v[1])+'='+big(v[2])+'$';}).join('; ')+'. Lớn nhất bằng $'+big(L.F)+'$.');
  return tf(4,'VD',lpText(L,c)+' Gọi $x,y$ lần lượt là số '+c.sp[0]+' và '+c.sp[1]+' được sản xuất.',[i1,i2,i3,i4],'','Bài toán thực tế');
}
/* ================== CHU DE 5: GIA TRI LUONG GIAC ================== */
var TRIG={0:['0','1','0',null],30:['\\frac{1}{2}','\\frac{\\sqrt{3}}{2}','\\frac{\\sqrt{3}}{3}','\\sqrt{3}'],45:['\\frac{\\sqrt{2}}{2}','\\frac{\\sqrt{2}}{2}','1','1'],60:['\\frac{\\sqrt{3}}{2}','\\frac{1}{2}','\\sqrt{3}','\\frac{\\sqrt{3}}{3}'],90:['1','0',null,'0'],
 120:['\\frac{\\sqrt{3}}{2}','-\\frac{1}{2}','-\\sqrt{3}','-\\frac{\\sqrt{3}}{3}'],135:['\\frac{\\sqrt{2}}{2}','-\\frac{\\sqrt{2}}{2}','-1','-1'],150:['\\frac{1}{2}','-\\frac{\\sqrt{3}}{2}','-\\frac{\\sqrt{3}}{3}','-\\sqrt{3}'],180:['0','-1','0',null]};
var FN=['\\sin','\\cos','\\tan','\\cot'];
var VALS=['0','1','-1','\\frac{1}{2}','-\\frac{1}{2}','\\frac{\\sqrt{2}}{2}','-\\frac{\\sqrt{2}}{2}','\\frac{\\sqrt{3}}{2}','-\\frac{\\sqrt{3}}{2}','\\sqrt{3}','-\\sqrt{3}','\\frac{\\sqrt{3}}{3}','-\\frac{\\sqrt{3}}{3}'];
function g_gtlg(){
  for(var t=0;t<100;t++){var a=pick([30,45,60,120,135,150,0,90,180]);var f=R(0,3);var v=TRIG[a][f];if(v===null)continue;
    var ds=shuf(VALS.filter(function(x){return x!==v;}));
    // uu tien phuong an gay nham: doi dau, ham khac
    var near=[];if(v[0]==='-')near.push(v.slice(1));else if(v!=='0')near.push('-'+v);TRIG[a].forEach(function(x){if(x!==null&&x!==v&&near.indexOf(x)<0)near.push(x);});
    var opts=near.concat(ds).filter(function(x,i,arr){return arr.indexOf(x)===i&&x!==v;}).slice(0,3);
    var sol='$'+FN[f]+' '+a+'^{\\circ}='+v+'$.';if(a>90)sol='$'+FN[f]+' '+a+'^{\\circ}='+(f===0?'':'-')+FN[f]+' '+(180-a)+'^{\\circ}='+v+'$ (hai góc bù nhau có sin bằng nhau, côsin, tang, côtang đối nhau).';
    return mcq(5,'NB','Giá trị của $'+FN[f]+' '+a+'^{\\circ}$ bằng','$'+v+'$',opts.map(function(x){return '$'+x+'$';}),sol,'Giá trị lượng giác góc đặc biệt');}
}
function g_goc_bu(){
  var f=R(0,3);var rel=['\\sin\\alpha','-\\cos\\alpha','-\\tan\\alpha','-\\cot\\alpha'];var a=pick([R(20,70),R(100,160)]);
  var ask=RNG()<.5;
  if(ask){ // khang dinh dung ve 180-a
    var ok='$'+FN[f]+'\\left(180^{\\circ}-\\alpha\\right)='+rel[f]+'$';
    var wr=[0,1,2,3].filter(function(i){return i!==f;}).map(function(i){var w=rel[i][0]==='-'?rel[i].slice(1):'-'+rel[i];return '$'+FN[i]+'\\left(180^{\\circ}-\\alpha\\right)='+w+'$';});
    return mcq(5,'NB','Cho góc $\\alpha$ với $0^{\\circ}<\\alpha<180^{\\circ}$, $\\alpha\\ne 90^{\\circ}$. Khẳng định nào sau đây đúng?',ok,wr,'Hai góc bù nhau có sin bằng nhau; côsin, tang, côtang đối nhau. Đáp án: '+ok+'.','Góc bù');
  }
  var tu=a>90;var signs=[['\\sin\\alpha>0',true],['\\cos\\alpha'+(tu?'<':'>')+'0',true],['\\tan\\alpha'+(tu?'<':'>')+'0',true],['\\cot\\alpha'+(tu?'<':'>')+'0',true]];
  var okI=R(0,3);var ok='$'+signs[okI][0]+'$';var flip=function(s){return s.replace('>','#').replace('<','>').replace('#','<');};
  var wr=[0,1,2,3].filter(function(i){return i!==okI;}).map(function(i){return '$'+flip(signs[i][0])+'$';});
  return mcq(5,'NB','Cho $\\alpha='+a+'^{\\circ}$. Khẳng định nào sau đây đúng?',ok,wr,'Góc $\\alpha$ '+(tu?'tù':'nhọn')+' nên $\\sin\\alpha>0$, $\\cos\\alpha'+(tu?'<':'>')+'0$, $\\tan\\alpha'+(tu?'<':'>')+'0$, $\\cot\\alpha'+(tu?'<':'>')+'0$.','Dấu giá trị lượng giác');
}
function g_cos_tu_sin(){
  var T=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[4,3,5],[12,5,13]]);var tu=RNG()<.5;
  var s='\\frac{'+T[0]+'}{'+T[2]+'}';var c=(tu?'-':'')+'\\frac{'+T[1]+'}{'+T[2]+'}';var cw=(tu?'':'-')+'\\frac{'+T[1]+'}{'+T[2]+'}';
  var tn=(tu?'-':'')+frac(T[0],T[1]);
  var ask=RNG()<.6;
  if(ask)return mcq(5,'TH','Cho $\\sin\\alpha='+s+'$ với $'+(tu?'90^{\\circ}<\\alpha<180^{\\circ}':'0^{\\circ}<\\alpha<90^{\\circ}')+'$. Giá trị của $\\cos\\alpha$ bằng','$'+c+'$',['$'+cw+'$','$\\frac{'+T[0]+'}{'+T[1]+'}$','$'+(tu?'-':'')+'\\frac{'+(T[2]-T[0])+'}{'+T[2]+'}$'],
   '$\\cos^{2}\\alpha=1-\\sin^{2}\\alpha=1-\\frac{'+T[0]*T[0]+'}{'+T[2]*T[2]+'}=\\frac{'+T[1]*T[1]+'}{'+T[2]*T[2]+'}$. Vì $\\alpha$ '+(tu?'tù nên $\\cos\\alpha<0$':'nhọn nên $\\cos\\alpha>0$')+', suy ra $\\cos\\alpha='+c+'$.','Tính giá trị lượng giác');
  return mcq(5,'TH','Cho $\\sin\\alpha='+s+'$ với $'+(tu?'90^{\\circ}<\\alpha<180^{\\circ}':'0^{\\circ}<\\alpha<90^{\\circ}')+'$. Giá trị của $\\tan\\alpha$ bằng','$'+tn+'$',['$'+(tu?'':'-')+frac(T[0],T[1])+'$','$'+(tu?'-':'')+frac(T[1],T[0])+'$','$'+(tu?'':'-')+frac(T[1],T[0])+'$'],
   '$\\cos\\alpha='+c+'$ (vì $\\cos^{2}\\alpha=1-\\sin^{2}\\alpha$ và dấu của $\\cos\\alpha$), nên $\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}='+tn+'$.','Tính giá trị lượng giác');
}
function g_bieuthuc_lg(){
  var A=pick([30,45,60]),B=pick([120,135,150]);
  var vals={'\\sin':{30:.5,45:Math.SQRT1_2,60:Math.sqrt(3)/2,120:Math.sqrt(3)/2,135:Math.SQRT1_2,150:.5},'\\cos':{30:Math.sqrt(3)/2,45:Math.SQRT1_2,60:.5,120:-.5,135:-Math.SQRT1_2,150:-Math.sqrt(3)/2}};
  // P = sin^2 A + cos^2 B ... chon de ra so huu ti
  var P=Math.pow(vals['\\sin'][A],2)+Math.pow(vals['\\cos'][B],2);var k=R(2,4);var Q=P*k; // k*(sin^2A + cos^2B)
  var num=Math.round(Q*4);var v=frac(num,4);
  var w=[frac(num+2,4),frac(num-1,4),frac(Math.round(k*4*(Math.pow(vals['\\sin'][A],2)-Math.pow(vals['\\cos'][B],2))),4)];
  return mcq(5,'TH','Giá trị của biểu thức $P='+k+'\\left(\\sin^{2}'+A+'^{\\circ}+\\cos^{2}'+B+'^{\\circ}\\right)$ bằng','$'+v+'$',w.map(function(x){return '$'+x+'$';}),
   '$\\sin^{2}'+A+'^{\\circ}='+frac(Math.round(Math.pow(vals['\\sin'][A],2)*4),4)+'$, $\\cos^{2}'+B+'^{\\circ}='+frac(Math.round(Math.pow(vals['\\cos'][B],2)*4),4)+'$. Vậy $P='+k+'\\cdot'+frac(Math.round(P*4),4)+'='+v+'$.','Biểu thức lượng giác');
}
/* ================== CHU DE 6: HE THUC LUONG ================== */
function g_cosin(){
  for(var t=0;t<200;t++){var b=R(2,12),c=R(2,12);if(b===c&&RNG()<.7)continue;var A=pick([60,120,90]);
    var k=A===60?-1:A===120?1:0;var a2=b*b+c*c+k*b*c;var ok=sq(a2);
    var w=[sq(b*b+c*c-k*b*c),sq(b*b+c*c+2*k*b*c+(k===0?2*b*c:0)),String(Math.abs(b-c)+b+c)];
    if(w.indexOf(ok)>=0||w.some(function(x){return x===null;}))continue;
    var lab=shuf([['a','BC'],['b','CA'],['c','AB']]);
    return mcq(6,'TH','Cho tam giác $ABC$ có $AB='+c+'$, $AC='+b+'$ và $\\widehat{BAC}='+A+'^{\\circ}$. Độ dài cạnh $BC$ bằng','$'+ok+'$',w.map(function(x){return '$'+x+'$';}),
     'Theo định lí côsin: $BC^{2}=AB^{2}+AC^{2}-2\\cdot AB\\cdot AC\\cos'+A+'^{\\circ}='+c*c+'+'+b*b+(k<0?'-':'+')+(k===0?'0':b*c)+'='+a2+'$. Suy ra $BC='+ok+'$.','Định lí côsin');}
}
function g_dientich(){
  var A=pick([30,45,60,90,120,135,150]);var b=R(2,12),c=R(2,12);
  var sinv={30:[1,2,1],150:[1,2,1],45:[1,2,2],135:[1,2,2],60:[1,2,3],120:[1,2,3],90:[1,1,1]}[A]; // sin = num/den * sqrt(r)
  function S(mult){var num=b*c*sinv[0]*mult,den=2*sinv[1];var g=gcd(num,den);num/=g;den/=g;var r=sinv[2];var core=(r===1?'':'\\sqrt{'+r+'}');if(den===1)return (num===1&&core?'':num)+core;return '\\frac{'+(num===1&&core?'':num)+core+'}{'+den+'}';}
  var ok=S(1);var w=[S(2),S(1)+'\\sqrt{3}',String(b*c)];if(sinv[2]!==1)w[1]=String(b*c/2);
  var uniq=[ok].concat(w).map(norm);if(new Set(uniq).size<4)w[1]=String(b*c+1);
  return mcq(6,'TH','Cho tam giác $ABC$ có $AB='+c+'$, $AC='+b+'$ và $\\widehat{A}='+A+'^{\\circ}$. Diện tích tam giác $ABC$ bằng','$'+ok+'$',w.map(function(x){return '$'+x+'$';}),
   '$S=\\frac{1}{2}AB\\cdot AC\\cdot\\sin A=\\frac{1}{2}\\cdot '+c+'\\cdot '+b+'\\cdot\\sin '+A+'^{\\circ}='+ok+'$.','Diện tích tam giác');
}
function g_R(){
  var A=pick([30,45,60,120,135,150]);var a=R(2,12);
  var sinT={30:'\\frac{1}{2}',150:'\\frac{1}{2}',45:'\\frac{\\sqrt{2}}{2}',135:'\\frac{\\sqrt{2}}{2}',60:'\\frac{\\sqrt{3}}{2}',120:'\\frac{\\sqrt{3}}{2}'}[A];
  // R = a/(2 sinA): 30->a ; 45 -> a/sqrt2 = a sqrt2/2 ; 60 -> a/sqrt3 = a sqrt3 /3
  function v(n,kind){if(kind===1)return String(n);if(kind===2){return n%2===0?(n/2===1?'':n/2)+'\\sqrt{2}':'\\frac{'+n+'\\sqrt{2}}{2}';}return n%3===0?(n/3===1?'':n/3)+'\\sqrt{3}':'\\frac{'+n+'\\sqrt{3}}{3}';}
  var kind=(A===30||A===150)?1:(A===45||A===135)?2:3;var ok=v(a,kind);
  var w=[v(2*a,kind),kind===1?String(a*2+1):String(a),kind===3?v(a,2):v(a,3)];
  return mcq(6,'TH','Cho tam giác $ABC$ có $BC='+a+'$ và $\\widehat{A}='+A+'^{\\circ}$. Bán kính $R$ của đường tròn ngoại tiếp tam giác $ABC$ bằng','$'+ok+'$',w.map(function(x){return '$'+x+'$';}),
   'Theo định lí sin: $\\frac{BC}{\\sin A}=2R\\Rightarrow R=\\frac{BC}{2\\sin A}=\\frac{'+a+'}{2\\cdot'+sinT+'}='+ok+'$.','Định lí sin');
}
function g_congthuc(){
  var forms=[['a^{2}=b^{2}+c^{2}-2bc\\cos A',['a^{2}=b^{2}+c^{2}+2bc\\cos A','a^{2}=b^{2}+c^{2}-bc\\cos A','a^{2}=b^{2}+c^{2}-2bc\\sin A']],
    ['\\frac{a}{\\sin A}=2R',['\\frac{a}{\\sin A}=R','\\frac{a}{\\cos A}=2R','\\frac{\\sin A}{a}=2R']],
    ['S=\\frac{1}{2}bc\\sin A',['S=\\frac{1}{2}ab\\sin A','S=bc\\sin A','S=\\frac{1}{2}bc\\cos A']],
    ['\\cos B=\\frac{a^{2}+c^{2}-b^{2}}{2ac}',['\\cos B=\\frac{a^{2}+b^{2}-c^{2}}{2ab}','\\cos B=\\frac{a^{2}+c^{2}-b^{2}}{ac}','\\cos B=\\frac{b^{2}+c^{2}-a^{2}}{2bc}']]];
  var f=pick(forms);
  return mcq(6,'NB','Cho tam giác $ABC$ có $BC=a$, $CA=b$, $AB=c$, $R$ là bán kính đường tròn ngoại tiếp và $S$ là diện tích. Khẳng định nào sau đây đúng?','$'+f[0]+'$',f[1].map(function(x){return '$'+x+'$';}),'Theo các hệ thức lượng trong tam giác: $'+f[0]+'$.','Công thức hệ thức lượng');
}
function sa_khoangcach(){
  for(var t=0;t<100;t++){var b=R(4,15)*10,c=R(4,15)*10,A=pick([40,50,55,65,70,75,80,100,110,115,125]);
    var a=Math.sqrt(b*b+c*c-2*b*c*Math.cos(A*Math.PI/180));var ans=round(a,1);if(fmt(ans).length>4)ans=Math.round(a);
    var d=fmt(ans).indexOf(',')>=0?'hàng phần mười':'hàng đơn vị';
    return sa(6,'VD','Để đo khoảng cách giữa hai điểm $B$ và $C$ ở hai bên một hồ nước, người ta chọn điểm $A$ và đo được $AB='+c+'$ m, $AC='+b+'$ m, $\\widehat{BAC}='+A+'^{\\circ}$. Tính khoảng cách $BC$ (đơn vị: mét, làm tròn kết quả đến '+d+').',ans,
     '$BC^{2}=AB^{2}+AC^{2}-2\\cdot AB\\cdot AC\\cdot\\cos'+A+'^{\\circ}='+c*c+'+'+b*b+'-2\\cdot'+c+'\\cdot'+b+'\\cos'+A+'^{\\circ}\\approx '+m(a*a,2)+'$. Suy ra $BC\\approx '+m(ans)+'$ m.','Ứng dụng thực tế');}
}
function sa_chieucao(){
  var d=R(3,9)*10,a=pick([25,30,35]),b=a+pick([10,15,20]);
  // C dinh, A,B thang hang voi chan D, AB=d, goc nang tai A la a, tai B la b (B gan hon)
  var BC=d*Math.sin(a*Math.PI/180)/Math.sin((b-a)*Math.PI/180);var h=BC*Math.sin(b*Math.PI/180);var ans=round(h,1);if(fmt(ans).length>4)ans=Math.round(h);
  return sa(6,'VD','Để đo chiều cao $CD$ của một ngọn tháp ($D$ là chân tháp), người ta chọn hai điểm $A$, $B$ thẳng hàng với $D$ trên mặt đất nằm ngang ($B$ nằm giữa $A$ và $D$) sao cho $AB='+d+'$ m. Tại $A$ và $B$ đo được góc nâng lên đỉnh $C$ lần lượt là $'+a+'^{\\circ}$ và $'+b+'^{\\circ}$. Tính chiều cao $CD$ của tháp (đơn vị: mét, làm tròn kết quả đến '+(fmt(ans).indexOf(',')>=0?'hàng phần mười':'hàng đơn vị')+').',ans,
   'Trong tam giác $ABC$: $\\widehat{ACB}='+b+'^{\\circ}-'+a+'^{\\circ}='+(b-a)+'^{\\circ}$. Theo định lí sin: $BC=\\frac{AB\\sin'+a+'^{\\circ}}{\\sin'+(b-a)+'^{\\circ}}\\approx '+m(BC,2)+'$ m. Trong tam giác vuông $BCD$: $CD=BC\\sin'+b+'^{\\circ}\\approx '+m(ans)+'$ m.','Ứng dụng thực tế');
}
function tf_tamgiac(){
  for(var t=0;t<200;t++){var b=R(3,10),c=R(3,10);var A=pick([60,120]);var k=A===60?-1:1;var a2=b*b+c*c+k*b*c;var r=Math.round(Math.sqrt(a2));if(r*r!==a2)continue;
    var a=r;var Sv=(b*c)+'\\sqrt{3}/4';var Snum=b*c;var Stxt=r3(Snum,4);
    var Rtxt=r3(a,3);
    var i1=maybe('$BC='+a+'$.','$BC='+(a+pick([-1,1]))+'$.');i1.push('$BC^{2}='+b*b+'+'+c*c+(k<0?'-':'+')+b*c+'='+a2+'\\Rightarrow BC='+a+'$.');
    var Sw=r3(Snum,2);
    var i2=maybe('Diện tích tam giác $ABC$ bằng $'+Stxt+'$.','Diện tích tam giác $ABC$ bằng $'+Sw+'$.');i2.push('$S=\\frac{1}{2}bc\\sin A=\\frac{1}{2}\\cdot'+c+'\\cdot'+b+'\\cdot\\frac{\\sqrt{3}}{2}='+Stxt+'$.');
    var Rw=r3(a,2);
    var i3=maybe('Bán kính đường tròn ngoại tiếp tam giác $ABC$ bằng $'+Rtxt+'$.','Bán kính đường tròn ngoại tiếp tam giác $ABC$ bằng $'+Rw+'$.');i3.push('$R=\\frac{BC}{2\\sin A}=\\frac{'+a+'}{\\sqrt{3}}='+Rtxt+'$.');
    // goc lon nhat: B hoac C tu?
    var big2=Math.max(b,c);var other=Math.min(b,c);var cosBig=(a2+other*other-big2*big2);var tu=cosBig<0;
    var nm=b>=c?'B':'C';
    var i4=[ 'Góc $'+nm+'$ là góc tù.',tu,'$\\cos '+nm+'=\\frac{'+'BC^{2}+'+(nm==='B'?'AB':'AC')+'^{2}-'+(nm==='B'?'AC':'AB')+'^{2}}{2\\cdot BC\\cdot '+(nm==='B'?'AB':'AC')+'}$ có tử số $'+a2+'+'+other*other+'-'+big2*big2+'='+cosBig+'$ '+(tu?'âm':'không âm')+' nên góc $'+nm+'$ '+(tu?'tù':'không tù')+'.'];
    if(A===120)i4=[ 'Góc $'+nm+'$ là góc tù.',false,'Tam giác có $\\widehat{A}=120^{\\circ}$ là góc tù nên các góc còn lại đều nhọn.'];
    return tf(6,'VD','Cho tam giác $ABC$ có $AB='+c+'$, $AC='+b+'$ và $\\widehat{BAC}='+A+'^{\\circ}$.',[i1,i2,i3,i4],'','Giải tam giác');}
  E('tftg');
}
/* ================== CHU DE 7, 8, 9: VECTO ================== */
function g_vecto_bang(){
  var L=letters(4);var A=L[0],B=L[1],C=L[2],D=L[3];var hinh=pick(['hình bình hành','hình chữ nhật','hình vuông','hình thoi']);
  var ask=pick([[A+B,D+C,[C+D,B+A,A+C]],[A+D,B+C,[C+B,D+A,B+D]],[B+A,C+D,[D+C,A+B,B+D]],[D+A,C+B,[B+C,A+D,A+C]]]);
  return mcq(7,'NB','Cho '+hinh+' $'+A+B+C+D+'$. Vectơ nào sau đây bằng vectơ $'+vec(ask[0])+'$?','$'+vec(ask[1])+'$',ask[2].map(function(x){return '$'+vec(x)+'$';}),
   'Trong '+hinh+' $'+A+B+C+D+'$ ta có $'+A+B+'\\parallel '+D+C+'$, $'+A+D+'\\parallel '+B+C+'$ và các cạnh đối bằng nhau. Hai vectơ bằng nhau khi cùng hướng và cùng độ dài, nên $'+vec(ask[0])+'='+vec(ask[1])+'$.','Hai vectơ bằng nhau');
}
function g_dem_vecto(){
  var n=R(3,6);var ok=n*(n-1);
  return mcq(7,'NB','Cho $'+n+'$ điểm phân biệt, trong đó không có ba điểm nào thẳng hàng. Số vectơ khác vectơ-không có điểm đầu và điểm cuối là hai trong các điểm đã cho là','$'+ok+'$',['$'+ok/2+'$','$'+n*n+'$','$'+(ok+n)+'$'].filter(function(x,i,a){return a.indexOf(x)===i;}).concat(['$'+(2*n)+'$']).slice(0,3),
   'Mỗi cặp điểm có thứ tự $(X;Y)$ với $X\\ne Y$ cho một vectơ $'+vec('XY')+'$. Số vectơ là $'+n+'\\cdot'+(n-1)+'='+ok+'$.','Đếm vectơ');
}
function g_chasles(){
  var L=letters(3);var A=L[0],B=L[1],C=L[2];
  var t=pick([[vec(A+B)+'+'+vec(B+C),vec(A+C),[vec(C+A),vec(B+A),vec(A+B)]],[vec(A+B)+'-'+vec(A+C),vec(C+B),[vec(B+C),vec(A+B),vec(C+A)]],[vec(C+A)+'+'+vec(A+B),vec(C+B),[vec(B+C),vec(A+C),vec(C+A)]],[vec(B+A)+'-'+vec(B+C),vec(C+A),[vec(A+C),vec(A+B),vec(B+C)]]]);
  return mcq(8,'NB','Cho ba điểm $'+A+','+B+','+C+'$ bất kì. Vectơ $'+t[0]+'$ bằng','$'+t[1]+'$',t[2].map(function(x){return '$'+x+'$';}),'Quy tắc ba điểm: $'+vec('XY')+'+'+vec('YZ')+'='+vec('XZ')+'$; quy tắc hiệu: $'+vec('OY')+'-'+vec('OX')+'='+vec('XY')+'$. Vậy $'+t[0]+'='+t[1]+'$.','Quy tắc ba điểm');
}
function g_dodai(){
  var a=R(2,9);var s=pick(['vuong','deu','cn']);
  if(s==='vuong'){var ok=a+'\\sqrt{2}';var q=pick([[vec('AB')+'+'+vec('AD'),'Theo quy tắc hình bình hành $'+vec('AB')+'+'+vec('AD')+'='+vec('AC')+'$'],[vec('AB')+'-'+vec('AD'),'Ta có $'+vec('AB')+'-'+vec('AD')+'='+vec('DB')+'$']]);
    return mcq(8,'TH','Cho hình vuông $ABCD$ cạnh $'+a+'$. Độ dài của vectơ $'+q[0]+'$ bằng','$'+ok+'$',['$'+2*a+'$','$'+a+'$','$'+(a%2===0?(a/2===1?'':a/2)+'\\sqrt{2}':'\\frac{'+a+'\\sqrt{2}}{2}')+'$'],q[1]+', độ dài bằng đường chéo hình vuông $'+ok+'$.','Độ dài tổng, hiệu vectơ');}
  if(s==='deu'){var q2=pick([[vec('AB')+'+'+vec('AC'),a+'\\sqrt{3}','Gọi $M$ là trung điểm $BC$: $'+vec('AB')+'+'+vec('AC')+'=2'+vec('AM')+'$, $AM=\\frac{'+a+'\\sqrt{3}}{2}$'],[vec('AB')+'-'+vec('AC'),String(a),'$'+vec('AB')+'-'+vec('AC')+'='+vec('CB')+'$, có độ dài bằng cạnh']]);
    var w=[String(2*a),q2[1]===String(a)?a+'\\sqrt{3}':String(a),'\\frac{'+a+'\\sqrt{3}}{2}'];
    return mcq(8,'TH','Cho tam giác đều $ABC$ cạnh $'+a+'$. Độ dài của vectơ $'+q2[0]+'$ bằng','$'+q2[1]+'$',w.map(function(x){return '$'+x+'$';}),q2[2]+'. Vậy độ dài bằng $'+q2[1]+'$.','Độ dài tổng, hiệu vectơ');}
  var T=pick([[3,4,5],[6,8,10],[5,12,13],[8,6,10]]);
  return mcq(8,'TH','Cho hình chữ nhật $ABCD$ có $AB='+T[0]+'$, $AD='+T[1]+'$. Độ dài của vectơ $'+vec('AB')+'+'+vec('AD')+'$ bằng','$'+T[2]+'$',['$'+(T[0]+T[1])+'$','$'+Math.abs(T[0]-T[1])+'$','$'+sq(T[0]*T[0]+T[1]*T[1]+T[0]*T[1])+'$'],'$'+vec('AB')+'+'+vec('AD')+'='+vec('AC')+'$, $AC=\\sqrt{'+T[0]+'^{2}+'+T[1]+'^{2}}='+T[2]+'$.','Độ dài tổng, hiệu vectơ');
}
function g_trungdiem_trongtam(){
  var t=pick([
    ['Cho $I$ là trung điểm của đoạn thẳng $AB$. Khẳng định nào sau đây đúng?',vec('IA')+'+'+vec('IB')+'='+'\\vec{0}',[vec('IA')+'='+vec('IB'),vec('AI')+'='+'2'+vec('AB'),vec('AB')+'='+vec('2IB').replace('2IB','IB')]],
    ['Cho $I$ là trung điểm của đoạn thẳng $AB$ và $M$ là điểm bất kì. Khẳng định nào sau đây đúng?',vec('MA')+'+'+vec('MB')+'=2'+vec('MI'),[vec('MA')+'+'+vec('MB')+'='+vec('MI'),vec('MA')+'+'+vec('MB')+'=\\frac{1}{2}'+vec('MI'),vec('MA')+'-'+vec('MB')+'=2'+vec('MI')]],
    ['Cho $G$ là trọng tâm tam giác $ABC$. Khẳng định nào sau đây đúng?',vec('GA')+'+'+vec('GB')+'+'+vec('GC')+'=\\vec{0}',[vec('GA')+'+'+vec('GB')+'='+vec('GC'),vec('AG')+'+'+vec('BG')+'+'+vec('CG')+'='+vec('AB'),vec('GA')+'+'+vec('GB')+'+'+vec('GC')+'=3'+vec('AG')]],
    ['Cho tam giác $ABC$ có trung tuyến $AM$ và trọng tâm $G$. Khẳng định nào sau đây đúng?',vec('AG')+'=\\frac{2}{3}'+vec('AM'),[vec('AG')+'=\\frac{1}{3}'+vec('AM'),vec('AG')+'=-\\frac{2}{3}'+vec('AM'),vec('AG')+'=\\frac{3}{2}'+vec('AM')]],
    ['Cho tam giác $ABC$ có trung tuyến $AM$ và trọng tâm $G$. Khẳng định nào sau đây đúng?',vec('GA')+'=-2'+vec('GM'),[vec('GA')+'=2'+vec('GM'),vec('GA')+'=-\\frac{1}{2}'+vec('GM'),vec('GA')+'=\\frac{2}{3}'+vec('AM')]]]);
  return mcq(9,'NB',t[0],'$'+t[1]+'$',t[2].map(function(x){return '$'+x+'$';}),'Tính chất trung điểm và trọng tâm: $'+t[1]+'$.','Trung điểm, trọng tâm');
}
function g_trongtam_dodai(){
  var BC=R(2,8)*3;var ok=BC/3;
  return mcq(9,'TH','Gọi $G$ là trọng tâm tam giác $ABC$ vuông tại $A$ có cạnh huyền $BC='+BC+'$. Độ dài vectơ $'+vec('GB')+'+'+vec('GC')+'$ bằng','$'+ok+'$',['$'+m(BC/2)+'$','$'+m(2*BC/3)+'$','$'+m(BC/6)+'$'],
   'Gọi $M$ là trung điểm $BC$: $'+vec('GB')+'+'+vec('GC')+'=2'+vec('GM')+'$. Mà $AM=\\frac{BC}{2}='+m(BC/2)+'$, $GM=\\frac{1}{3}AM='+m(BC/6)+'$. Vậy độ dài bằng $2GM='+ok+'$.','Độ dài vectơ');
}
function sa_hopluc(){
  for(var t=0;t<50;t++){var F1=R(3,15)*10,F2=R(3,15)*10,a=pick([30,45,60,90,120]);var F=Math.sqrt(F1*F1+F2*F2+2*F1*F2*Math.cos(a*Math.PI/180));var ans=round(F,1);if(fmt(ans).length>4)ans=Math.round(F);
    return sa(8,'VD','Hai lực $'+vec('F_1')+'$, $'+vec('F_2')+'$ cùng tác dụng vào một vật tại điểm $O$, có độ lớn lần lượt là $'+F1+'$ N và $'+F2+'$ N, góc giữa hai lực bằng $'+a+'^{\\circ}$. Tính độ lớn hợp lực (đơn vị: N, làm tròn kết quả đến '+(fmt(ans).indexOf(',')>=0?'hàng phần mười':'hàng đơn vị')+').',ans,
     '$|'+vec('F')+'|^{2}=F_1^{2}+F_2^{2}+2F_1F_2\\cos'+a+'^{\\circ}='+F1*F1+'+'+F2*F2+'+2\\cdot'+F1+'\\cdot'+F2+'\\cos'+a+'^{\\circ}$, suy ra $|'+vec('F')+'|\\approx '+m(ans)+'$ N.','Hợp lực');}
}
/* ================== CHU DE 10: TOA DO ================== */
function P(){return [R(-6,6),R(-6,6)];}
function pTx(p){return pt(p[0],p[1]);}
function g_toado_vecto(){
  var A=P(),B=P();if(A[0]===B[0]&&A[1]===B[1])B[0]++;var v=[B[0]-A[0],B[1]-A[1]];
  var w=[[A[0]-B[0],A[1]-B[1]],[A[0]+B[0],A[1]+B[1]],[v[1],v[0]],[B[0]-A[0],A[1]-B[1]]];
  var ws=w.map(pTx).filter(function(s,i,a){return a.indexOf(s)===i&&s!==pTx(v);}).slice(0,3);
  return mcq(10,'NB','Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A'+pTx(A)+'$ và $B'+pTx(B)+'$. Tọa độ của vectơ $'+vec('AB')+'$ là','$'+pTx(v)+'$',ws.map(function(s){return '$'+s+'$';}),
   '$'+vec('AB')+'=(x_B-x_A;\\,y_B-y_A)='+pTx(v)+'$.','Tọa độ vectơ');
}
function g_trungdiem_toado(){
  var A=[R(-6,6),R(-6,6)],B=[A[0]+2*R(-4,4),A[1]+2*R(-4,4)];if(A[0]===B[0]&&A[1]===B[1])B[0]+=2;var I=[(A[0]+B[0])/2,(A[1]+B[1])/2];
  var w=[[B[0]-A[0],B[1]-A[1]],[(B[0]-A[0])/2,(B[1]-A[1])/2],[A[0]+B[0],A[1]+B[1]],[I[1],I[0]]].map(pTx).filter(function(s,i,a){return a.indexOf(s)===i&&s!==pTx(I);}).slice(0,3);
  return mcq(10,'NB','Trong mặt phẳng tọa độ $Oxy$, cho $A'+pTx(A)+'$ và $B'+pTx(B)+'$. Tọa độ trung điểm $I$ của đoạn thẳng $AB$ là','$I'+pTx(I)+'$',w.map(function(s){return '$I'+s+'$';}),'$x_I=\\frac{x_A+x_B}{2}='+I[0]+'$, $y_I=\\frac{y_A+y_B}{2}='+I[1]+'$.','Tọa độ trung điểm');
}
function g_trongtam_toado(){
  for(var t=0;t<100;t++){var A=P(),B=P(),C=P();var sx=A[0]+B[0]+C[0],sy=A[1]+B[1]+C[1];if(sx%3||sy%3)continue;if((B[0]-A[0])*(C[1]-A[1])===(B[1]-A[1])*(C[0]-A[0]))continue;
    var G=[sx/3,sy/3];var w=[[sx,sy],[G[1],G[0]],[-G[0],G[1]+1],[G[0]+1,-G[1]]].map(pTx).filter(function(s,i,a){return a.indexOf(s)===i&&s!==pTx(G);}).slice(0,3);
    return mcq(10,'NB','Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A'+pTx(A)+'$, $B'+pTx(B)+'$, $C'+pTx(C)+'$. Tọa độ trọng tâm $G$ của tam giác là','$G'+pTx(G)+'$',w.map(function(s){return '$G'+s+'$';}),'$x_G=\\frac{'+A[0]+'+'+'('+B[0]+')+('+C[0]+')}{3}='+G[0]+'$, $y_G=\\frac{'+A[1]+'+('+B[1]+')+('+C[1]+')}{3}='+G[1]+'$.','Tọa độ trọng tâm');}
}
function g_tohop(){
  var a=[nz(-5,5),nz(-5,5)],b=[nz(-5,5),nz(-5,5)];var h=nz(-3,3),k=nz(-3,3);if(h===1&&k===1)h=2;var u=[h*a[0]+k*b[0],h*a[1]+k*b[1]];
  var w=[[h*a[0]-k*b[0],h*a[1]-k*b[1]],[a[0]+b[0],a[1]+b[1]],[h*a[0]+k*b[1],h*a[1]+k*b[0]],[k*a[0]+h*b[0],k*a[1]+h*b[1]]].map(pTx).filter(function(s,i,arr){return arr.indexOf(s)===i&&s!==pTx(u);}).slice(0,3);
  var ex=(h===1?'':h===-1?'-':h)+'\\vec{a}'+(k>0?'+':'-')+(Math.abs(k)===1?'':Math.abs(k))+'\\vec{b}';
  return mcq(10,'TH','Trong mặt phẳng tọa độ $Oxy$, cho $\\vec{a}='+pTx(a)+'$ và $\\vec{b}='+pTx(b)+'$. Tọa độ của vectơ $\\vec{u}='+ex+'$ là','$'+pTx(u)+'$',w.map(function(s){return '$'+s+'$';}),
   '$\\vec{u}=\\left('+h+'\\cdot('+a[0]+')+('+k+')\\cdot('+b[0]+');\\,'+h+'\\cdot('+a[1]+')+('+k+')\\cdot('+b[1]+')\\right)='+pTx(u)+'$.','Biểu thức tọa độ');
}
function g_ij(){var x=nz(-9,9),y=nz(-9,9);var e=(x===1?'':x===-1?'-':x)+'\\vec{i}'+(y>0?'+':'-')+(Math.abs(y)===1?'':Math.abs(y))+'\\vec{j}';
  var w=[[y,x],[-x,y],[x,-y],[-x,-y]].map(pTx).filter(function(s,i,a){return a.indexOf(s)===i&&s!==pTx([x,y]);}).slice(0,3);
  return mcq(10,'NB','Trong mặt phẳng tọa độ $Oxy$, cho $\\vec{u}='+e+'$. Tọa độ của vectơ $\\vec{u}$ là','$'+pTx([x,y])+'$',w.map(function(s){return '$'+s+'$';}),'$\\vec{u}=x\\vec{i}+y\\vec{j}\\Leftrightarrow\\vec{u}=(x;\\,y)$, nên $\\vec{u}='+pTx([x,y])+'$.','Tọa độ vectơ');}
function g_dodai_toado(){var T=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[1,1,null],[2,3,null],[1,2,null]]);var A=P();var B=[A[0]+pick([1,-1])*T[0],A[1]+pick([1,-1])*T[1]];var L=T[0]*T[0]+T[1]*T[1];var ok=sq(L);
  var w=[String(T[0]+T[1]),String(L),sq(L+2*T[0]*T[1]+1)||'\\sqrt{2}'].filter(function(s,i,a){return a.indexOf(s)===i&&s!==ok;});while(w.length<3)w.push(String(L+w.length));
  return mcq(10,'TH','Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A'+pTx(A)+'$ và $B'+pTx(B)+'$. Độ dài đoạn thẳng $AB$ bằng','$'+ok+'$',w.slice(0,3).map(function(s){return '$'+s+'$';}),'$AB=\\sqrt{(x_B-x_A)^{2}+(y_B-y_A)^{2}}=\\sqrt{'+T[0]*T[0]+'+'+T[1]*T[1]+'}='+ok+'$.','Độ dài đoạn thẳng');}
function g_hbh(){var A=P(),B=P(),C=P();if((B[0]-A[0])*(C[1]-A[1])===(B[1]-A[1])*(C[0]-A[0]))C[1]+=3;var D=[A[0]+C[0]-B[0],A[1]+C[1]-B[1]];
  var w=[[B[0]+C[0]-A[0],B[1]+C[1]-A[1]],[A[0]+B[0]-C[0],A[1]+B[1]-C[1]],[B[0]-A[0]+C[0]+1,D[1]-1]].map(pTx).filter(function(s,i,a){return a.indexOf(s)===i&&s!==pTx(D);});while(w.length<3)w.push(pTx([D[0]+w.length+2,D[1]]));
  return mcq(10,'TH','Trong mặt phẳng tọa độ $Oxy$, cho ba điểm $A'+pTx(A)+'$, $B'+pTx(B)+'$, $C'+pTx(C)+'$. Tọa độ điểm $D$ để tứ giác $ABCD$ là hình bình hành là','$D'+pTx(D)+'$',w.slice(0,3).map(function(s){return '$D'+s+'$';}),'$ABCD$ là hình bình hành $\\Leftrightarrow '+vec('AD')+'='+vec('BC')+'$ $\\Leftrightarrow D=A+C-B='+pTx(D)+'$.','Hình bình hành');}
function tf_toado(){
  var A=P(),B=P(),C=P();while((B[0]-A[0])*(C[1]-A[1])===(B[1]-A[1])*(C[0]-A[0])){B=P();C=P();}
  var AB=[B[0]-A[0],B[1]-A[1]],AC=[C[0]-A[0],C[1]-A[1]];var M=[(B[0]+C[0])/2,(B[1]+C[1])/2];
  var i1=maybe('$'+vec('AB')+'='+pTx(AB)+'$.','$'+vec('AB')+'='+pTx([-AB[0],-AB[1]])+'$.');if(AB[0]===0&&AB[1]===0)i1=['$'+vec('AB')+'='+pTx(AB)+'$.',true];i1.push('$'+vec('AB')+'=(x_B-x_A;\\,y_B-y_A)='+pTx(AB)+'$.');
  var i2=maybe('Trung điểm của đoạn $BC$ là $M'+pTx(M.map(function(x){return m(x);}))+'$.','Trung điểm của đoạn $BC$ là $M'+pTx([m(M[0]+1),m(M[1])])+'$.');i2.push('$M=\\left(\\frac{'+B[0]+'+('+C[0]+')}{2};\\,\\frac{'+B[1]+'+('+C[1]+')}{2}\\right)='+pTx(M.map(function(x){return m(x);}))+'$.');
  var dot=AB[0]*AC[0]+AB[1]*AC[1];var i3=maybe('$'+vec('AB')+'\\cdot'+vec('AC')+'='+dot+'$.','$'+vec('AB')+'\\cdot'+vec('AC')+'='+(dot+pick([-2,2,-1]))+'$.');i3.push('$'+vec('AC')+'='+pTx(AC)+'$, $'+vec('AB')+'\\cdot'+vec('AC')+'='+AB[0]+'\\cdot('+AC[0]+')+('+AB[1]+')\\cdot('+AC[1]+')='+dot+'$.');
  var D=[A[0]+C[0]-B[0],A[1]+C[1]-B[1]];var i4=maybe('Tứ giác $ABCD$ là hình bình hành khi $D'+pTx(D)+'$.','Tứ giác $ABCD$ là hình bình hành khi $D'+pTx([B[0]+C[0]-A[0],B[1]+C[1]-A[1]])+'$.');i4.push('$'+vec('AD')+'='+vec('BC')+'\\Rightarrow D=A+C-B='+pTx(D)+'$.');
  return tf(10,'TH','Trong mặt phẳng tọa độ $Oxy$, cho ba điểm $A'+pTx(A)+'$, $B'+pTx(B)+'$, $C'+pTx(C)+'$.',[i1,i2,i3,i4],'','Tọa độ điểm, vectơ');
}
/* ================== CHU DE 11: TICH VO HUONG ================== */
function g_tichvh_toado(){var u=[nz(-6,6),nz(-6,6)],v=[nz(-6,6),nz(-6,6)];var d=u[0]*v[0]+u[1]*v[1];
  var w=[u[0]*v[0]-u[1]*v[1],u[0]*v[1]+u[1]*v[0],-d,d+1].filter(function(x,i,a){return a.indexOf(x)===i&&x!==d;}).slice(0,3);
  return mcq(11,'NB','Trong mặt phẳng tọa độ $Oxy$, cho $\\vec{u}='+pTx(u)+'$ và $\\vec{v}='+pTx(v)+'$. Tích vô hướng $\\vec{u}\\cdot\\vec{v}$ bằng','$'+d+'$',w.map(function(x){return '$'+x+'$';}),'$\\vec{u}\\cdot\\vec{v}=x x\'+y y\'='+u[0]+'\\cdot('+v[0]+')+('+u[1]+')\\cdot('+v[1]+')='+d+'$.','Tích vô hướng theo tọa độ');}
function g_tichvh_goc(){var a=R(2,8),b=R(2,8);var A=pick([0,30,45,60,90,120,135,150,180]);var cs={0:'1',30:'\\frac{\\sqrt{3}}{2}',45:'\\frac{\\sqrt{2}}{2}',60:'\\frac{1}{2}',90:'0',120:'-\\frac{1}{2}',135:'-\\frac{\\sqrt{2}}{2}',150:'-\\frac{\\sqrt{3}}{2}',180:'-1'}[A];
  var k=a*b;function val(ang){var sgn=ang>90?-1:1;var base=Math.min(ang,180-ang);if(ang===90)return '0';if(base===0)return String(sgn*k);if(base===60)return frac(sgn*k,2);if(base===45)return (sgn<0?'-':'')+(k%2===0?(k/2===1?'':k/2)+'\\sqrt{2}':'\\frac{'+k+'\\sqrt{2}}{2}');return (sgn<0?'-':'')+(k%2===0?(k/2===1?'':k/2)+'\\sqrt{3}':'\\frac{'+k+'\\sqrt{3}}{2}');}
  var ok=val(A);var others=[0,30,45,60,90,120,135,150,180].filter(function(x){return x!==A;}).map(val).filter(function(s,i,arr){return arr.indexOf(s)===i&&s!==ok;});
  var w=shuf(others).slice(0,3);
  return mcq(11,'TH','Cho hai vectơ $\\vec{a},\\vec{b}$ có $|\\vec{a}|='+a+'$, $|\\vec{b}|='+b+'$ và $(\\vec{a},\\vec{b})='+A+'^{\\circ}$. Tích vô hướng $\\vec{a}\\cdot\\vec{b}$ bằng','$'+ok+'$',w.map(function(s){return '$'+s+'$';}),'$\\vec{a}\\cdot\\vec{b}=|\\vec{a}|\\cdot|\\vec{b}|\\cos(\\vec{a},\\vec{b})='+a+'\\cdot'+b+'\\cdot'+cs+'='+ok+'$.','Tích vô hướng theo định nghĩa');}
function g_goc_toado(){
  var pairs=[[[1,1],[0,1],45],[[1,0],[1,1],45],[[1,Math.sqrt(3)],[-1,Math.sqrt(3)],60],[[1,2],[2,-1],90],[[2,1],[-1,2],90],[[1,1],[-1,0],135],[[1,0],[-1,1],135],[[3,1],[-1,3],90],[[1,-1],[-1,1],180],[[2,2],[3,3],0],[[1,3],[2,1],45],[[1,-2],[3,1],45],[[2,1],[-3,1],135],[[1,2],[-3,-1],135]];
  var p=pick(pairs);var s=R(1,3);var u=p[0].map(function(x){return x*s;});var v=p[1];
  function t(x){if(Math.abs(x-Math.round(x))<1e-9)return String(Math.round(x));return (x<0?'-':'')+(Math.abs(Math.abs(x)/Math.sqrt(3)-1)<1e-9?'':Math.round(Math.abs(x)/Math.sqrt(3)))+'\\sqrt{3}';}
  var ok=p[2];var w=shuf([0,30,45,60,90,120,135,150,180].filter(function(x){return x!==ok;})).slice(0,3);
  return mcq(11,'TH','Trong mặt phẳng tọa độ $Oxy$, cho $\\vec{a}='+pt(t(u[0]),t(u[1]))+'$ và $\\vec{b}='+pt(t(v[0]),t(v[1]))+'$. Góc giữa hai vectơ $\\vec{a}$ và $\\vec{b}$ bằng','$'+ok+'^{\\circ}$',w.map(function(x){return '$'+x+'^{\\circ}$';}),
   '$\\cos(\\vec{a},\\vec{b})=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\cdot|\\vec{b}|}$ tính được bằng $'+(ok===0?'1':ok===45?'\\frac{\\sqrt{2}}{2}':ok===60?'\\frac{1}{2}':ok===90?'0':ok===135?'-\\frac{\\sqrt{2}}{2}':'-1')+'$, nên góc giữa hai vectơ bằng $'+ok+'^{\\circ}$.','Góc giữa hai vectơ');
}
function g_vuonggoc(){var a=nz(-5,5),b=nz(-5,5),c=nz(-4,4);var mm=R(-6,6);var d=-(a*c)/(b)||0; // u=(a;b), v=(c; m) => ac+bm=0 -> m=-ac/b
  for(var t=0;t<100;t++){a=nz(-5,5);b=nz(-5,5);c=nz(-5,5);if((a*c)%b===0)break;}
  var mv=-(a*c)/b;var w=[-mv,mv+1,mv===0?2:2*mv].filter(function(x,i,arr){return arr.indexOf(x)===i&&x!==mv;});while(w.length<3)w.push(mv+w.length+2);
  return mcq(11,'TH','Trong mặt phẳng tọa độ $Oxy$, cho $\\vec{u}='+pTx([a,b])+'$ và $\\vec{v}='+pTx([c,'m'])+'$. Giá trị của $m$ để $\\vec{u}\\perp\\vec{v}$ là','$m='+mv+'$',w.slice(0,3).map(function(x){return '$m='+x+'$';}),'$\\vec{u}\\perp\\vec{v}\\Leftrightarrow '+a+'\\cdot('+c+')+('+b+')m=0\\Leftrightarrow m='+mv+'$.','Hai vectơ vuông góc');}
function sa_cong(){var F=R(2,30)*10,d=R(2,25)*(RNG()<.5?1:10),a=pick([30,45,60]);var A=F*d*Math.cos(a*Math.PI/180);var ans=Math.round(A);if(fmt(ans).length>4){d=R(2,15);A=F*d*Math.cos(a*Math.PI/180);ans=Math.round(A);}if(fmt(ans).length>4)return sa_cong();
  return sa(11,'VD','Một người kéo một thùng hàng trượt trên sàn nằm ngang bằng một lực có độ lớn $'+F+'$ N, hướng của lực hợp với hướng chuyển động một góc $'+a+'^{\\circ}$. Tính công của lực khi thùng hàng dịch chuyển được $'+d+'$ m (đơn vị: J, làm tròn kết quả đến hàng đơn vị).',ans,
   '$A=\\vec{F}\\cdot\\vec{d}=F\\cdot d\\cdot\\cos'+a+'^{\\circ}='+F+'\\cdot'+d+'\\cdot\\cos'+a+'^{\\circ}'+ap(A,ans)+ans+'$ (J).','Công của lực');}
function sa_tichvh(){var A=P(),B=P(),C=P();var AB=[B[0]-A[0],B[1]-A[1]],AC=[C[0]-A[0],C[1]-A[1]];var d=AB[0]*AC[0]+AB[1]*AC[1];
  return sa(11,'TH','Trong mặt phẳng tọa độ $Oxy$, cho ba điểm $A'+pTx(A)+'$, $B'+pTx(B)+'$, $C'+pTx(C)+'$. Tính tích vô hướng $'+vec('AB')+'\\cdot'+vec('AC')+'$.',d,'$'+vec('AB')+'='+pTx(AB)+'$, $'+vec('AC')+'='+pTx(AC)+'$, nên $'+vec('AB')+'\\cdot'+vec('AC')+'='+AB[0]+'\\cdot('+AC[0]+')+('+AB[1]+')\\cdot('+AC[1]+')='+d+'$.','Tích vô hướng theo tọa độ');}
function sa_diemtruc(){ // M tren Ox (y=0) sao cho |pMA+qMB| nho nhat
  for(var t=0;t<100;t++){var A=P(),B=P();var p=R(1,3),q=R(1,3);var s=p+q;var Ix=(p*A[0]+q*B[0])/s,Iy=(p*A[1]+q*B[1])/s;if(Math.abs(Ix-Math.round(Ix))>1e-9)continue;var axis=pick(['Ox','Oy']);
    var M=axis==='Ox'?[Ix,0]:[0,Iy];if(axis==='Oy'&&Math.abs(Iy-Math.round(Iy))>1e-9)continue;var S=2*M[0]+M[1];
    return sa(10,'VD','Trong mặt phẳng tọa độ $Oxy$, cho $A'+pTx(A)+'$ và $B'+pTx(B)+'$. Điểm $M(x_0;\\,y_0)$ thuộc trục $'+axis+'$ sao cho $\\left|'+(p===1?'':p)+vec('MA')+'+'+(q===1?'':q)+vec('MB')+'\\right|$ nhỏ nhất. Tính $S=2x_0+y_0$.',S,
      'Gọi $I$ thỏa mãn $'+(p===1?'':p)+vec('IA')+'+'+(q===1?'':q)+vec('IB')+'=\\vec{0}$, ta có $I\\left('+m(Ix)+';\\,'+frac(p*A[1]+q*B[1],s)+'\\right)$ và $'+(p===1?'':p)+vec('MA')+'+'+(q===1?'':q)+vec('MB')+'='+s+vec('MI')+'$. Độ dài nhỏ nhất khi $M$ là hình chiếu của $I$ trên $'+axis+'$: $M'+pTx(M.map(function(x){return m(x);}))+'$. Vậy $S='+S+'$.','Cực trị vectơ');}
  E('diemtruc');
}
/* ================== CHU DE 12: SO GAN DUNG ================== */
function roundTo(x,p){return Math.round(x/p)*p;}
function g_quytron_d(){
  for(var t=0;t<100;t++){var kind=R(0,1);
    if(kind===0){var a=R(1000000,9999999);var dexp=pick([1,2]);var d=pick([1,2,3,5])*Math.pow(10,dexp);var p=Math.pow(10,dexp+1);var ok=roundTo(a,p);
      var w=[roundTo(a,p/10),Math.floor(a/p)*p===ok?ok+p:Math.floor(a/p)*p,roundTo(a,p*10)].filter(function(x,i,arr){return arr.indexOf(x)===i&&x!==ok;});if(w.length<3)continue;
      return mcq(12,'TH','Cho số gần đúng $a='+big(a)+'$ với độ chính xác $d='+d+'$. Số quy tròn của $a$ là','$'+big(ok)+'$',w.map(function(x){return '$'+big(x)+'$';}),'Độ chính xác $d='+d+'$ ở hàng '+(dexp===1?'chục':'trăm')+' nên ta quy tròn $a$ đến hàng '+(dexp===1?'trăm':'nghìn')+': $'+big(ok)+'$.','Quy tròn theo độ chính xác');}
    var ip=R(1,99);var dec=R(1000,9999);var a2=ip+dec/10000;var dx=pick([2,3]);var d2=pick([1,2,5])*Math.pow(10,-dx);var p2=Math.pow(10,-(dx-1));var ok2=round(roundTo(a2,p2),dx-1);
    var w2=[round(roundTo(a2,p2/10),dx),round(Math.floor(a2/p2+1e-9)*p2,dx-1)===ok2?round(ok2+p2,dx-1):round(Math.floor(a2/p2+1e-9)*p2,dx-1),round(roundTo(a2,p2*10),dx-2)].filter(function(x,i,arr){return arr.indexOf(x)===i&&x!==ok2;});if(w2.length<3)continue;
    var hang=['','phần mười','phần trăm','phần nghìn'];
    return mcq(12,'TH','Cho số gần đúng $a='+m(a2)+'$ với độ chính xác $d='+m(d2)+'$. Số quy tròn của $a$ là','$'+m(ok2)+'$',w2.map(function(x){return '$'+m(x)+'$';}),'Độ chính xác $d='+m(d2)+'$ ở hàng '+hang[dx]+' nên ta quy tròn $a$ đến hàng '+hang[dx-1]+': $'+m(ok2)+'$.','Quy tròn theo độ chính xác');}
}
function g_quytron_hang(){var a=R(1,99)+R(10000,99999)/100000;var h=pick([1,2,3]);var ok=round(a,h);var hang=['','phần mười','phần trăm','phần nghìn'];
  var tr=Math.floor(a*Math.pow(10,h))/Math.pow(10,h);var w=[ok===tr?round(tr+Math.pow(10,-h),h):tr,round(a,h+1),round(a,h===1?2:h-1)].filter(function(x,i,arr){return arr.indexOf(x)===i&&x!==ok;});if(w.length<3)return g_quytron_hang();
  return mcq(12,'NB','Quy tròn số $'+m(a)+'$ đến hàng '+hang[h]+' ta được số','$'+m(ok,h)+'$',w.map(function(x){return '$'+m(x)+'$';}),'Xét chữ số ngay sau hàng '+hang[h]+': nếu nhỏ hơn $5$ thì giữ nguyên, nếu lớn hơn hoặc bằng $5$ thì cộng thêm một đơn vị. Kết quả $'+m(ok,h)+'$.','Quy tròn số');}
/* ================== CHU DE 13, 14: THONG KE ================== */
function srt(a){return a.slice().sort(function(x,y){return x-y;});}
function mean(a){return a.reduce(function(s,x){return s+x;},0)/a.length;}
function median(a){var s=srt(a),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;}
function quart(a){var s=srt(a),n=s.length;var lo=s.slice(0,Math.floor(n/2)),hi=s.slice(Math.ceil(n/2));return [median(lo),median(s),median(hi)];}
function vari(a){var mu=mean(a);return a.reduce(function(s,x){return s+(x-mu)*(x-mu);},0)/a.length;}
function list(a){return a.map(function(x){return m(x);}).join(';\\ ');}
function dataNice(n,lo,hi,needMeanInt){for(var t=0;t<500;t++){var a=[];for(var i=0;i<n;i++)a.push(R(lo,hi));if(needMeanInt&&a.reduce(function(s,x){return s+x;},0)%n)continue;return a;}E('data');}
var CTX=[['điểm kiểm tra môn Toán của','học sinh','',[4,10]],['số giờ tự học trong một tuần của','học sinh','giờ',[5,20]],['số cuốn sách đọc trong một năm của','bạn','cuốn',[2,15]],['chiều cao (đơn vị: cm) của','học sinh','cm',[150,175]],['cân nặng (đơn vị: kg) của','học sinh','kg',[40,60]],['số sản phẩm làm được trong một ngày của','công nhân','sản phẩm',[20,40]]];
function g_trungbinh(){var c=pick(CTX);var n=R(6,10);var a=dataNice(n,c[3][0],c[3][1],RNG()<.6);var mu=mean(a);var ans=round(mu,1);
  var w=[round(median(a),1),round(mu+pick([0.5,1,-1]),1),round(a.reduce(function(s,x){return s+x;},0)/(n-1),1)].filter(function(x,i,arr){return arr.indexOf(x)===i&&x!==ans;});while(w.length<3)w.push(round(ans+w.length+1.5,1));
  return mcq(13,'NB','Cho mẫu số liệu về '+c[0]+' '+n+' '+c[1]+': $'+list(a)+'$. Số trung bình của mẫu số liệu (làm tròn đến hàng phần mười) là','$'+m(ans)+'$',w.slice(0,3).map(function(x){return '$'+m(x)+'$';}),'$\\overline{x}=\\frac{'+a.reduce(function(s,x){return s+x;},0)+'}{'+n+'}'+ap(mu,ans)+m(ans)+'$.','Số trung bình');}
function g_trungvi(){var c=pick(CTX);var n=R(7,10);var a=dataNice(n,c[3][0],c[3][1]);var md=median(a);var mu=round(mean(a),1);
  var s=srt(a);var w=[s[Math.floor(n/2)-1],s[Math.floor(n/2)+1]||s[0],mu].filter(function(x,i,arr){return arr.indexOf(x)===i&&x!==md;});while(w.length<3)w.push(md+w.length+1);
  return mcq(13,'TH','Cho mẫu số liệu về '+c[0]+' '+n+' '+c[1]+': $'+list(a)+'$. Trung vị của mẫu số liệu là','$'+m(md)+'$',w.slice(0,3).map(function(x){return '$'+m(x)+'$';}),'Sắp xếp theo thứ tự không giảm: $'+list(s)+'$. Cỡ mẫu $n='+n+'$ '+(n%2?'lẻ nên trung vị là số ở vị trí thứ $'+(n+1)/2+'$':'chẵn nên trung vị là trung bình cộng hai số ở vị trí thứ $'+n/2+'$ và $'+(n/2+1)+'$')+': $M_e='+m(md)+'$.','Trung vị');}
function g_mot(){var vals=srt(shuf([36,37,38,39,40,41,42]).slice(0,R(5,6)));var fr=vals.map(function(){return R(3,40);});var mx=Math.max.apply(null,fr);if(fr.filter(function(f){return f===mx;}).length>1)return g_mot();var mo=vals[fr.indexOf(mx)];
  var w=[mx,vals[(fr.indexOf(mx)+1)%vals.length],vals[(fr.indexOf(mx)+2)%vals.length]].filter(function(x,i,arr){return arr.indexOf(x)===i&&x!==mo;});while(w.length<3)w.push(mo+10+w.length);
  return mcq(13,'NB','Số đôi giày bán được trong một tháng của một cửa hàng theo cỡ giày như sau:\n|Cỡ giày|'+vals.join('|')+'|\n|Số đôi|'+fr.join('|')+'|\nMốt của mẫu số liệu là','$'+mo+'$',w.slice(0,3).map(function(x){return '$'+x+'$';}),'Mốt là giá trị có tần số lớn nhất. Cỡ $'+mo+'$ có tần số lớn nhất là $'+mx+'$ nên $M_o='+mo+'$.','Mốt');}
function g_tb_bang(){for(var t=0;t<300;t++){var vals=srt(shuf([5,6,7,8,9,10]).slice(0,5));var fr=vals.map(function(){return R(1,12);});var n=fr.reduce(function(s,x){return s+x;},0);var S=vals.reduce(function(s,x,i){return s+x*fr[i];},0);var mu=S/n;if(Math.abs(mu*10-Math.round(mu*10))>1e-9&&RNG()<.7)continue;var ans=round(mu,1);
  var w=[round(mean(vals),1),round(S/(n-1),1),round(ans+pick([0.3,-0.3,0.5]),1)].filter(function(x,i,arr){return arr.indexOf(x)===i&&x!==ans;});if(w.length<3)continue;
  return mcq(13,'TH','Điểm kiểm tra của một nhóm học sinh được cho trong bảng sau:\n|Điểm|'+vals.join('|')+'|\n|Số học sinh|'+fr.join('|')+'|\nSố trung bình của mẫu số liệu (làm tròn đến hàng phần mười) là','$'+m(ans)+'$',w.map(function(x){return '$'+m(x)+'$';}),'$\\overline{x}=\\frac{'+vals.map(function(v,i){return v+'\\cdot'+fr[i];}).join('+')+'}{'+n+'}=\\frac{'+S+'}{'+n+'}'+ap(mu,ans)+m(ans)+'$.','Số trung bình từ bảng tần số');}}
function g_khoangbt(){var c=pick(CTX);var n=R(6,10);var a=dataNice(n,c[3][0],c[3][1]);var r=Math.max.apply(null,a)-Math.min.apply(null,a);if(r<3)return g_khoangbt();var q=quart(a);
  var w=[q[2]-q[0],Math.max.apply(null,a),r+1,r-1].filter(function(x,i,arr){return arr.indexOf(x)===i&&x!==r;}).slice(0,3);
  return mcq(14,'NB','Cho mẫu số liệu về '+c[0]+' '+n+' '+c[1]+': $'+list(a)+'$. Khoảng biến thiên của mẫu số liệu là','$'+m(r)+'$',w.map(function(x){return '$'+m(x)+'$';}),'$R=x_{\\max}-x_{\\min}='+Math.max.apply(null,a)+'-'+Math.min.apply(null,a)+'='+r+'$.','Khoảng biến thiên');}
function g_tuphanvi(){var c=pick(CTX);var n=R(8,11);var a=dataNice(n,c[3][0],c[3][1]);var q=quart(a);var iq=q[2]-q[0];var s=srt(a);
  var w=[s[n-1]-s[0],q[2]-q[1],q[1]-q[0],iq+1].filter(function(x,i,arr){return arr.indexOf(x)===i&&x!==iq;}).slice(0,3);if(w.length<3)return g_tuphanvi();
  return mcq(14,'TH','Cho mẫu số liệu: $'+list(a)+'$. Khoảng tứ phân vị của mẫu số liệu là','$'+m(iq)+'$',w.map(function(x){return '$'+m(x)+'$';}),'Sắp xếp: $'+list(s)+'$. $Q_1='+m(q[0])+'$, $Q_3='+m(q[2])+'$. Khoảng tứ phân vị $\\Delta_Q=Q_3-Q_1='+m(iq)+'$.','Khoảng tứ phân vị');}
function g_phuongsai(){for(var t=0;t<300;t++){var n=R(4,6);var a=dataNice(n,1,12,true);var v=vari(a);if(Math.abs(v*100-Math.round(v*100))>1e-9)continue;if(v===0)continue;
  var w=[round(Math.sqrt(v),2),round(v*n/(n-1),2),round(v+1,2)].filter(function(x,i,arr){return arr.indexOf(x)===i&&x!==v;});if(w.length<3)continue;
  return mcq(14,'TH','Cho mẫu số liệu: $'+list(a)+'$. Phương sai của mẫu số liệu bằng','$'+m(v)+'$',w.map(function(x){return '$'+m(x)+'$';}),'$\\overline{x}='+m(mean(a))+'$. $s^{2}=\\frac{1}{'+n+'}\\left['+a.map(function(x){return '('+x+'-'+m(mean(a))+')^{2}';}).join('+')+'\\right]='+m(v)+'$.','Phương sai');}}
function sa_dolechchuan(){var c=pick(CTX.slice(0,5));var n=R(6,10);var a=dataNice(n,c[3][0],c[3][1]);var s=Math.sqrt(vari(a));var ans=round(s,1);if(fmt(ans).length>4)ans=round(s,0);
  return sa(14,'VD','Cho mẫu số liệu về '+c[0]+' '+n+' '+c[1]+': $'+list(a)+'$. Tính độ lệch chuẩn của mẫu số liệu (làm tròn kết quả đến hàng phần mười).',ans,'$\\overline{x}'+ap(mean(a),round(mean(a),3))+m(mean(a),3)+'$, $s^{2}=\\frac{1}{n}\\sum (x_i-\\overline{x})^{2}'+ap(vari(a),round(vari(a),3))+m(vari(a),3)+'$, $s=\\sqrt{s^{2}}\\approx '+m(ans)+'$.','Độ lệch chuẩn');}
function sa_tuphanvi(){var c=pick(CTX);var n=R(8,12);var a=dataNice(n,c[3][0],c[3][1]);var q=quart(a);var iq=q[2]-q[0];
  return sa(14,'TH','Cho mẫu số liệu về '+c[0]+' '+n+' '+c[1]+': $'+list(a)+'$. Tìm khoảng tứ phân vị của mẫu số liệu.',iq,'Sắp xếp: $'+list(srt(a))+'$. $Q_1='+m(q[0])+'$, $Q_3='+m(q[2])+'$, $\\Delta_Q='+m(iq)+'$.','Khoảng tứ phân vị');}
function sa_trungbinh(){var c=pick(CTX);var n=R(6,10);var a=dataNice(n,c[3][0],c[3][1]);var mu=mean(a);var ans=round(mu,1);if(fmt(ans).length>4)ans=Math.round(mu);
  return sa(13,'TH','Cho mẫu số liệu về '+c[0]+' '+n+' '+c[1]+': $'+list(a)+'$. Tính số trung bình của mẫu số liệu (làm tròn kết quả đến hàng phần mười).',ans,'$\\overline{x}=\\frac{'+a.reduce(function(s,x){return s+x;},0)+'}{'+n+'}'+ap(mu,ans)+m(ans)+'$.','Số trung bình');}
function tf_thongke(){
  for(var t=0;t<200;t++){var c=pick(CTX.slice(0,5));var n=pick([8,10]);var a=dataNice(n,c[3][0],c[3][1]);var mu=mean(a);if(Math.abs(mu*10-Math.round(mu*10))>1e-9)continue;
    var q=quart(a);var md=q[1];var v=vari(a);var s=srt(a);
    var i1=maybe('Số trung bình của mẫu số liệu là $'+m(mu)+'$.','Số trung bình của mẫu số liệu là $'+m(round(mu+pick([0.5,-0.5,1]),1))+'$.');i1.push('$\\overline{x}=\\frac{'+a.reduce(function(x,y){return x+y;},0)+'}{'+n+'}='+m(mu)+'$.');
    var i2=maybe('Trung vị của mẫu số liệu là $'+m(md)+'$.','Trung vị của mẫu số liệu là $'+m(md===s[n/2]?s[n/2-1]-(s[n/2-1]===md?1:0):s[n/2])+'$.');i2.push('Sắp xếp: $'+list(s)+'$; $M_e=\\frac{'+s[n/2-1]+'+'+s[n/2]+'}{2}='+m(md)+'$.');
    var iq=q[2]-q[0];var i3=maybe('Khoảng tứ phân vị của mẫu số liệu là $'+m(iq)+'$.','Khoảng tứ phân vị của mẫu số liệu là $'+m(s[n-1]-s[0])+'$.');if(s[n-1]-s[0]===iq)i3=['Khoảng tứ phân vị của mẫu số liệu là $'+m(iq)+'$.',true];i3.push('$Q_1='+m(q[0])+'$, $Q_3='+m(q[2])+'$, $\\Delta_Q='+m(iq)+'$.');
    var sd=round(Math.sqrt(v),2);var i4=maybe('Độ lệch chuẩn của mẫu số liệu (làm tròn đến hàng phần trăm) là $'+m(sd)+'$.','Độ lệch chuẩn của mẫu số liệu (làm tròn đến hàng phần trăm) là $'+m(round(v,2))+'$.');if(round(v,2)===sd)i4=[i4[0],true];i4.push('$s^{2}=\\frac{1}{'+n+'}\\sum (x_i-\\overline{x})^{2}='+m(round(v,4))+'$, $s\\approx '+m(sd)+'$.');
    return tf(13,'TH','Cho mẫu số liệu về '+c[0]+' '+n+' '+c[1]+': $'+list(a)+'$.',[i1,i2,i3,i4],'','Các số đặc trưng');}
}
function es_thongke(){var c=pick(CTX.slice(0,5));var n=R(7,10);var a=dataNice(n,c[3][0],c[3][1],true);var mu=mean(a),v=vari(a),q=quart(a);var s=srt(a);
  return ek(es(14,'VD','Cho mẫu số liệu về '+c[0]+' '+n+' '+c[1]+': $'+list(a)+'$. Tìm số trung bình, khoảng tứ phân vị và độ lệch chuẩn của mẫu số liệu (làm tròn đến hàng phần trăm).',
   'Số trung bình: $\\overline{x}=\\frac{'+a.reduce(function(x,y){return x+y;},0)+'}{'+n+'}='+m(mu)+'$ ($0{,}25$ điểm).\nSắp xếp: $'+list(s)+'$; $Q_1='+m(q[0])+'$, $Q_3='+m(q[2])+'$, $\\Delta_Q='+m(q[2]-q[0])+'$ ($0{,}25$ điểm).\nPhương sai: $s^{2}=\\frac{1}{'+n+'}\\sum (x_i-\\overline{x})^{2}\\approx '+m(v,2)+'$ ($0{,}25$ điểm).\nĐộ lệch chuẩn: $s=\\sqrt{s^{2}}\\approx '+m(Math.sqrt(v),2)+'$ ($0{,}25$ điểm).','Các số đặc trưng'),[{l:'Số trung bình',v:[r2(mu)],t:0.006,st:0},{l:'Khoảng tứ phân vị $\\Delta_Q$',v:[r2(q[2]-q[0])],t:0.006,st:1},{l:'Độ lệch chuẩn $s$',v:[r2(Math.sqrt(v))],t:0.006,st:3}]);}
function cosT(d,P){if(d===0)return '0';var r=ssq(P);var k=r[0],q=r[1];var num=d,den=k*q;var g=gcd(num,den);num/=g;den/=g;var sg=num<0?'-':'';num=Math.abs(num);var rt=q===1?'':'\\sqrt{'+q+'}';var top=(num===1&&rt?'':num)+rt;return den===1?sg+top:sg+'\\frac{'+top+'}{'+den+'}';}
function es_toado(){var A=P(),B=P(),C=P();while((B[0]-A[0])*(C[1]-A[1])===(B[1]-A[1])*(C[0]-A[0])){B=P();C=P();}var D=[A[0]+C[0]-B[0],A[1]+C[1]-B[1]];var AB=[B[0]-A[0],B[1]-A[1]],AC=[C[0]-A[0],C[1]-A[1]];var d=AB[0]*AC[0]+AB[1]*AC[1];
  var L1=AB[0]*AB[0]+AB[1]*AB[1],L2=AC[0]*AC[0]+AC[1]*AC[1];
  return ek(es(10,'VD','Trong mặt phẳng tọa độ $Oxy$, cho ba điểm $A'+pTx(A)+'$, $B'+pTx(B)+'$, $C'+pTx(C)+'$.\na) Tìm tọa độ điểm $D$ sao cho tứ giác $ABCD$ là hình bình hành.\nb) Tính $\\cos\\widehat{BAC}$.',
   'a) $ABCD$ là hình bình hành $\\Leftrightarrow '+vec('AD')+'='+vec('BC')+'\\Leftrightarrow D=A+C-B='+pTx(D)+'$ ($0{,}5$ điểm).\nb) $'+vec('AB')+'='+pTx(AB)+'$, $'+vec('AC')+'='+pTx(AC)+'$, $'+vec('AB')+'\\cdot'+vec('AC')+'='+d+'$, $AB='+sq(L1)+'$, $AC='+sq(L2)+'$ ($0{,}25$ điểm).\n$\\cos\\widehat{BAC}=\\frac{'+vec('AB')+'\\cdot'+vec('AC')+'}{AB\\cdot AC}='+cosT(d,L1*L2)+'$ ($0{,}25$ điểm).','Tọa độ và tích vô hướng'),[{l:'Tọa độ điểm $D$',v:D,st:0},{l:'$\\cos\\widehat{BAC}$',v:[d/Math.sqrt(L1*L2)],t:0.006,st:2}]);}
function es_tamgiac(){for(var t=0;t<200;t++){var b=R(3,12),c=R(3,12),A=pick([60,120]);var k=A===60?-1:1;var a2=b*b+c*c+k*b*c;var r=Math.round(Math.sqrt(a2));if(r*r!==a2)continue;var a=r;var Snum=b*c;
  var Stxt=r3(Snum,4);var ha='\\frac{2S}{BC}';
  return ek(es(6,'VD','Cho tam giác $ABC$ có $AB='+c+'$, $AC='+b+'$ và $\\widehat{BAC}='+A+'^{\\circ}$. Tính độ dài cạnh $BC$, diện tích tam giác $ABC$ và độ dài đường cao kẻ từ $A$.',
   '$BC^{2}=AB^{2}+AC^{2}-2AB\\cdot AC\\cos'+A+'^{\\circ}='+c*c+'+'+b*b+(k<0?'-':'+')+b*c+'='+a2+'$, suy ra $BC='+a+'$ ($0{,}25$ điểm).\n$S=\\frac{1}{2}AB\\cdot AC\\sin'+A+'^{\\circ}='+Stxt+'$ ($0{,}25$ điểm).\n$h_a='+ha+'=\\frac{'+Snum+'\\sqrt{3}}{2\\cdot'+a+'}='+(function(){var nu=Snum,de=2*a;var g=gcd(nu,de);nu/=g;de/=g;return de===1?(nu===1?'':nu)+'\\sqrt{3}':'\\frac{'+(nu===1?'':nu)+'\\sqrt{3}}{'+de+'}';})()+'$ ($0{,}5$ điểm).','Giải tam giác'),[{l:'Độ dài $BC$',v:[a],st:0},{l:'Diện tích $S$',v:[Snum*Math.sqrt(3)/4],t:0.006,st:1},{l:'Đường cao $h_a$',v:[Snum*Math.sqrt(3)/(2*a)],t:0.006,st:2}]);}}
/* ================== BỔ SUNG CHO RÈN LUYỆN HẰNG TUẦN (TOÁN 10) ================== */
function wq(s,p){return 'x^{2}'+(s===0?'':(s>0?'-':'+')+(Math.abs(s)===1?'':Math.abs(s))+'x')+(p===0?'':(p>0?'+':'-')+Math.abs(p));}
function wfac(r){return r===0?'x':'(x'+(r>0?'-'+r:'+'+(-r))+')';}
function wpr(n){if(n<2)return false;for(var i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
function wsg(v){return v<0?'('+v+')':String(v);}
// ---- Chủ đề 1: Mệnh đề ----
function w_tf_md1(){
  var r1=R(-7,2),r2=r1+R(2,4),s=r1+r2,p=r1*r2,ex=wq(s,p);
  function f(v){return (v-r1)*(v-r2);}
  var v=RNG()<0.5?R(r1,r2):pick([r1-1,r2+1]),fv=f(v);
  var i1=['$P('+v+')$ là mệnh đề đúng.',fv<=0,'Với $x='+v+'$ thì $'+ex+'='+fv+(fv<=0?'\\le 0':'>0')+'$ nên $P('+v+')$ '+(fv<=0?'đúng':'sai')+'.'];
  var nat=r2>=0;
  var i2=['Mệnh đề “$\\exists x\\in\\mathbb{N},\\ P(x)$” là mệnh đề đúng.',nat,'$'+ex+'\\le 0\\Leftrightarrow '+wfac(r1)+wfac(r2)+'\\le 0\\Leftrightarrow '+r1+'\\le x\\le '+r2+'$. '+(nat?'Có $x='+Math.max(0,r1)+'\\in\\mathbb{N}$ thỏa mãn nên mệnh đề đúng.':'Đoạn $['+r1+';\\,'+r2+']$ không chứa số tự nhiên nào nên mệnh đề sai.')];
  var i3=maybe('Mệnh đề phủ định của “$\\forall x\\in\\mathbb{R},\\ P(x)$” là “$\\exists x\\in\\mathbb{R},\\ '+ex+'>0$”.','Mệnh đề phủ định của “$\\forall x\\in\\mathbb{R},\\ P(x)$” là “$\\forall x\\in\\mathbb{R},\\ '+ex+'>0$”.');
  i3.push('Phủ định của “$\\forall x\\in X,\\ P(x)$” là “$\\exists x\\in X,\\ \\overline{P(x)}$”, mà $\\overline{P(x)}$ là “$'+ex+'>0$”.');
  var N=r2-r1+1;var i4=maybe('Có đúng $'+N+'$ số nguyên $x$ để $P(x)$ là mệnh đề đúng.','Có đúng $'+(N+1)+'$ số nguyên $x$ để $P(x)$ là mệnh đề đúng.');
  i4.push('$P(x)$ đúng $\\Leftrightarrow '+r1+'\\le x\\le '+r2+'$, có $'+r2+'-('+r1+')+1='+N+'$ số nguyên.');
  return tf(1,'TH','Cho mệnh đề chứa biến $P(x)$: “$'+ex+'\\le 0$”.',[i1,i2,i3,i4],'','Mệnh đề chứa biến, lượng từ');
}
var WCOP=[[2,3],[3,4],[2,5],[3,5],[4,5],[2,7],[3,7],[5,6]];
function w_tf_md2(){
  var bc=pick(WCOP),b=bc[0],c=bc[1],a=b*c,N=R(4,9)*10+R(1,9),K=Math.floor(N/a);
  var i1=maybe('Mệnh đề “$P\\Rightarrow Q$” là mệnh đề đúng.','Mệnh đề “$Q\\Rightarrow P$” là mệnh đề đúng.');
  i1.push(i1[1]?'Nếu $n='+a+'k$ thì $n='+b+'\\cdot('+c+'k)$ chia hết cho $'+b+'$.':'Với $n='+b+'$ thì $Q$ đúng nhưng $P$ sai (vì $'+b+'$ không chia hết cho $'+a+'$).');
  var i2=maybe('“$n$ chia hết cho $'+b+'$” là điều kiện cần để “$n$ chia hết cho $'+a+'$”.','“$n$ chia hết cho $'+b+'$” là điều kiện đủ để “$n$ chia hết cho $'+a+'$”.');
  i2.push('Vì $P\\Rightarrow Q$ đúng nên $Q$ là điều kiện cần để có $P$; còn $Q\\Rightarrow P$ sai (ví dụ $n='+b+'$) nên $Q$ không là điều kiện đủ.');
  var i3=maybe('$n$ chia hết cho $'+a+'$ khi và chỉ khi $n$ chia hết cho cả $'+b+'$ và $'+c+'$.','$n$ chia hết cho $'+a+'$ khi và chỉ khi $n$ chia hết cho $'+b+'$ hoặc $'+c+'$.');
  i3.push(i3[1]?'Vì $'+b+'$ và $'+c+'$ nguyên tố cùng nhau nên $n$ chia hết cho cả $'+b+'$ và $'+c+'$ tương đương $n$ chia hết cho $'+b+'\\cdot'+c+'='+a+'$.':'Với $n='+b+'$: $n$ chia hết cho $'+b+'$ nhưng không chia hết cho $'+a+'$.');
  var i4=maybe('Có đúng $'+K+'$ số nguyên dương $n\\le '+N+'$ làm cho $P$ đúng.','Có đúng $'+(K+1)+'$ số nguyên dương $n\\le '+N+'$ làm cho $P$ đúng.');
  i4.push('Các số đó là $'+a+';\\ '+(2*a)+';\\ \\ldots;\\ '+(K*a)+'$, có $\\left['+N+':'+a+'\\right]='+K+'$ số.');
  return tf(1,'TH','Với $n$ là số tự nhiên, cho hai mệnh đề chứa biến $P$: “$n$ chia hết cho $'+a+'$” và $Q$: “$n$ chia hết cho $'+b+'$”.',[i1,i2,i3,i4],'','Mệnh đề kéo theo, điều kiện cần và đủ');
}
function w_sa_md1(){
  if(RNG()<0.5){var r1=R(-5,1),r2=r1+R(3,7),s=r1+r2,p=r1*r2,ex=wq(s,p);
    return sa(1,'TH','Cho mệnh đề chứa biến $P(x)$: “$'+ex+'\\le 0$”. Có bao nhiêu số nguyên $x$ để $P(x)$ là mệnh đề đúng?',r2-r1+1,
     '$'+ex+'='+wfac(r1)+wfac(r2)+'\\le 0\\Leftrightarrow '+r1+'\\le x\\le '+r2+'$. Số nguyên $x$ là $'+r2+'-('+r1+')+1='+(r2-r1+1)+'$.','Mệnh đề chứa biến');}
  var bc=pick(WCOP),L=bc[0]*bc[1],N=R(6,12)*10+R(0,9),k=Math.floor(N/L)+1;
  return sa(1,'VD','Có bao nhiêu số tự nhiên $n\\le '+N+'$ làm cho mệnh đề “$n$ chia hết cho $'+bc[0]+'$ và $n$ chia hết cho $'+bc[1]+'$” là mệnh đề đúng?',k,
   'Vì $'+bc[0]+'$ và $'+bc[1]+'$ nguyên tố cùng nhau nên mệnh đề đúng $\\Leftrightarrow n$ chia hết cho $'+L+'$. Các số tự nhiên đó là $0;\\ '+L+';\\ \\ldots;\\ '+(L*(k-1))+'$, có $'+k+'$ số.','Mệnh đề chứa biến');
}
function w_sa_md2(){
  var P=[],t;
  t=R(21,59);if(t%2===0)t++;P.push(['$'+t+'$ là số nguyên tố.',wpr(t),wpr(t)?'$'+t+'$ chỉ có hai ước là $1$ và $'+t+'$':'$'+t+'$ có ước $'+(function(){for(var i=3;;i+=2)if(t%i===0)return i;})()+'$']);
  t=RNG()<0.5?pick([16,25,36,49,64,81]):pick([12,18,20,27,32,45,50,72]);var sqt=Math.round(Math.sqrt(t))*Math.round(Math.sqrt(t))===t;P.push(['$\\sqrt{'+t+'}$ là số hữu tỉ.',sqt,sqt?'$\\sqrt{'+t+'}='+Math.round(Math.sqrt(t))+'$':'$\\sqrt{'+t+'}='+sq(t)+'$ là số vô tỉ']);
  t=R(-3,3);P.push(['$\\forall x\\in\\mathbb{R},\\ x^{2}'+(t===0?'':(t>0?'+':'-')+Math.abs(t))+'>0$.',t>0,t>0?'$x^{2}'+'+'+t+'\\ge '+t+'>0$':'với $x='+(t===0?0:'\\sqrt{'+(-t)+'}')+'$ ta có $x^{2}'+(t===0?'':'-'+(-t))+'=0$']);
  t=R(-15,15);P.push(['$\\exists n\\in\\mathbb{Z},\\ 2n+1='+t+'$.',Math.abs(t)%2===1,Math.abs(t)%2===1?'chọn $n='+((t-1)/2)+'$':'$2n+1$ là số lẻ, còn $'+t+'$ là số chẵn']);
  var a=R(3,9),bb=R(2,9)*a+(RNG()<0.5?0:R(1,a-1));P.push(['$'+bb+'$ chia hết cho $'+a+'$.',bb%a===0,'$'+bb+'='+a+'\\cdot'+Math.floor(bb/a)+(bb%a?'+'+bb%a:'')+'$']);
  P=shuf(P);var n=P.filter(function(x){return x[1];}).length;
  return sa(1,'TH','Cho các mệnh đề sau:\n'+P.map(function(x,i){return '('+(i+1)+') '+x[0];}).join('\n')+'\nCó bao nhiêu mệnh đề đúng?',n,
   P.map(function(x,i){return '('+(i+1)+') '+(x[1]?'Đúng':'Sai')+': '+x[2]+'.';}).join('\n')+'\nVậy có $'+n+'$ mệnh đề đúng.','Xét tính đúng sai');
}
function w_es_md1(){
  var k=R(1,3),K=k*k,M=pick([10,12,15,20]),m0=R(-4,12);if(m0===K)m0++;
  function ex(mm){return 'x^{2}-'+(2*k)+'x'+(mm===0?'':(mm>0?'+':'-')+Math.abs(mm));}
  var ok=m0>K,n=M-K;
  return ek(es(1,'VD','Cho mệnh đề $P$: “$\\forall x\\in\\mathbb{R},\\ x^{2}-'+(2*k)+'x+m>0$” với $m$ là tham số.\na) Với $m='+m0+'$, xét tính đúng sai của mệnh đề $P$ và lập mệnh đề phủ định của $P$.\nb) Có bao nhiêu giá trị nguyên của $m$ thuộc đoạn $[-'+M+';\\,'+M+']$ để $P$ là mệnh đề đúng?',
   'Ta có $x^{2}-'+(2*k)+'x+m=(x-'+k+')^{2}+m-'+K+'$ với mọi $x\\in\\mathbb{R}$ ($0{,}25$ điểm).\n'+
   'a) Với $m='+m0+'$: '+(ok?'$'+ex(m0)+'=(x-'+k+')^{2}+'+(m0-K)+'>0$ với mọi $x$ nên $P$ đúng':'tại $x='+k+'$ ta có $'+ex(m0)+'='+(m0-K)+'\\le 0$ nên $P$ sai')+'. Mệnh đề phủ định: “$\\exists x\\in\\mathbb{R},\\ '+ex(m0)+'\\le 0$” ($0{,}25$ điểm).\n'+
   'b) $P$ đúng $\\Leftrightarrow (x-'+k+')^{2}+m-'+K+'>0$ với mọi $x\\Leftrightarrow m-'+K+'>0\\Leftrightarrow m>'+K+'$ ($0{,}25$ điểm).\n'+
   'Kết hợp $m$ nguyên, $-'+M+'\\le m\\le '+M+'$ được $m\\in\\{'+(K+1)+';\\,'+(K+2)+';\\,\\ldots;\\,'+M+'\\}$, có $'+n+'$ giá trị ($0{,}25$ điểm).','Mệnh đề có lượng từ'),
   [{l:'Số giá trị nguyên của $m$',v:[n],st:3}]);
}
function w_es_md2(){
  var p=pick([2,3]),N=R(30,90),c=Math.floor(N/p)+1;
  var s1=p===2?'Giả sử $n$ không chia hết cho $2$, tức là $n=2k+1$ $(k\\in\\mathbb{N})$. Khi đó $n^{2}=4k^{2}+4k+1=2(2k^{2}+2k)+1$ ($0{,}25$ điểm).':'Giả sử $n$ không chia hết cho $3$, tức là $n=3k+1$ hoặc $n=3k+2$ $(k\\in\\mathbb{N})$. Khi đó $n^{2}=3(3k^{2}+2k)+1$ hoặc $n^{2}=3(3k^{2}+4k+1)+1$ ($0{,}25$ điểm).';
  return ek(es(1,'VD','a) Chứng minh rằng với mọi số tự nhiên $n$, nếu $n^{2}$ chia hết cho $'+p+'$ thì $n$ chia hết cho $'+p+'$.\nb) Có bao nhiêu số tự nhiên $n\\le '+N+'$ sao cho $n^{2}$ chia hết cho $'+p+'$?',
   s1+'\nSuy ra $n^{2}$ chia cho $'+p+'$ dư $1$, mâu thuẫn với giả thiết. Vậy $n$ chia hết cho $'+p+'$ ($0{,}25$ điểm).\n'+
   'b) Ngược lại, nếu $n$ chia hết cho $'+p+'$ thì $n^{2}$ chia hết cho $'+p+'$. Do đó $n^{2}$ chia hết cho $'+p+'\\Leftrightarrow n$ chia hết cho $'+p+'$ ($0{,}25$ điểm).\n'+
   'Các số cần tìm là $0;\\ '+p+';\\ \\ldots;\\ '+(p*(c-1))+'$, có $'+c+'$ số ($0{,}25$ điểm).','Chứng minh bằng phản chứng'),
   [{l:'Số các số tự nhiên $n$',v:[c],st:3}]);
}
// ---- Chủ đề 2: Tập hợp ----
function w_tf_th1(){
  var b=R(-5,0),a=b+R(2,5),N=a-b;
  var i1=maybe('$A\\cap B=('+b+';\\,'+a+']$.','$A\\cap B=['+b+';\\,'+a+']$.');i1.push('$A\\cap B$ gồm các số $x$ với $'+b+'<x\\le '+a+'$.');
  var i2=maybe('$A\\cup B=\\mathbb{R}$.','$A\\cup B=('+b+';\\,'+a+']$.');i2.push('Mọi số thực $x$ hoặc $x\\le '+a+'$, hoặc $x>'+a+'>'+b+'$, nên $A\\cup B=\\mathbb{R}$.');
  var i3=maybe('$C_{\\mathbb{R}}A=('+a+';\\,+\\infty)$.','$C_{\\mathbb{R}}A=['+a+';\\,+\\infty)$.');i3.push('$C_{\\mathbb{R}}A=\\mathbb{R}\\setminus A=('+a+';\\,+\\infty)$.');
  var i4=maybe('Tập hợp $A\\cap B$ có đúng $'+N+'$ phần tử là số nguyên.','Tập hợp $A\\cap B$ có đúng $'+(N+1)+'$ phần tử là số nguyên.');i4.push('Các số nguyên thuộc $('+b+';\\,'+a+']$ là $'+(b+1)+';\\,\\ldots;\\,'+a+'$, có $'+N+'$ số.');
  return tf(2,'TH','Cho hai tập hợp $A=(-\\infty;\\,'+a+']$ và $B=('+b+';\\,+\\infty)$.',[i1,i2,i3,i4],'','Các phép toán trên tập hợp');
}
function w_sa_th1(){
  var a=R(-6,-1),c=a+R(2,4),b=c+R(2,4),d=b+R(1,4),md=R(0,2);
  var Q='Cho $A=['+a+';\\,'+b+')$ và $B=('+c+';\\,'+d+']$. ';
  if(md===0)return sa(2,'TH',Q+'Tập hợp $A\\cup B$ có bao nhiêu phần tử là số nguyên?',d-a+1,'$A\\cup B=['+a+';\\,'+d+']$ có $'+d+'-('+a+')+1='+(d-a+1)+'$ số nguyên.','Phép toán trên khoảng, đoạn');
  if(md===1)return sa(2,'TH',Q+'Tập hợp $A\\cap B$ có bao nhiêu phần tử là số nguyên?',b-c-1,'$A\\cap B=('+c+';\\,'+b+')$ gồm các số nguyên $'+(c+1)+';\\,\\ldots;\\,'+(b-1)+'$, có $'+(b-c-1)+'$ số.','Phép toán trên khoảng, đoạn');
  return sa(2,'TH',Q+'Tập hợp $A\\setminus B$ có bao nhiêu phần tử là số nguyên?',c-a+1,'$A\\setminus B=['+a+';\\,'+c+']$ có $'+(c-a+1)+'$ số nguyên.','Phép toán trên khoảng, đoạn');
}
function w_sa_th2(){
  var c=R(-4,2),d=c+R(1,4),k=R(1,4),n=d-c+k-1;
  return sa(2,'VD','Cho hai tập hợp $A=(m;\\,m+'+k+')$ và $B=['+c+';\\,'+d+']$. Có bao nhiêu giá trị nguyên của tham số $m$ để $A\\cap B\\ne\\varnothing$?',n,
   '$A\\cap B=\\varnothing\\Leftrightarrow m+'+k+'\\le '+c+'$ hoặc $m\\ge '+d+'$. Do đó $A\\cap B\\ne\\varnothing\\Leftrightarrow '+(c-k)+'<m<'+d+'$. Các giá trị nguyên là $'+(c-k+1)+';\\,\\ldots;\\,'+(d-1)+'$, có $'+n+'$ giá trị.','Tìm tham số');
}
function w_es_th1(){
  var a=R(-6,-1),c=a+R(2,5),b=c+R(2,5),n=c-a+1,L=[];for(var i=a;i<=c;i++)L.push(i);
  return ek(es(2,'TH','Cho hai tập hợp $A=['+a+';\\,'+b+')$ và $B=('+c+';\\,+\\infty)$.\na) Xác định các tập hợp $A\\cap B$, $A\\cup B$.\nb) Xác định các tập hợp $A\\setminus B$ và $C_{\\mathbb{R}}B$.\nc) Liệt kê các phần tử của tập hợp $C=(A\\setminus B)\\cap\\mathbb{Z}$ và cho biết $C$ có bao nhiêu phần tử.',
   'a) $A\\cap B=('+c+';\\,'+b+')$, $A\\cup B=['+a+';\\,+\\infty)$ ($0{,}25$ điểm).\nb) $A\\setminus B=['+a+';\\,'+c+']$, $C_{\\mathbb{R}}B=(-\\infty;\\,'+c+']$ ($0{,}25$ điểm).\nc) $C=\\{'+L.join(';\\,')+'\\}$ ($0{,}25$ điểm).\nVậy $C$ có $'+n+'$ phần tử ($0{,}25$ điểm).','Các phép toán trên tập hợp'),
   [{l:'Số phần tử của $C$',v:[n],st:3}]);
}
function w_es_th2(){
  var n=R(36,45),both=R(4,10),a=both+R(6,14),b=both+R(6,14),none=n-(a+b-both);if(none<1)E('venn');
  var ctx=pick([['câu lạc bộ Toán','câu lạc bộ Tiếng Anh'],['môn bóng đá','môn bóng chuyền'],['đội văn nghệ','đội thể thao'],['câu lạc bộ Tin học','câu lạc bộ Hóa học']]);
  return ek(es(2,'VD','Lớp 10A có $'+n+'$ học sinh, trong đó có $'+a+'$ học sinh tham gia '+ctx[0]+', $'+b+'$ học sinh tham gia '+ctx[1]+' và $'+none+'$ học sinh không tham gia câu lạc bộ, đội nào trong hai '+(ctx[0].indexOf('môn')===0?'môn':'nhóm')+' trên. Hỏi:\na) Có bao nhiêu học sinh tham gia cả hai?\nb) Có bao nhiêu học sinh chỉ tham gia '+ctx[0]+'?\nc) Có bao nhiêu học sinh tham gia đúng một trong hai?',
   'Gọi $A$, $B$ lần lượt là tập hợp học sinh tham gia '+ctx[0]+', '+ctx[1]+'. Số học sinh tham gia ít nhất một trong hai là $|A\\cup B|='+n+'-'+none+'='+(n-none)+'$ ($0{,}25$ điểm).\n'+
   'a) $|A\\cap B|=|A|+|B|-|A\\cup B|='+a+'+'+b+'-'+(n-none)+'='+both+'$ ($0{,}25$ điểm).\n'+
   'b) Số học sinh chỉ tham gia '+ctx[0]+' là $|A\\setminus B|='+a+'-'+both+'='+(a-both)+'$ ($0{,}25$ điểm).\n'+
   'c) Số học sinh tham gia đúng một trong hai là $('+a+'-'+both+')+('+b+'-'+both+')='+(a+b-2*both)+'$ ($0{,}25$ điểm).','Biểu đồ Ven'),
   [{l:'a) Tham gia cả hai',v:[both],st:1},{l:'b) Chỉ tham gia '+ctx[0],v:[a-both],st:2},{l:'c) Tham gia đúng một trong hai',v:[a+b-2*both],st:3}]);
}
// ---- Chủ đề 3, 4: Bất phương trình, hệ bất phương trình bậc nhất hai ẩn ----
function w_sa_bpt1(){
  var a=R(1,4),b=R(1,4),c=R(6,13),rows=[],tot=0;
  for(var x=0;a*x<=c;x++){var k=Math.floor((c-a*x)/b)+1;rows.push(k);tot+=k;}
  if(tot>60)E('nhieu');
  return sa(3,'VD','Có bao nhiêu cặp số tự nhiên $(x;\\,y)$ là nghiệm của bất phương trình $'+lin(a,b)+'\\le '+c+'$?',tot,
   'Với mỗi $x\\in\\{0;\\,1;\\,\\ldots;\\,'+(rows.length-1)+'\\}$, $y$ là số tự nhiên với $y\\le\\frac{'+c+'-'+(a===1?'':a)+'x}{'+b+'}$. Số giá trị của $y$ lần lượt là $'+rows.join(';\\ ')+'$. Tổng cộng có $'+tot+'$ cặp.','Nghiệm của bất phương trình');
}
function w_tf_bpt1(){
  var a=nz(-4,5),b=nz(-4,5),c=nz(-8,8),st=RNG()<0.5,op=st?'<':'\\le ';
  function ok(x,y){var v=a*x+b*y;return st?v<c:v<=c;}
  var x0=R(-3,3),y0=R(-3,3),x1=R(-3,3),y1=R(-3,3);
  var v0=a*x0+b*y0,v1=a*x1+b*y1;
  var i1=['Cặp số $'+pt(x0,y0)+'$ là một nghiệm của bất phương trình.',ok(x0,y0),'Tại $'+pt(x0,y0)+'$: $'+lin(a,b)+'='+v0+(ok(x0,y0)?(st?'<':'\\le '):(st?'\\ge ':'>'))+c+'$.'];
  var i2=['Miền nghiệm của bất phương trình là nửa mặt phẳng bờ $d:\\ '+lin(a,b)+'='+c+'$ chứa gốc tọa độ $O$.',st?0<c:0<=c,'Thay $O'+pt(0,0)+'$: $0'+(st?'<':'\\le ')+c+'$ là '+((st?0<c:0<=c)?'đúng':'sai')+'.'];
  var i3=['Các điểm nằm trên đường thẳng $d:\\ '+lin(a,b)+'='+c+'$ đều thuộc miền nghiệm của bất phương trình.',!st,st?'Bất phương trình có dấu $<$ nên miền nghiệm không kể bờ $d$.':'Bất phương trình có dấu $\\le$ nên miền nghiệm kể cả bờ $d$.'];
  var i4=['Điểm $M'+pt(x1,y1)+'$ không thuộc miền nghiệm của bất phương trình.',!ok(x1,y1),'Thay $M$: $'+lin(a,b).replace('x','\\cdot'+wsg(x1)).replace('y','\\cdot'+wsg(y1))+'='+v1+'$, '+(ok(x1,y1)?'thỏa mãn nên $M$ thuộc miền nghiệm.':'không thỏa mãn nên $M$ không thuộc miền nghiệm.')];
  i4[2]='Thay $M$: $'+v1+(ok(x1,y1)?(st?'<':'\\le '):(st?'\\ge ':'>'))+c+'$ nên $M$ '+(ok(x1,y1)?'thuộc':'không thuộc')+' miền nghiệm.';
  return tf(3,'TH','Cho bất phương trình bậc nhất hai ẩn $'+lin(a,b)+op+c+'$.',[i1,i2,i3,i4],'','Bất phương trình bậc nhất hai ẩn');
}
function w_es_bpt1(){
  var a=pick([6,8,10,12]),b=pick([3,4,5,7]),c=pick([100,120,150,180,200]),x0=R(4,9),y0=R(4,12),ok=a*x0+b*y0<=c,x1=R(3,Math.floor(c/a)-2),ym=Math.floor((c-a*x1)/b);
  var it=pick([['quyển vở','cây bút'],['kg cam','kg táo'],['hộp sữa','gói bánh']]);
  return ek(es(3,'VD','Bạn Lan có $'+c+'$ nghìn đồng để mua '+it[0]+' và '+it[1]+'. Giá mỗi '+it[0].replace(/^kg /,'kg ')+' là $'+a+'$ nghìn đồng, mỗi '+it[1]+' là $'+b+'$ nghìn đồng. Gọi $x$, $y$ lần lượt là số '+it[0]+' và số '+it[1]+' Lan mua.\na) Viết bất phương trình bậc nhất hai ẩn $x$, $y$ biểu thị điều kiện về số tiền.\nb) Lan có thể mua $'+x0+'$ '+it[0]+' và $'+y0+'$ '+it[1]+' được không?\nc) Nếu Lan mua $'+x1+'$ '+it[0]+' thì Lan mua được nhiều nhất bao nhiêu '+it[1]+'?',
   'a) $'+a+'x+'+b+'y\\le '+c+'$ ($0{,}25$ điểm).\nb) $'+a+'\\cdot'+x0+'+'+b+'\\cdot'+y0+'='+(a*x0+b*y0)+(ok?'\\le ':'>')+c+'$ nên Lan '+(ok?'mua được':'không mua được')+' ($0{,}25$ điểm).\nc) Với $x='+x1+'$: $'+b+'y\\le '+c+'-'+(a*x1)+'='+(c-a*x1)+'\\Leftrightarrow y\\le '+frac(c-a*x1,b)+'$ ($0{,}25$ điểm).\nVì $y$ là số tự nhiên nên Lan mua được nhiều nhất $'+ym+'$ '+it[1]+' ($0{,}25$ điểm).','Bài toán thực tế'),
   [{l:'Số '+it[1]+' nhiều nhất',v:[ym],st:3}]);
}
function w_es_he1(){
  var s=R(5,9),t=R(2,s-2),p=nz(-3,5),q=nz(-3,5);if(p===q)q=p+1===0?2:p+1;
  var V=[[0,0],[t,0],[t,s-t],[0,s]],F=V.map(function(v){return p*v[0]+q*v[1];}),mx=Math.max.apply(null,F),mn=Math.min.apply(null,F),N=['O','A','B','C'];
  return ek(es(4,'VD','Cho hệ bất phương trình $\\begin{cases}x\\ge 0\\\\ y\\ge 0\\\\ x+y\\le '+s+'\\\\ x\\le '+t+'\\end{cases}$.\nTìm giá trị lớn nhất và giá trị nhỏ nhất của biểu thức $F(x;\\,y)='+lin(p,q)+'$ trên miền nghiệm của hệ.',
   'Miền nghiệm của hệ là tứ giác $OABC$ giới hạn bởi các đường thẳng $x=0$, $y=0$, $x+y='+s+'$, $x='+t+'$ ($0{,}25$ điểm).\nCác đỉnh: '+V.map(function(v,i){return '$'+N[i]+pt(v[0],v[1])+'$';}).join(', ')+' ($0{,}25$ điểm).\n'+V.map(function(v,i){return '$F('+N[i]+')='+F[i]+'$';}).join('; ')+' ($0{,}25$ điểm).\nVậy giá trị lớn nhất của $F$ là $'+mx+'$, giá trị nhỏ nhất của $F$ là $'+mn+'$ ($0{,}25$ điểm).','Giá trị lớn nhất, nhỏ nhất trên miền nghiệm'),
   [{l:'Giá trị lớn nhất của $F$',v:[mx],st:3},{l:'Giá trị nhỏ nhất của $F$',v:[mn],st:3}]);
}
function w_sa_he1(){
  var s=R(4,8),t=R(1,s-1),tot=0,r=[];for(var x=0;x<=t;x++){r.push(s-x+1);tot+=s-x+1;}
  if(RNG()<0.5)return sa(4,'VD','Có bao nhiêu cặp số nguyên $(x;\\,y)$ thỏa mãn hệ $\\begin{cases}x\\ge 0\\\\ y\\ge 0\\\\ x+y\\le '+s+'\\\\ x\\le '+t+'\\end{cases}$?',tot,
    'Với $x='+'0;\\,1;\\,\\ldots;\\,'+t+'$ thì $0\\le y\\le '+s+'-x$, số giá trị của $y$ lần lượt là $'+r.join(';\\ ')+'$. Tổng cộng $'+tot+'$ cặp.','Nghiệm nguyên của hệ');
  var p=R(1,5),q=R(1,5),V=[[0,0],[t,0],[t,s-t],[0,s]],F=V.map(function(v){return p*v[0]+q*v[1];}),mx=Math.max.apply(null,F);
  return sa(4,'VD','Tìm giá trị lớn nhất của $F(x;\\,y)='+lin(p,q)+'$ trên miền nghiệm của hệ $\\begin{cases}x\\ge 0\\\\ y\\ge 0\\\\ x+y\\le '+s+'\\\\ x\\le '+t+'\\end{cases}$.',mx,
   'Miền nghiệm là tứ giác với các đỉnh '+V.map(function(v){return '$'+pt(v[0],v[1])+'$';}).join(', ')+'. Giá trị của $F$ tại các đỉnh lần lượt là $'+F.join(';\\ ')+'$. Giá trị lớn nhất là $'+mx+'$.','Giá trị lớn nhất trên miền nghiệm');
}
// ---- Chủ đề 5, 6: Giá trị lượng giác, hệ thức lượng ----
var WPY=[[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
function w_tf_gtlg1(){
  var T=pick(WPY),sw=RNG()<0.5,s=sw?T[1]:T[0],c=sw?T[0]:T[1],d=T[2];
  var i1=maybe('$\\cos\\alpha='+frac(-c,d)+'$.','$\\cos\\alpha='+frac(c,d)+'$.');i1.push('$\\cos^{2}\\alpha=1-\\sin^{2}\\alpha='+frac(c*c,d*d)+'$; vì $90^{\\circ}<\\alpha<180^{\\circ}$ nên $\\cos\\alpha<0$, do đó $\\cos\\alpha='+frac(-c,d)+'$.');
  var i2=maybe('$\\tan\\alpha='+frac(-s,c)+'$.','$\\tan\\alpha='+frac(-c,s)+'$.');i2.push('$\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}='+frac(-s,c)+'$.');
  var i3=maybe('$\\sin(180^{\\circ}-\\alpha)='+frac(s,d)+'$.','$\\sin(180^{\\circ}-\\alpha)='+frac(-s,d)+'$.');i3.push('Hai góc bù nhau có sin bằng nhau: $\\sin(180^{\\circ}-\\alpha)=\\sin\\alpha='+frac(s,d)+'$.');
  var i4=maybe('$\\sin\\alpha+\\cos(180^{\\circ}-\\alpha)='+frac(s+c,d)+'$.','$\\sin\\alpha+\\cos(180^{\\circ}-\\alpha)='+frac(s-c,d)+'$.');i4.push('$\\cos(180^{\\circ}-\\alpha)=-\\cos\\alpha='+frac(c,d)+'$ nên tổng bằng $'+frac(s,d)+'+'+frac(c,d)+'='+frac(s+c,d)+'$.');
  return tf(5,'TH','Cho góc $\\alpha$ với $90^{\\circ}<\\alpha<180^{\\circ}$ và $\\sin\\alpha='+frac(s,d)+'$.',[i1,i2,i3,i4],'','Giá trị lượng giác của một góc');
}
function w_sa_gtlg1(){
  for(var z=0;z<200;z++){var t=nz(-4,4),a=R(1,5),b=nz(-3,4),c=R(1,4),d=nz(-3,4);var den=c*t+d,num=a*t+b;if(den===0||num===0)continue;var v=num/den;if(Math.abs(v)>99)continue;
    var exact=Math.abs(v*100-Math.round(v*100))<1e-9;
    return sa(5,'VD','Cho góc $\\alpha$ thỏa mãn $\\tan\\alpha='+t+'$. Tính giá trị của biểu thức $P=\\dfrac{'+lin(a,b,0,'\\sin\\alpha','\\cos\\alpha')+'}{'+lin(c,d,0,'\\sin\\alpha','\\cos\\alpha')+'}$'+(exact?'.':' (làm tròn kết quả đến hàng phần trăm).'),r2(v),
     'Vì $\\tan\\alpha$ xác định nên $\\cos\\alpha\\ne 0$. Chia cả tử và mẫu cho $\\cos\\alpha$: $P=\\dfrac{'+lin(a,b,0,'\\tan\\alpha','')+'}{'+lin(c,d,0,'\\tan\\alpha','')+'}=\\dfrac{'+num+'}{'+den+'}'+(exact?'=':'\\approx ')+m(r2(v))+'$.','Tính giá trị biểu thức lượng giác');}
  E('sa_gtlg');
}
function w_es_gtlg1(){
  var T=pick(WPY),sw=RNG()<0.5,s=sw?T[1]:T[0],c=sw?T[0]:T[1],d=T[2];
  return ek(es(5,'TH','Cho góc $\\alpha$ với $90^{\\circ}<\\alpha<180^{\\circ}$ và $\\cos\\alpha='+frac(-c,d)+'$. Tính $\\sin\\alpha$, $\\tan\\alpha$, $\\cot\\alpha$ và giá trị của biểu thức $P=\\dfrac{\\sin\\alpha+\\cos\\alpha}{\\sin\\alpha-\\cos\\alpha}$.',
   '$\\sin^{2}\\alpha=1-\\cos^{2}\\alpha=1-'+frac(c*c,d*d)+'='+frac(s*s,d*d)+'$ ($0{,}25$ điểm).\nVì $90^{\\circ}<\\alpha<180^{\\circ}$ nên $\\sin\\alpha>0$, do đó $\\sin\\alpha='+frac(s,d)+'$ ($0{,}25$ điểm).\n$\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}='+frac(-s,c)+'$, $\\cot\\alpha='+frac(-c,s)+'$ ($0{,}25$ điểm).\n$P=\\dfrac{'+frac(s,d)+'-'+frac(c,d)+'}{'+frac(s,d)+'+'+frac(c,d)+'}=\\dfrac{'+(s-c)+'}{'+(s+c)+'}='+frac(s-c,s+c)+'$ ($0{,}25$ điểm).','Giá trị lượng giác của một góc'),
   [{l:'$\\sin\\alpha$',v:[s/d],t:0.006,st:1},{l:'$\\tan\\alpha$',v:[-s/c],t:0.006,st:2},{l:'$P$',v:[(s-c)/(s+c)],t:0.006,st:3}]);
}
function w_tf_htl1(){
  for(var z=0;z<300;z++){var b=R(3,12),c=R(3,12),A=pick([60,120]),k=A===60?-1:1,a2=b*b+c*c+k*b*c,a=Math.round(Math.sqrt(a2));if(a*a!==a2||b===c)continue;
    var i1=maybe('$BC='+a+'$.','$BC='+(a+1)+'$.');i1.push('$BC^{2}=AB^{2}+AC^{2}-2AB\\cdot AC\\cos '+A+'^{\\circ}='+c*c+'+'+b*b+(k<0?'-':'+')+b*c+'='+a2+'$ nên $BC='+a+'$.');
    var i2=maybe('Diện tích tam giác $ABC$ bằng $'+r3(b*c,4)+'$.','Diện tích tam giác $ABC$ bằng $'+r3(b*c,2)+'$.');i2.push('$S=\\frac{1}{2}AB\\cdot AC\\sin '+A+'^{\\circ}=\\frac{1}{2}\\cdot'+c+'\\cdot'+b+'\\cdot\\frac{\\sqrt{3}}{2}='+r3(b*c,4)+'$.');
    var i3=maybe('Bán kính đường tròn ngoại tiếp tam giác $ABC$ bằng $'+r3(a,3)+'$.','Bán kính đường tròn ngoại tiếp tam giác $ABC$ bằng $'+r3(a,6)+'$.');i3.push('$R=\\frac{BC}{2\\sin A}=\\frac{'+a+'}{\\sqrt{3}}='+r3(a,3)+'$.');
    var cB=a*a+c*c-b*b,tu=RNG()<0.5;var i4=['Góc $B$ là góc '+(tu?'tù':'nhọn')+'.',tu?cB<0:cB>0,'$\\cos B=\\frac{BA^{2}+BC^{2}-AC^{2}}{2BA\\cdot BC}=\\frac{'+cB+'}{'+(2*a*c)+'}'+(cB<0?'<0':cB===0?'=0':'>0')+'$ nên góc $B$ '+(cB<0?'tù':cB===0?'vuông':'nhọn')+'.'];
    return tf(6,'VD','Cho tam giác $ABC$ có $AB='+c+'$, $AC='+b+'$ và $\\widehat{BAC}='+A+'^{\\circ}$.',[i1,i2,i3,i4],'','Định lí côsin, định lí sin, diện tích');}
  E('tf_htl');
}
var WHER=[[13,14,15,84],[5,5,6,12],[5,5,8,12],[10,13,13,60],[9,10,17,36],[13,20,21,126],[7,15,20,42],[6,25,29,60],[6,8,10,24],[5,12,13,30],[8,15,17,60],[10,17,21,84],[11,13,20,66],[12,17,25,90]];
function w_es_htl1(){
  var H=pick(WHER),T=shuf(H.slice(0,3)),a=T[0],b=T[1],c=T[2],S=H[3],p=(a+b+c)/2,Rr=a*b*c/(4*S),r=S/p;
  function show(x){return Math.abs(x*100-Math.round(x*100))<1e-9?'='+m(x):'\\approx '+m(r2(x));}
  return ek(es(6,'VD','Cho tam giác $ABC$ có $BC='+a+'$, $CA='+b+'$, $AB='+c+'$. Tính diện tích $S$ của tam giác, bán kính $R$ của đường tròn ngoại tiếp và bán kính $r$ của đường tròn nội tiếp tam giác $ABC$ (kết quả làm tròn đến hàng phần trăm nếu cần).',
   'Nửa chu vi $p=\\frac{'+a+'+'+b+'+'+c+'}{2}='+m(p)+'$ ($0{,}25$ điểm).\n$S=\\sqrt{p(p-a)(p-b)(p-c)}=\\sqrt{'+m(p)+'\\cdot'+m(p-a)+'\\cdot'+m(p-b)+'\\cdot'+m(p-c)+'}='+S+'$ ($0{,}25$ điểm).\n$R=\\frac{abc}{4S}=\\frac{'+(a*b*c)+'}{'+(4*S)+'}'+show(Rr)+'$ ($0{,}25$ điểm).\n$r=\\frac{S}{p}=\\frac{'+S+'}{'+m(p)+'}'+show(r)+'$ ($0{,}25$ điểm).','Công thức Heron, bán kính'),
   [{l:'$S$',v:[S],st:1},{l:'$R$',v:[Rr],t:0.006,st:2},{l:'$r$',v:[r],t:0.006,st:3}]);
}
function w_es_dodac1(){
  var al=R(40,75),be=R(40,75),d=R(5,12)*10,C=180-al-be;if(C<35)E('goc');
  var rad=Math.PI/180,AC=d*Math.sin(be*rad)/Math.sin(C*rad),h=AC*Math.sin(al*rad);
  return ek(es(6,'VD','Để đo khoảng cách từ vị trí $A$ trên bờ sông đến một cây $C$ ở bờ bên kia, người ta chọn thêm điểm $B$ cùng bờ với $A$ sao cho $AB='+d+'$ m, đo được $\\widehat{CAB}='+al+'^{\\circ}$ và $\\widehat{CBA}='+be+'^{\\circ}$. Tính khoảng cách $AC$ và khoảng cách từ cây $C$ đến đường thẳng $AB$ (làm tròn đến hàng phần trăm của mét).',
   '$\\widehat{ACB}=180^{\\circ}-'+al+'^{\\circ}-'+be+'^{\\circ}='+C+'^{\\circ}$ ($0{,}25$ điểm).\nTheo định lí sin: $AC=\\frac{AB\\sin B}{\\sin C}=\\frac{'+d+'\\sin '+be+'^{\\circ}}{\\sin '+C+'^{\\circ}}\\approx '+m(r2(AC))+'$ (m) ($0{,}25$ điểm).\nGọi $H$ là hình chiếu của $C$ trên $AB$, tam giác $ACH$ vuông tại $H$ nên $CH=AC\\sin A$ ($0{,}25$ điểm).\n$CH\\approx '+m(r2(AC))+'\\cdot\\sin '+al+'^{\\circ}\\approx '+m(r2(h))+'$ (m) ($0{,}25$ điểm).','Ứng dụng đo đạc'),
   [{l:'$AC$ (m)',v:[AC],t:0.011,st:1},{l:'Khoảng cách từ $C$ đến $AB$ (m)',v:[h],t:0.011,st:3}]);
}
// ---- Chủ đề 12, 14: Số gần đúng, độ phân tán ----
function w_tf_sgd1(){
  var Lc=R(1200,9800),L=Lc/100,dd=pick([0.01,0.02,0.03,0.05]),rel=dd/L*100;
  var c=pick([['chiều dài một chiếc bàn','cm'],['khối lượng một gói hàng','kg'],['chiều cao một cây non','cm']]);
  var i1=maybe('Độ chính xác của số gần đúng $'+m(L)+'$ là $'+m(dd)+'$.','Độ chính xác của số gần đúng $'+m(L)+'$ là $'+m(2*dd)+'$.');i1.push('Kết quả $\\overline{a}='+m(L)+'\\pm'+m(dd)+'$ có độ chính xác $d='+m(dd)+'$.');
  var i2=maybe('Giá trị đúng nằm trong đoạn $['+m(round(L-dd,2))+';\\,'+m(round(L+dd,2))+']$.','Giá trị đúng nằm trong đoạn $['+m(round(L-dd,2))+';\\,'+m(L)+']$.');i2.push('$'+m(L)+'-'+m(dd)+'\\le\\overline{a}\\le '+m(L)+'+'+m(dd)+'$.');
  var rr=round(rel,2);if(rr<0.01)rr=0.01;var i3=maybe('Sai số tương đối ước lượng $\\frac{d}{|a|}$ xấp xỉ $'+m(rr)+'\\%$ (làm tròn đến hàng phần trăm).','Sai số tương đối ước lượng $\\frac{d}{|a|}$ xấp xỉ $'+m(round(rr*10,2))+'\\%$ (làm tròn đến hàng phần trăm).');
  i3.push('$\\frac{d}{|a|}=\\frac{'+m(dd)+'}{'+m(L)+'}\\approx '+m(round(rel,3))+'\\%$.');
  var q=Math.round(Lc/10)/10;var i4=maybe('Quy tròn số $'+m(L)+'$ đến hàng phần mười được $'+m(q)+'$.','Quy tròn số $'+m(L)+'$ đến hàng phần mười được $'+m(round(q+0.1,1))+'$.');i4.push('Chữ số hàng phần trăm là $'+Lc%10+'$ nên quy tròn được $'+m(q)+'$.');
  return tf(12,'TH','Kết quả đo '+c[0]+' được ghi là $'+m(L)+'\\pm'+m(dd)+'$ ('+c[1]+').',[i1,i2,i3,i4],'','Số gần đúng và sai số');
}
function w_tf_ptan1(){
  var c=pick(CTX.slice(0,5)),n=R(8,10),a=dataNice(n,c[3][0],c[3][1],true),s=srt(a),q=quart(a),Rg=s[n-1]-s[0],v=vari(a);
  var i1=maybe('Khoảng biến thiên của mẫu số liệu là $'+m(Rg)+'$.','Khoảng biến thiên của mẫu số liệu là $'+m(Rg+1)+'$.');i1.push('$R='+m(s[n-1])+'-'+m(s[0])+'='+m(Rg)+'$.');
  var i2=maybe('Tứ phân vị thứ nhất là $Q_1='+m(q[0])+'$.','Tứ phân vị thứ nhất là $Q_1='+m(q[1])+'$.');if(q[0]===q[1])i2=['Tứ phân vị thứ nhất là $Q_1='+m(q[0])+'$.',true];i2.push('Sắp xếp: $'+list(s)+'$. Nửa dưới có trung vị $Q_1='+m(q[0])+'$.');
  var i3=maybe('Khoảng tứ phân vị là $\\Delta_Q='+m(q[2]-q[0])+'$.','Khoảng tứ phân vị là $\\Delta_Q='+m(q[2]-q[0]+1)+'$.');i3.push('$Q_3='+m(q[2])+'$, $\\Delta_Q=Q_3-Q_1='+m(q[2]-q[0])+'$.');
  var vv=r2(v);var i4=maybe('Phương sai của mẫu số liệu (làm tròn đến hàng phần trăm) là $'+m(vv)+'$.','Phương sai của mẫu số liệu (làm tròn đến hàng phần trăm) là $'+m(r2(Math.sqrt(v)))+'$.');if(r2(Math.sqrt(v))===vv)i4=['Phương sai của mẫu số liệu (làm tròn đến hàng phần trăm) là $'+m(vv)+'$.',true];
  i4.push('$\\overline{x}='+m(mean(a))+'$, $s^{2}=\\frac{1}{'+n+'}\\sum(x_i-\\overline{x})^{2}\\approx '+m(vv)+'$.');
  return tf(14,'VD','Cho mẫu số liệu về '+c[0]+' '+n+' '+c[1]+': $'+list(a)+'$.',[i1,i2,i3,i4],'','Các số đặc trưng đo độ phân tán');
}
var W={
 mcq:{},
 tf:{1:[w_tf_md1,w_tf_md2],2:[w_tf_th1],3:[w_tf_bpt1],5:[w_tf_gtlg1],6:[w_tf_htl1],12:[w_tf_sgd1],14:[w_tf_ptan1]},
 sa:{1:[w_sa_md1,w_sa_md2],2:[w_sa_th1,w_sa_th2],3:[w_sa_bpt1],4:[w_sa_he1],5:[w_sa_gtlg1]},
 es:{1:[w_es_md1,w_es_md2],2:[w_es_th1,w_es_th2],3:[w_es_bpt1],4:[w_es_he1],5:[w_es_gtlg1],6:[w_es_htl1,w_es_dodac1]}
};

// ---- Chủ đề 7, 8, 9: Vectơ ----
var WTRI=[[3,4,5],[6,8,10],[5,12,13],[8,6,10],[4,3,5],[12,5,13],[9,12,15],[12,9,15]];
function w_tf_vt7(){
  var T=pick(WTRI),a=T[0],b=T[1],c=T[2];
  var i1=maybe('$\\overrightarrow{AB}=\\overrightarrow{DC}$.','$\\overrightarrow{AB}=\\overrightarrow{CD}$.');i1.push('$ABCD$ là hình chữ nhật nên $\\overrightarrow{AB}$ và $\\overrightarrow{DC}$ cùng hướng, cùng độ dài $'+a+'$; còn $\\overrightarrow{CD}$ ngược hướng với $\\overrightarrow{AB}$.');
  var i2=maybe('Hai vectơ $\\overrightarrow{OA}$ và $\\overrightarrow{OC}$ là hai vectơ đối nhau.','Hai vectơ $\\overrightarrow{OA}$ và $\\overrightarrow{OC}$ là hai vectơ bằng nhau.');i2.push('$O$ là trung điểm của $AC$ nên $\\overrightarrow{OA}$, $\\overrightarrow{OC}$ cùng độ dài, ngược hướng.');
  var i3=maybe('$|\\overrightarrow{BD}|='+c+'$.','$|\\overrightarrow{BD}|='+(a+b)+'$.');i3.push('$BD=\\sqrt{AB^{2}+AD^{2}}=\\sqrt{'+(a*a)+'+'+(b*b)+'}='+c+'$.');
  var i4=maybe('Có đúng $4$ vectơ khác $\\vec{0}$, có điểm đầu và điểm cuối là các đỉnh của hình chữ nhật, cùng phương với $\\overrightarrow{AB}$.','Có đúng $2$ vectơ khác $\\vec{0}$, có điểm đầu và điểm cuối là các đỉnh của hình chữ nhật, cùng phương với $\\overrightarrow{AB}$.');
  i4.push('Đó là $\\overrightarrow{AB}$, $\\overrightarrow{BA}$, $\\overrightarrow{DC}$, $\\overrightarrow{CD}$.');
  return tf(7,'TH','Cho hình chữ nhật $ABCD$ có $AB='+a+'$, $AD='+b+'$, tâm $O$.',[i1,i2,i3,i4],'','Các khái niệm mở đầu về vectơ');
}
function w_tf_vt8(){
  var T=pick(WTRI),a=T[0],b=T[1],c=T[2];
  var i1=maybe('$|\\overrightarrow{AB}+\\overrightarrow{AD}|='+c+'$.','$|\\overrightarrow{AB}+\\overrightarrow{AD}|='+(a+b)+'$.');i1.push('Quy tắc hình bình hành: $\\overrightarrow{AB}+\\overrightarrow{AD}=\\overrightarrow{AC}$, $AC='+c+'$.');
  var i2=maybe('$|\\overrightarrow{AB}-\\overrightarrow{AC}|='+b+'$.','$|\\overrightarrow{AB}-\\overrightarrow{AC}|='+c+'$.');i2.push('$\\overrightarrow{AB}-\\overrightarrow{AC}=\\overrightarrow{CB}$ và $CB=AD='+b+'$.');
  var i3=maybe('$\\overrightarrow{AB}+\\overrightarrow{BC}+\\overrightarrow{CD}=\\overrightarrow{AD}$.','$\\overrightarrow{AB}+\\overrightarrow{BC}+\\overrightarrow{CD}=\\overrightarrow{AC}$.');i3.push('Theo quy tắc ba điểm: $\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$, $\\overrightarrow{AC}+\\overrightarrow{CD}=\\overrightarrow{AD}$.');
  var i4=maybe('$\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}+\\overrightarrow{OD}=\\vec{0}$.','$\\overrightarrow{OA}+\\overrightarrow{OB}=\\overrightarrow{OC}+\\overrightarrow{OD}$.');i4.push('$\\overrightarrow{OA}=-\\overrightarrow{OC}$, $\\overrightarrow{OB}=-\\overrightarrow{OD}$ nên tổng bốn vectơ bằng $\\vec{0}$; còn $\\overrightarrow{OA}+\\overrightarrow{OB}=-(\\overrightarrow{OC}+\\overrightarrow{OD})\\ne\\overrightarrow{OC}+\\overrightarrow{OD}$.');
  return tf(8,'TH','Cho hình chữ nhật $ABCD$ có $AB='+a+'$, $AD='+b+'$, tâm $O$.',[i1,i2,i3,i4],'','Tổng và hiệu hai vectơ');
}
function w_sa_vt8(){
  var a=R(2,9),md=R(0,2);
  if(md===0)return sa(8,'VD','Cho tam giác đều $ABC$ có cạnh bằng $'+a+'$. Tính $|\\overrightarrow{AB}+\\overrightarrow{AC}|$ (làm tròn kết quả đến hàng phần trăm).',r2(a*Math.sqrt(3)),
   'Gọi $M$ là trung điểm $BC$: $\\overrightarrow{AB}+\\overrightarrow{AC}=2\\overrightarrow{AM}$, $AM=\\frac{'+a+'\\sqrt{3}}{2}$. Do đó $|\\overrightarrow{AB}+\\overrightarrow{AC}|='+(a===1?'':a)+'\\sqrt{3}\\approx '+m(r2(a*Math.sqrt(3)))+'$.','Độ dài vectơ tổng');
  if(md===1)return sa(8,'VD','Cho hình vuông $ABCD$ có cạnh bằng $'+a+'$. Tính $|\\overrightarrow{AB}+\\overrightarrow{AD}|$ (làm tròn kết quả đến hàng phần trăm).',r2(a*Math.sqrt(2)),
   '$\\overrightarrow{AB}+\\overrightarrow{AD}=\\overrightarrow{AC}$ nên $|\\overrightarrow{AB}+\\overrightarrow{AD}|=AC='+(a===1?'':a)+'\\sqrt{2}\\approx '+m(r2(a*Math.sqrt(2)))+'$.','Độ dài vectơ tổng');
  var T=pick(WTRI);return sa(8,'TH','Cho hình chữ nhật $ABCD$ có $AB='+T[0]+'$, $BC='+T[1]+'$. Tính $|\\overrightarrow{AB}-\\overrightarrow{DB}|$.',T[1],
   '$\\overrightarrow{AB}-\\overrightarrow{DB}=\\overrightarrow{AB}+\\overrightarrow{BD}=\\overrightarrow{AD}$ nên $|\\overrightarrow{AB}-\\overrightarrow{DB}|=AD='+T[1]+'$.','Độ dài vectơ hiệu');
}
function w_tf_vt9(){
  var i1=maybe('$\\overrightarrow{AM}=\\frac{1}{2}\\left(\\overrightarrow{AB}+\\overrightarrow{AC}\\right)$.','$\\overrightarrow{AM}=\\overrightarrow{AB}+\\overrightarrow{AC}$.');i1.push('$M$ là trung điểm $BC$ nên $\\overrightarrow{AB}+\\overrightarrow{AC}=2\\overrightarrow{AM}$.');
  var i2=maybe('$\\overrightarrow{AG}=\\frac{2}{3}\\overrightarrow{AM}$.','$\\overrightarrow{AG}=\\frac{1}{3}\\overrightarrow{AM}$.');i2.push('Trọng tâm $G$ nằm trên $AM$ với $AG=\\frac{2}{3}AM$, $\\overrightarrow{AG}$ cùng hướng $\\overrightarrow{AM}$.');
  var k=R(2,5);var i3=maybe('Với mọi điểm $P$: $\\overrightarrow{PA}+\\overrightarrow{PB}+\\overrightarrow{PC}=3\\overrightarrow{PG}$.','Với mọi điểm $P$: $\\overrightarrow{PA}+\\overrightarrow{PB}+\\overrightarrow{PC}=\\overrightarrow{PG}$.');i3.push('$\\overrightarrow{PA}+\\overrightarrow{PB}+\\overrightarrow{PC}=3\\overrightarrow{PG}+(\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC})=3\\overrightarrow{PG}$.');
  var i4=maybe('Nếu điểm $N$ thỏa mãn $\\overrightarrow{BN}='+k+'\\overrightarrow{BC}$ thì $BN='+k+'BC$.','Nếu điểm $N$ thỏa mãn $\\overrightarrow{BN}='+k+'\\overrightarrow{BC}$ thì $N$ nằm giữa $B$ và $C$.');i4.push('$|\\overrightarrow{BN}|='+k+'|\\overrightarrow{BC}|$ nên $BN='+k+'BC>BC$, $N$ nằm trên tia $BC$, ngoài đoạn $BC$.');
  return tf(9,'TH','Cho tam giác $ABC$ có $M$ là trung điểm của $BC$ và $G$ là trọng tâm.',[i1,i2,i3,i4],'','Tích của vectơ với một số');
}
function w_sa_vt9(){
  var T=pick(WTRI),k=pick([1,2,3]),a=T[0]*k,b=T[1]*k,c=T[2]*k;
  if(RNG()<0.5)return sa(9,'VD','Cho tam giác $ABC$ vuông tại $A$ có $AB='+a+'$, $AC='+b+'$. Tính $|\\overrightarrow{AB}+\\overrightarrow{AC}|$.',c,
   'Gọi $M$ là trung điểm $BC$: $|\\overrightarrow{AB}+\\overrightarrow{AC}|=2AM=BC=\\sqrt{'+(a*a)+'+'+(b*b)+'}='+c+'$.','Trung điểm, độ dài vectơ');
  var v=c/3;return sa(9,'VD','Cho tam giác $ABC$ vuông tại $A$ có $AB='+a+'$, $AC='+b+'$ và $G$ là trọng tâm. Tính $|\\overrightarrow{GB}+\\overrightarrow{GC}|$'+(c%3?' (làm tròn kết quả đến hàng phần trăm)':'')+'.',r2(v),
   '$\\overrightarrow{GB}+\\overrightarrow{GC}=-\\overrightarrow{GA}$ nên $|\\overrightarrow{GB}+\\overrightarrow{GC}|=GA=\\frac{2}{3}AM=\\frac{2}{3}\\cdot\\frac{BC}{2}=\\frac{'+c+'}{3}'+(c%3?'\\approx ':'=')+m(r2(v))+'$.','Trọng tâm, độ dài vectơ');
}
function w_es_vt9(){
  var p,q;do{p=R(1,3);q=R(1,3);}while(p===q||p===2*q||q===2*p);var s=p+q,x=q/s,y=p/s;
  var gx=x-1/3,gy=y-1/3;
  return ek(es(9,'VD','Cho tam giác $ABC$ có trọng tâm $G$. Điểm $M$ thuộc đoạn $BC$ sao cho $'+q+'BM='+p+'MC$.\na) Biểu thị $\\overrightarrow{AM}$ theo $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$.\nb) Biểu thị $\\overrightarrow{GM}$ theo $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$.',
   'a) $BM=\\frac{'+p+'}{'+s+'}BC$ nên $\\overrightarrow{BM}=\\frac{'+p+'}{'+s+'}\\overrightarrow{BC}=\\frac{'+p+'}{'+s+'}(\\overrightarrow{AC}-\\overrightarrow{AB})$ ($0{,}25$ điểm).\n$\\overrightarrow{AM}=\\overrightarrow{AB}+\\overrightarrow{BM}='+frac(q,s)+'\\overrightarrow{AB}+'+frac(p,s)+'\\overrightarrow{AC}$ ($0{,}25$ điểm).\nb) $\\overrightarrow{AG}=\\frac{1}{3}\\overrightarrow{AB}+\\frac{1}{3}\\overrightarrow{AC}$ ($0{,}25$ điểm).\n$\\overrightarrow{GM}=\\overrightarrow{AM}-\\overrightarrow{AG}='+frac(3*q-s,3*s)+'\\overrightarrow{AB}'+(3*p-s<0?'':'+')+frac(3*p-s,3*s)+'\\overrightarrow{AC}$ ($0{,}25$ điểm).','Phân tích vectơ'),
   [{l:'a) Hệ số của $\\overrightarrow{AB}$; của $\\overrightarrow{AC}$ trong $\\overrightarrow{AM}$',v:[x,y],t:0.006,st:1},{l:'b) Hệ số của $\\overrightarrow{AB}$; của $\\overrightarrow{AC}$ trong $\\overrightarrow{GM}$',v:[gx,gy],t:0.006,st:3}]);
}
// ---- Chủ đề 11: Tích vô hướng ----
function w_tf_tvh1(){
  var a1=nz(-5,5),a2=nz(-5,5),b1=nz(-5,5),b2=nz(-5,5),d=a1*b1+a2*b2;if(d===0)E('vuong');var L=a1*a1+a2*a2;
  var i1=maybe('$\\vec{a}\\cdot\\vec{b}='+d+'$.','$\\vec{a}\\cdot\\vec{b}='+(d+pick([-2,2]))+'$.');i1.push('$\\vec{a}\\cdot\\vec{b}='+a1+'\\cdot'+wsg(b1)+'+'+wsg(a2)+'\\cdot'+wsg(b2)+'='+d+'$.');
  var i2=maybe('$|\\vec{a}|='+sq(L)+'$.','$|\\vec{a}|='+L+'$.');i2.push('$|\\vec{a}|=\\sqrt{'+wsg(a1)+'^{2}+'+wsg(a2)+'^{2}}='+sq(L)+'$.');
  var tu=RNG()<0.5;var i3=['Góc giữa hai vectơ $\\vec{a}$ và $\\vec{b}$ là góc '+(tu?'tù':'nhọn')+'.',tu?d<0:d>0,'$\\cos(\\vec{a},\\vec{b})=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\cdot|\\vec{b}|}$ cùng dấu với $\\vec{a}\\cdot\\vec{b}='+d+'$.'];
  var i4=maybe('Vectơ $\\vec{c}='+pt(-a2,a1)+'$ vuông góc với $\\vec{a}$.','Vectơ $\\vec{c}='+pt(a2,a1)+'$ vuông góc với $\\vec{a}$.');
  i4.push(i4[1]?'$\\vec{a}\\cdot\\vec{c}='+a1+'\\cdot'+wsg(-a2)+'+'+wsg(a2)+'\\cdot'+wsg(a1)+'=0$.':'$\\vec{a}\\cdot\\vec{c}='+a1+'\\cdot'+wsg(a2)+'+'+wsg(a2)+'\\cdot'+wsg(a1)+'='+(2*a1*a2)+'\\ne 0$.');
  return tf(11,'TH','Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{a}='+pt(a1,a2)+'$ và $\\vec{b}='+pt(b1,b2)+'$.',[i1,i2,i3,i4],'','Biểu thức tọa độ của tích vô hướng');
}
// ---- Chủ đề 12, 13 ----
function w_sa_sgd1(){
  var A=R(10000,99999),a=A/10000;
  if(RNG()<0.5){var q=Math.round(A/100)/100;return sa(12,'NB','Quy tròn số $'+m(a)+'$ đến hàng phần trăm.',q,'Chữ số hàng phần nghìn là $'+Math.floor(A/10)%10+'$ '+(Math.floor(A/10)%10>=5?'$\\ge 5$ nên tăng chữ số hàng phần trăm thêm $1$':'$<5$ nên giữ nguyên chữ số hàng phần trăm')+', được $'+m(q)+'$.','Quy tròn số');}
  var D=pick([[0.03,0.1,1000],[0.02,0.1,1000],[0.004,0.01,100],[0.005,0.01,100]]),q2=Math.round(A/D[2])*D[2]/10000;
  return sa(12,'TH','Cho số gần đúng $a='+m(a)+'$ với độ chính xác $d='+m(D[0])+'$. Hãy quy tròn số $a$ (đến hàng thích hợp theo độ chính xác).',round(q2,2),
   'Chữ số khác $0$ đầu tiên của $d$ nằm ở hàng '+(D[1]===0.1?'phần trăm':'phần nghìn')+' nên quy tròn $a$ đến hàng '+(D[1]===0.1?'phần mười':'phần trăm')+', được $'+m(round(q2,2))+'$.','Quy tròn số gần đúng');
}
function w_es_tk13(){
  var v0=R(4,6),vals=[v0,v0+1,v0+2,v0+3,v0+4],f;
  for(var z=0;z<200;z++){f=vals.map(function(){return R(2,9);});var mx=Math.max.apply(null,f);if(f.filter(function(x){return x===mx;}).length===1)break;}
  var n=f.reduce(function(s,x){return s+x;},0),sm=vals.reduce(function(s,x,i){return s+x*f[i];},0),mu=sm/n,arr=[];vals.forEach(function(x,i){for(var j=0;j<f[i];j++)arr.push(x);});
  var me=median(arr),mo=vals[f.indexOf(Math.max.apply(null,f))];
  var c=pick(['Điểm kiểm tra thường xuyên môn Toán','Số giờ tự học mỗi ngày (quy đổi theo thang)','Số sản phẩm thủ công hoàn thành trong tuần']);
  var tb='\\begin{array}{|c|'+'c|'.repeat(5)+'}\\hline \\text{Giá trị} & '+vals.join(' & ')+'\\\\\\hline \\text{Tần số} & '+f.join(' & ')+'\\\\\\hline\\end{array}';
  return ek(es(13,'TH',c+' của một nhóm học sinh được cho bởi bảng tần số sau:\n$'+tb+'$\nTìm số trung bình (làm tròn đến hàng phần trăm), trung vị và mốt của mẫu số liệu.',
   'Cỡ mẫu $n='+f.join('+')+'='+n+'$ ($0{,}25$ điểm).\n$\\overline{x}=\\frac{'+vals.map(function(x,i){return x+'\\cdot'+f[i];}).join('+')+'}{'+n+'}=\\frac{'+sm+'}{'+n+'}'+(Math.abs(mu*100-Math.round(mu*100))<1e-9?'=':'\\approx ')+m(r2(mu))+'$ ($0{,}25$ điểm).\n'+(n%2?'Trung vị là giá trị thứ $'+((n+1)/2)+'$: $M_e='+m(me)+'$':'Trung vị là trung bình cộng của giá trị thứ $'+(n/2)+'$ và thứ $'+(n/2+1)+'$: $M_e='+m(me)+'$')+' ($0{,}25$ điểm).\nGiá trị có tần số lớn nhất là $'+mo+'$ nên mốt $M_o='+mo+'$ ($0{,}25$ điểm).','Số trung bình, trung vị, mốt'),
   [{l:'Số trung bình',v:[mu],t:0.006,st:1},{l:'Trung vị',v:[me],st:2},{l:'Mốt',v:[mo],st:3}]);
}
W.tf[7]=[w_tf_vt7];W.tf[8]=[w_tf_vt8];W.tf[9]=[w_tf_vt9];W.tf[11]=[w_tf_tvh1];
W.sa[8]=[w_sa_vt8];W.sa[9]=[w_sa_vt9];W.sa[12]=[w_sa_sgd1];
W.es[9]=[w_es_vt9];W.es[13]=[w_es_tk13];

// ---- Chủ đề 1: thêm dạng ----
function w_tf_md3(){
  var a=nz(-5,5),mm=RNG()<0.5?pick([4,9,16,25,36]):pick([2,3,5,7,8,12]),sqm=Math.round(Math.sqrt(mm))**2===mm,k=R(2,6),c=R(-30,30);if(c===0)c=k*3;
  var i1=maybe('Mệnh đề “$\\forall x\\in\\mathbb{R},\\ x^{2}'+(a>0?'-':'+')+(2*Math.abs(a))+'x+'+(a*a)+'\\ge 0$” là mệnh đề đúng.','Mệnh đề “$\\forall x\\in\\mathbb{R},\\ x^{2}'+(a>0?'-':'+')+(2*Math.abs(a))+'x+'+(a*a)+'>0$” là mệnh đề đúng.');
  i1.push('$x^{2}'+(a>0?'-':'+')+(2*Math.abs(a))+'x+'+(a*a)+'=(x'+(a>0?'-':'+')+Math.abs(a)+')^{2}\\ge 0$ với mọi $x$, dấu bằng xảy ra khi $x='+a+'$.');
  var i2=['Mệnh đề “$\\exists x\\in\\mathbb{Q},\\ x^{2}='+mm+'$” là mệnh đề đúng.',sqm,sqm?'Chọn $x='+Math.round(Math.sqrt(mm))+'\\in\\mathbb{Q}$.':'$x^{2}='+mm+'\\Leftrightarrow x=\\pm'+sq(mm)+'$ là các số vô tỉ.'];
  var i3=maybe('Mệnh đề “$\\forall n\\in\\mathbb{N},\\ n^{2}+n$ chia hết cho $2$” là mệnh đề đúng.','Mệnh đề “$\\forall n\\in\\mathbb{N},\\ n^{2}+n+1$ chia hết cho $2$” là mệnh đề đúng.');
  i3.push('$n^{2}+n=n(n+1)$ là tích hai số tự nhiên liên tiếp nên chia hết cho $2$; do đó $n^{2}+n+1$ luôn là số lẻ.');
  var ok=c%k===0;var i4=['Mệnh đề “$\\exists x\\in\\mathbb{Z},\\ '+k+'x='+c+'$” là mệnh đề đúng.',ok,ok?'Chọn $x='+(c/k)+'$.':'$'+k+'x='+c+'\\Leftrightarrow x='+frac(c,k)+'\\notin\\mathbb{Z}$.'];
  return tf(1,'TH','Xét tính đúng sai của các mệnh đề sau.',[i1,i2,i3,i4],'','Mệnh đề có lượng từ');
}
function w_sa_md3(){
  var a=R(-6,6),b=R(2,7),st=RNG()<0.5,n=st?2*b-1:2*b+1;
  return sa(1,'TH','Có bao nhiêu số nguyên $x$ làm cho mệnh đề chứa biến “$|x'+(a===0?'':(a>0?'-':'+')+Math.abs(a))+'|'+(st?'<':'\\le ')+b+'$” là mệnh đề đúng?',n,
   '$|x'+(a===0?'':(a>0?'-':'+')+Math.abs(a))+'|'+(st?'<':'\\le ')+b+'\\Leftrightarrow '+(a-b)+(st?'<x<':'\\le x\\le ')+(a+b)+'$, có $'+n+'$ số nguyên.','Mệnh đề chứa biến');
}
function w_sa_md4(){
  var P=pick([[2,3],[2,5],[3,4],[3,5],[4,6],[4,10],[6,9]]),a=P[0],b=P[1],g=gcd(a,b),L=a*b/g,N=R(4,9)*10+R(0,9),n=Math.floor(N/a)+Math.floor(N/b)-Math.floor(N/L);
  return sa(1,'VD','Có bao nhiêu số nguyên dương $n\\le '+N+'$ làm cho mệnh đề “$n$ chia hết cho $'+a+'$ hoặc $n$ chia hết cho $'+b+'$” là mệnh đề đúng?',n,
   'Số bội của $'+a+'$: $'+Math.floor(N/a)+'$; số bội của $'+b+'$: $'+Math.floor(N/b)+'$; số bội chung (bội của $'+L+'$): $'+Math.floor(N/L)+'$. Kết quả: $'+Math.floor(N/a)+'+'+Math.floor(N/b)+'-'+Math.floor(N/L)+'='+n+'$.','Mệnh đề chứa biến, phép hoặc');
}
function w_es_md3(){
  var a=R(1,6),M=R(a+3,15),n=M-a;
  return ek(es(1,'VD','Với $x$ là số thực, cho hai mệnh đề chứa biến $P(x)$: “$x>'+a+'$” và $Q(x)$: “$x^{2}>'+(a*a)+'$”.\na) Xét tính đúng sai của mệnh đề “$\\forall x\\in\\mathbb{R},\\ P(x)\\Rightarrow Q(x)$” và mệnh đề đảo của nó.\nb) Có bao nhiêu số nguyên $x\\in[-'+M+';\\,'+M+']$ sao cho $Q(x)$ đúng nhưng $P(x)$ sai?',
   'a) Nếu $x>'+a+'>0$ thì $x^{2}>'+(a*a)+'$, nên mệnh đề “$\\forall x\\in\\mathbb{R},\\ P(x)\\Rightarrow Q(x)$” đúng ($0{,}25$ điểm).\nMệnh đề đảo “$\\forall x\\in\\mathbb{R},\\ Q(x)\\Rightarrow P(x)$” sai, ví dụ $x=-'+(a+1)+'$ có $x^{2}='+((a+1)*(a+1))+'>'+(a*a)+'$ nhưng $x<'+a+'$ ($0{,}25$ điểm).\nb) $Q(x)$ đúng $\\Leftrightarrow x>'+a+'$ hoặc $x<-'+a+'$; $P(x)$ sai $\\Leftrightarrow x\\le '+a+'$. Do đó cần $x<-'+a+'$ ($0{,}25$ điểm).\nKết hợp $x$ nguyên, $x\\ge -'+M+'$: $x\\in\\{-'+M+';\\,\\ldots;\\,-'+(a+1)+'\\}$, có $'+n+'$ số ($0{,}25$ điểm).','Mệnh đề kéo theo, mệnh đề đảo'),
   [{l:'Số giá trị nguyên của $x$',v:[n],st:3}]);
}
W.tf[1].push(w_tf_md3);W.sa[1].push(w_sa_md3,w_sa_md4);W.es[1].push(w_es_md3);

/* ================== DANH MUC ================== */
var G={
 mcq:{1:[g_phudinh,g_menhde,g_menhdechuabien],2:[g_khoang,g_taphuuhan,g_demnguyen,g_bu],3:[g_capnghiem,g_nhanbiet_bpt],4:[g_he_diem],5:[g_gtlg,g_goc_bu,g_cos_tu_sin,g_bieuthuc_lg],6:[g_cosin,g_dientich,g_R,g_congthuc],
   7:[g_vecto_bang,g_dem_vecto],8:[g_chasles,g_dodai],9:[g_trungdiem_trongtam,g_trongtam_dodai],10:[g_toado_vecto,g_trungdiem_toado,g_trongtam_toado,g_tohop,g_ij,g_dodai_toado,g_hbh],11:[g_tichvh_toado,g_tichvh_goc,g_goc_toado,g_vuonggoc],
   12:[g_quytron_d,g_quytron_hang],13:[g_trungbinh,g_trungvi,g_mot,g_tb_bang],14:[g_khoangbt,g_tuphanvi,g_phuongsai]},
 tf:{2:[tf_taphop],4:[tf_lp],6:[tf_tamgiac],10:[tf_toado],13:[tf_thongke]},
 sa:{2:[sa_venn],4:[sa_lp],6:[sa_khoangcach,sa_chieucao],8:[sa_hopluc],10:[sa_diemtruc],11:[sa_cong,sa_tichvh],13:[sa_trungbinh],14:[sa_dolechchuan,sa_tuphanvi]},
 es:{4:[es_lp],6:[es_tamgiac],10:[es_toado],14:[es_thongke]}
};
function run(fn){for(var i=0;i<60;i++){try{var q=fn();if(q)return q;}catch(e){if(i===59)throw e;}}throw new Error('gen fail '+fn.name);}
function gen(type,topic){var arr=G[type][topic];if(!arr||!arr.length)return null;return run(pick(arr));}
var API={G:G,W:W,gen:gen,run:run,setRNG:function(f){RNG=f;},shuf:function(a){return shuf(a);},R:R,pick:pick,fmt:fmt};
if(typeof module!=='undefined')module.exports=API;else window.GEN=API;
})();
