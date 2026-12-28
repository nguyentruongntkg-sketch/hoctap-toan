/* Đề ôn tập theo ma trận kiểm tra cuối học kì I Toán 10 (KNTT): Đề 18 đến Đề 23.
   Mỗi đề có khung câu cố định theo ma trận; số liệu thay đổi sau mỗi lần làm. */
(function(){
'use strict';
var RNG=Math.random;
function R(a,b){return a+Math.floor(RNG()*(b-a+1));}
function pick(a){return a[Math.floor(RNG()*a.length)];}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(RNG()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a;}
function nz(a,b){var x;do{x=R(a,b);}while(x===0);return x;}
function round(x,d){var p=Math.pow(10,d);return Math.round(x*p+1e-9*Math.sign(x))/p;}
function fmt(x,d){if(d!==undefined)x=round(x,d);var s=String(round(x,10));return s.replace('.',',');}
function m(x,d){return fmt(x,d).replace(',','{,}');}
function big(n){var s=String(Math.abs(n));var o='';while(s.length>3){o='\\,'+s.slice(-3)+o;s=s.slice(0,-3);}return (n<0?'-':'')+s+o;}
function frac(p,q){if(q<0){p=-p;q=-q;}var g=gcd(p,q)||1;p/=g;q/=g;if(q===1)return String(p);return (p<0?'-':'')+'\\frac{'+Math.abs(p)+'}{'+q+'}';}
function ssq(n){var k=1,mm=n;for(var i=2;i*i<=mm;i++){while(mm%(i*i)===0){mm/=i*i;k*=i;}}return [k,mm];}
function sq(n){if(n===0)return '0';var r=ssq(n);if(r[1]===1)return String(r[0]);return (r[0]===1?'':r[0])+'\\sqrt{'+r[1]+'}';}
function P2(x,y){return '\\left('+x+';\\,'+y+'\\right)';}
function PT(p){return P2(p[0],p[1]);}
function V(s){return '\\overrightarrow{'+s+'}';}
function sgnTerm(c,v,first){if(c===0)return '';var s=c<0?'-':(first?'':'+');var a=Math.abs(c);return s+(a===1&&v?'':a)+v;}
function lin(a,b,c){var s=sgnTerm(a,'x',true);s+=sgnTerm(b,'y',s==='');if(c)s+=sgnTerm(c,'',s==='');return s||'0';}
function sys(rows){return '\\left\\{\\begin{array}{l}'+rows.join('\\\\')+'\\end{array}\\right.';}
function E(msg){throw new Error(msg);}
function norm(s){return String(s).replace(/\s+/g,'').replace(/\\left|\\right|\\,/g,'');}
function mcq(t,lv,q,ok,ds,sol,dang){var all=[ok].concat(ds);if(all.length!==4)E('so phuong an');var seen={};all.forEach(function(o){var k=norm(o);if(seen[k])E('trung phuong an '+o);seen[k]=1;});return {type:'mcq',topic:t,lv:lv,dang:dang||'',q:q,opts:all,key:0,sol:sol,gen:true};}
function tf(t,lv,q,items,sol,dang){if(items.length!==4)E('tf');var nT=items.filter(function(i){return i[1];}).length;if(nT===0||nT===4)E('tf toan dung hoac toan sai');return {type:'tf',topic:t,lv:lv,dang:dang||'',q:q,st:items.map(function(i){return i[0];}),key:items.map(function(i){return i[1]?'D':'S';}),sol:items.map(function(i,k){return 'abcd'[k]+') '+(i[1]?'Đúng. ':'Sai. ')+i[2];}).join('\n')+(sol?'\n'+sol:''),gen:true};}
function sa(t,lv,q,ans,sol,dang){var s=fmt(ans);if(s.length>4)E('dap an qua dai '+s);return {type:'sa',topic:t,lv:lv,dang:dang||'',q:q,key:s,sol:sol,gen:true};}
function es(t,lv,q,sol,dang){return {type:'es',topic:t,lv:lv,dang:dang||'',q:q,sol:sol,gen:true,pts:1};}
function ek(x,kq){x.kq=kq;return x;}
function dsPick(ok,cands,n){var seen={};seen[norm(ok)]=1;var out=[];shuf(cands).forEach(function(c){if(out.length<n&&!seen[norm(c)]){seen[norm(c)]=1;out.push(c);}});if(out.length<n)E('thieu nhieu');return out;}
function lc1(w){return w.charAt(0).toLowerCase()+w.slice(1);}
function hk(p,q){return sgnTerm(p,'h',true)+sgnTerm(q,'k',false);}
function D(x){return '$'+x+'$';}
/* ---------- vectơ: kiểm tra đẳng thức bằng tọa độ ---------- */
function vsum(P,terms){var x=0,y=0;terms.forEach(function(t){var a=P[t[1][0]],b=P[t[1][1]];x+=t[0]*(b[0]-a[0]);y+=t[0]*(b[1]-a[1]);});return [x,y];}
function vtex(terms){if(!terms.length)return '\\vec{0}';var s='';terms.forEach(function(t,i){var k=t[0];var sg=k<0?'-':(i?'+':'');var a=Math.abs(k);var c=a===1?'':(Math.abs(a-Math.round(a))<1e-9?String(a):(function(){for(var q=2;q<=6;q++){if(Math.abs(a*q-Math.round(a*q))<1e-9)return '\\frac{'+Math.round(a*q)+'}{'+q+'}';}return String(a);})());s+=sg+c+V(t[1]);});return s;}
function veq(P,L,Rr){var a=vsum(P,L),b=vsum(P,Rr);return Math.abs(a[0]-b[0])<1e-6&&Math.abs(a[1]-b[1])<1e-6;}
function vlen(P,terms){var v=vsum(P,terms);return Math.sqrt(v[0]*v[0]+v[1]*v[1]);}
function eqTex(L,Rr){return '$'+vtex(L)+'='+vtex(Rr)+'$';}
/* các đẳng thức: phương án đầu đúng, các phương án còn lại sai (kiểm tra trên hình có tọa độ ngẫu nhiên) */
function vOpts(P,list){list.forEach(function(e,i){var ok=veq(P,e[0],e[1]);if(i===0&&!ok)E('dang thuc dung bi sai');if(i>0&&ok)E('phuong an nhieu dung');});return list.map(function(e){return eqTex(e[0],e[1]);});}
function names(n,pool){return shuf(pool||['A','B','C','D','E','M','N','P','Q','I','K','H']).slice(0,n);}
function tri(){for(var t=0;t<100;t++){var A=[R(-9,9),R(-9,9)],B=[R(-9,9),R(-9,9)],C=[R(-9,9),R(-9,9)];var s=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]);if(Math.abs(s)>8)return [A,B,C];}E('tri');}
/* ---------- thống kê ---------- */
function srt(a){return a.slice().sort(function(x,y){return x-y;});}
function sum(a){return a.reduce(function(s,x){return s+x;},0);}
function mean(a){return sum(a)/a.length;}
function median(a){var s=srt(a),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;}
function quart(a){var s=srt(a),n=s.length;var lo=s.slice(0,Math.floor(n/2)),hi=s.slice(Math.ceil(n/2));return [median(lo),median(s),median(hi)];}
function vari(a){var mu=mean(a);return sum(a.map(function(x){return (x-mu)*(x-mu);}))/a.length;}
function list(a){return a.map(function(x){return m(x);}).join(';\\ ');}
function isInt(x){return Math.abs(x-Math.round(x))<1e-9;}
function cosTxt(A){return {30:'\\frac{\\sqrt{3}}{2}',45:'\\frac{\\sqrt{2}}{2}',60:'\\frac{1}{2}',90:'0',120:'-\\frac{1}{2}',135:'-\\frac{\\sqrt{2}}{2}',150:'-\\frac{\\sqrt{3}}{2}'}[A];}
function sinTxt(A){return {30:'\\frac{1}{2}',45:'\\frac{\\sqrt{2}}{2}',60:'\\frac{\\sqrt{3}}{2}',90:'1',120:'\\frac{\\sqrt{3}}{2}',135:'\\frac{\\sqrt{2}}{2}',150:'\\frac{1}{2}'}[A];}
function cosv(A){return Math.cos(A*Math.PI/180);}
/* ---------- bài toán tối ưu (hệ bất phương trình) ---------- */
function lpMake(){
  for(var t=0;t<2000;t++){
    var x0=R(2,9),y0=R(2,9);var a1=R(1,5),b1=R(1,5),a2=R(1,5),b2=R(1,5);if(a1*b2===a2*b1)continue;
    if(gcd(a1,b1)>1||gcd(a2,b2)>1)continue;
    if(!(a1/b1>a2/b2)){var s=a1;a1=a2;a2=s;s=b1;b1=b2;b2=s;}
    var c1=a1*x0+b1*y0,c2=a2*x0+b2*y0;var X=Math.min(c1/a1,c2/a2),Y=Math.min(c1/b1,c2/b2);
    if(Math.abs(X-c1/a1)>1e-9||Math.abs(Y-c2/b2)>1e-9)continue;
    if(!isInt(X)||!isInt(Y))continue;
    var p=R(2,9),q=R(2,9);var r=p/q;if(!(r<a1/b1&&r>a2/b2))continue;
    var Vx=[[0,0],[X,0],[x0,y0],[0,Y]].map(function(v){return [v[0],v[1],p*v[0]+q*v[1]];});
    var mx=Vx.reduce(function(mm,v){return v[2]>mm[2]?v:mm;});if(mx[0]!==x0||mx[1]!==y0)continue;
    if(Vx.filter(function(v){return Math.abs(v[2]-mx[2])<1e-9;}).length>1)continue;
    return {x0:x0,y0:y0,a1:a1,b1:b1,a2:a2,b2:b2,c1:c1,c2:c2,X:X,Y:Y,p:p,q:q,V:Vx,F:p*x0+q*y0};
  }
  E('lp');
}
function inSys(L,u,v){return u>=0&&v>=0&&L.a1*u+L.b1*v<=L.c1&&L.a2*u+L.b2*v<=L.c2;}
/* ctx: {intro, x, y, r1, r2, u1, u2, pu, need: function(L) -> câu dữ kiện} */
function lpTF(ctx,form){
  var L=lpMake();
  var stem=ctx.text(L)+'\nGọi $x$, $y$ lần lượt là '+ctx.xy+' ($x\\ge 0$, $y\\ge 0$).';
  var S=sys([lin(L.a1,L.b1,0)+'\\le '+L.c1,lin(L.a2,L.b2,0)+'\\le '+L.c2,'x\\ge 0','y\\ge 0']);
  var it=[];
  // a) Biết
  if(form.a===1){var tA=RNG()<0.5;var ex=tA?lin(L.a1,L.b1,0)+'\\le '+L.c1:(L.a1!==L.b1?lin(L.b1,L.a1,0)+'\\le '+L.c1:lin(L.a1,L.b1,0)+'\\ge '+L.c1);
    it.push(['Điều kiện về '+ctx.r1+' được biểu thị bởi bất phương trình $'+ex+'$.',tA,'Tổng '+ctx.r1+' cần dùng là $'+lin(L.a1,L.b1,0)+'$ và không vượt quá $'+L.c1+'$ nên ta có $'+lin(L.a1,L.b1,0)+'\\le '+L.c1+'$.']);}
  else {var u,v,ok;for(var k=0;k<50;k++){u=R(0,L.X);v=R(0,L.Y+2);ok=L.a2*u+L.b2*v<=L.c2;if((k%2===0)===ok)break;}
    it.push(['Cặp số $'+P2(u,v)+'$ là một nghiệm của bất phương trình $'+lin(L.a2,L.b2,0)+'\\le '+L.c2+'$.',ok,'Thay $x='+u+'$, $y='+v+'$: $'+(L.a2===1?u:L.a2+'\\cdot '+u)+'+'+(L.b2===1?v:L.b2+'\\cdot '+v)+'='+(L.a2*u+L.b2*v)+(ok?'\\le ':'>')+L.c2+'$.']);}
  // b) Hiểu: điểm thuộc miền nghiệm của hệ
  var cand=[];for(var i=0;i<=L.X+1;i++)for(var j=0;j<=L.Y+1;j++){if((i===0&&j===0)||(i===L.x0&&j===L.y0))continue;cand.push([i,j]);}
  var wantT=RNG()<0.5;var pp=shuf(cand).filter(function(c){var o=inSys(L,c[0],c[1]);var one=(L.a1*c[0]+L.b1*c[1]<=L.c1)!==(L.a2*c[0]+L.b2*c[1]<=L.c2);return o===wantT&&(wantT||one);})[0];
  if(!pp)E('khong co diem');
  var c1v=L.a1*pp[0]+L.b1*pp[1],c2v=L.a2*pp[0]+L.b2*pp[1];
  it.push(['Điểm $'+P2(pp[0],pp[1])+'$ thuộc miền nghiệm của hệ bất phương trình $'+S+'$ biểu thị các điều kiện của bài toán.',wantT,
    'Với $'+P2(pp[0],pp[1])+'$: $'+lin(L.a1,L.b1,0)+'='+c1v+(c1v<=L.c1?'\\le ':'>')+L.c1+'$; $'+lin(L.a2,L.b2,0)+'='+c2v+(c2v<=L.c2?'\\le ':'>')+L.c2+'$'+(wantT?'; $x,y\\ge 0$. Vậy điểm này thuộc miền nghiệm.':'. Vậy điểm này không thuộc miền nghiệm.')]);
  // c) Hiểu: đỉnh của miền nghiệm
  var tC=RNG()<0.5;
  var Xw=L.c1/L.a1,Yw=L.c2/L.b2;var bad=[];
  if(isInt(Xw)&&Xw!==L.X)bad.push([[0,0],[Xw,0],[L.x0,L.y0],[0,L.Y]]);
  if(isInt(Yw)&&Yw!==L.Y)bad.push([[0,0],[L.X,0],[L.x0,L.y0],[0,Yw]]);
  bad.push([[0,0],[L.X,0],[L.y0,L.x0],[0,L.Y]]);
  bad=bad.filter(function(b){return !(b[2][0]===L.x0&&b[2][1]===L.y0&&b[1][0]===L.X&&b[3][1]===L.Y);});
  var vt=tC?[[0,0],[L.X,0],[L.x0,L.y0],[0,L.Y]]:pick(bad);
  it.push(['Miền nghiệm của hệ bất phương trình trên là miền tứ giác có các đỉnh $O(0;\\,0)$, $'+PT(vt[1])+'$, $'+PT(vt[2])+'$, $'+PT(vt[3])+'$.',tC,
    'Hai đường thẳng $'+lin(L.a1,L.b1,0)+'='+L.c1+'$ và $'+lin(L.a2,L.b2,0)+'='+L.c2+'$ cắt nhau tại $'+P2(L.x0,L.y0)+'$; đường thẳng $'+lin(L.a1,L.b1,0)+'='+L.c1+'$ cắt $Ox$ tại $'+P2(L.X,0)+'$; đường thẳng $'+lin(L.a2,L.b2,0)+'='+L.c2+'$ cắt $Oy$ tại $'+P2(0,L.Y)+'$. Miền nghiệm là tứ giác với các đỉnh $O(0;\\,0)$, $'+P2(L.X,0)+'$, $'+P2(L.x0,L.y0)+'$, $'+P2(0,L.Y)+'$.']);
  // d) Vận dụng: tối ưu
  var tD=RNG()<0.5;var Fstr=function(v){return L.p+'\\cdot '+v[0]+'+'+L.q+'\\cdot '+v[1]+'='+v[2];};
  var solD='Lợi nhuận $F='+lin(L.p,L.q,0)+'$ ('+ctx.pu+'). Tại các đỉnh: '+L.V.map(function(v){return '$F'+P2(v[0],v[1])+'='+v[2]+'$';}).join('; ')+'. Giá trị lớn nhất là $'+L.F+'$ '+ctx.pu+', đạt khi $x='+L.x0+'$, $y='+L.y0+'$.';
  if(form.d===1){var val=tD?L.F:pick([L.V[1][2],L.V[3][2],L.F+pick([-1,1])*L.p,L.F+pick([-1,1])*L.q].filter(function(z){return z!==L.F&&z>0;}));
    it.push(['Lợi nhuận lớn nhất '+ctx.who+' có thể thu được là $'+val+'$ '+ctx.pu+'.',tD,solD]);}
  else {var xx=tD?L.x0:L.y0,yy=tD?L.y0:L.x0;if(xx===yy){xx=L.X;yy=0;tD=false;}
    it.push(['Để thu được lợi nhuận lớn nhất, '+ctx.who+' cần '+ctx.plan(xx,yy)+'.',tD,solD]);}
  return {stem:stem,items:it,L:L};
}
/* ======================================================================
   ĐỀ 18
   ====================================================================== */
function d18_1(){var pr=pick([[6,3],[10,5],[12,4],[15,5],[9,3],[8,4],[14,7],[12,6],[20,10],[18,9],[12,3],[20,4]]);var a=pr[0],b=pr[1];
  function S(p,q,np,nq){return 'Nếu số tự nhiên $n$ '+(np?'không ':'')+'chia hết cho $'+p+'$ thì $n$ '+(nq?'không ':'')+'chia hết cho $'+q+'$.';}
  return mcq(1,'NB','Cho mệnh đề “'+S(a,b).slice(0,-1)+'”. Mệnh đề đảo của mệnh đề trên là',S(b,a),[S(a,b,1,1),S(b,a,1,1),'Số tự nhiên $n$ chia hết cho $'+a+'$ và $n$ không chia hết cho $'+b+'$.'],
   'Mệnh đề đảo của mệnh đề $P\\Rightarrow Q$ là $Q\\Rightarrow P$. Ở đây $P$: “$n$ chia hết cho $'+a+'$”, $Q$: “$n$ chia hết cho $'+b+'$”. Vậy mệnh đề đảo là “'+S(b,a).slice(0,-1)+'”.','Mệnh đề đảo');}
function d18_2(){var a=R(-6,0),c=a+R(1,3),b=c+R(1,4),d=b+R(1,4);var Al=pick(['[','(']),Ar=pick([']',')']),Bl=pick(['[','(']),Br=pick([']',')']);
  var A=Al+a+';\\,'+b+Ar,B=Bl+c+';\\,'+d+Br;var cr=Bl==='('?']':')';
  var ok=Al+a+';\\,'+c+cr;var d1=Al+a+';\\,'+c+(cr===']'?')':']');var d2=Bl+c+';\\,'+b+Ar;var d3=(Ar===')'?'[':'(')+b+';\\,'+d+Br;
  return mcq(2,'TH','Cho hai tập hợp $A='+A+'$ và $B='+B+'$. Tập hợp $A\\setminus B$ là','$'+ok+'$',['$'+d1+'$','$'+d2+'$','$'+d3+'$'],
   '$A\\setminus B$ gồm các phần tử thuộc $A$ nhưng không thuộc $B$. Biểu diễn trên trục số, bỏ khỏi $A$ phần chung với $B$ là $'+d2+'$, ta được $A\\setminus B='+ok+'$ (điểm $'+c+'$ '+(cr===']'?'không thuộc $B$ nên được giữ lại':'thuộc $B$ nên bị loại')+').','Hiệu của hai tập hợp');}
function d18_3(){var it=pick([['quyển vở','cây bút'],['hộp sữa','gói bánh'],['kg gạo','kg đường']]);var p=R(3,9),q=R(2,9);if(p===q)E('p=q');var k=R(10,30)*10;var who=pick(['Một học sinh','Bạn Lan','Bạn Ka Sa']);
  var L=function(x,y,op){return '$'+x+'x+'+y+'y'+op+k+'$';};var ok=L(p,q,'\\le ');var ds=[L(p,q,'\\ge '),L(q,p,'\\le '),L(p,q,'<')];
  return mcq(3,'NB',who+' có không quá $'+k+'$ nghìn đồng để mua $x$ '+it[0]+' (giá $'+p+'$ nghìn đồng mỗi '+it[0].split(' ')[0]+') và $y$ '+it[1]+' (giá $'+q+'$ nghìn đồng mỗi '+it[1].split(' ')[0]+'). Bất phương trình biểu thị điều kiện về số tiền là',ok,ds,
   'Số tiền mua $x$ '+it[0]+' là $'+p+'x$ (nghìn đồng), mua $y$ '+it[1]+' là $'+q+'y$ (nghìn đồng). Tổng số tiền không quá $'+k+'$ nghìn đồng nên $'+p+'x+'+q+'y\\le '+k+'$.','Bất phương trình bậc nhất hai ẩn');}
function d18_4(){var T=names(3,['A','B','C','D','E','F','M','N','P','H','K','Q']);var i=R(0,2);var v=T[i],o=T.filter(function(x){return x!==v;});var side=o[0]+o[1];
  return mcq(6,'NB','Cho tam giác $'+T.join('')+'$ có $R$ là bán kính đường tròn ngoại tiếp. Khẳng định nào sau đây đúng?','$\\frac{'+side+'}{\\sin '+v+'}=2R$',['$\\frac{'+side+'}{\\sin '+o[0]+'}=2R$','$\\frac{'+side+'}{\\sin '+v+'}=R$','$\\frac{\\sin '+v+'}{'+side+'}=2R$'],
   'Theo định lí sin, mỗi cạnh chia cho sin của góc đối diện bằng $2R$. Cạnh $'+side+'$ đối diện với góc $'+v+'$ nên $\\frac{'+side+'}{\\sin '+v+'}=2R$.','Định lí sin');}
function d18_5(){var L=['A','B','C','D','E','F'];var P={O:[0,0]};L.forEach(function(x,k){P[x]=[Math.cos(k*Math.PI/3),Math.sin(k*Math.PI/3)];});var i=R(0,5);function N(k){return L[(i+k)%6];}
  var tgt=[[1,'O'+N(0)]];var good=pick([[[1,N(3)+'O']],[[1,N(2)+N(1)]],[[1,N(4)+N(5)]]]);
  var bads=[[[1,'O'+N(3)]],[[1,N(0)+'O']],[[1,'O'+N(1)]],[[1,N(1)+N(2)]]];var list=[[tgt,good]].concat(shuf(bads).slice(0,3).map(function(b){return [tgt,b];}));
  list.forEach(function(e,k){var ok=veq(P,e[0],e[1]);if((k===0)!==ok)E('hex');});
  return mcq(7,'NB','Cho lục giác đều $ABCDEF$ có tâm $O$. Vectơ nào sau đây bằng vectơ $'+V('O'+N(0))+'$?','$'+vtex(good)+'$',list.slice(1).map(function(e){return '$'+vtex(e[1])+'$';}),
   'Lục giác đều được chia thành sáu tam giác đều chung đỉnh $O$, nên các vectơ cùng hướng và cùng độ dài với $'+V('O'+N(0))+'$ thì bằng nó. Ta có $'+vtex(good)+'$ cùng hướng và cùng độ dài với $'+V('O'+N(0))+'$. Các vectơ còn lại hoặc ngược hướng, hoặc không cùng phương với $'+V('O'+N(0))+'$.','Hai vectơ bằng nhau');}
function half3(a){return a%2?'\\frac{'+a+'\\sqrt{3}}{2}':(a/2===1?'':a/2)+'\\sqrt{3}';}
function lenTxt(a,k){/* a*sqrt(k) */var r=ssq(a*a*k);return sq(a*a*k);}
function d18_6(){var T=names(3,['A','B','C','M','N','P','D','E','F']);var A=T[0],B=T[1],C=T[2];var a=R(2,9);var P={};P[A]=[0,0];P[B]=[a,0];P[C]=[0,a];var Q4=['D','E','K','Q','H'].filter(function(z){return T.indexOf(z)<0;})[0];
  var f=pick([0,1,2]);var ex=[[[1,A+B],[1,A+C]],[[1,A+B],[-1,A+C]],[[1,B+A],[1,B+C]]][f];var len=[a*Math.SQRT2,a*Math.SQRT2,a*Math.sqrt(5)][f];if(Math.abs(vlen(P,ex)-len)>1e-6)E('d18_6');
  var r2=(a===1?'':a)+'\\sqrt{2}',r5=(a===1?'':a)+'\\sqrt{5}';var ok='$'+(f<2?r2:r5)+'$';var c=['$'+r2+'$','$'+r5+'$','$'+(2*a)+'$','$'+a+'$','$'+(a%2===0?(a/2===1?'':a/2)+'\\sqrt{2}':'\\frac{'+a+'\\sqrt{2}}{2}')+'$'];
  var sol=['Dựng hình vuông $'+A+B+Q4+C+'$, theo quy tắc hình bình hành $'+V(A+B)+'+'+V(A+C)+'='+V(A+Q4)+'$ nên độ dài cần tìm bằng $'+A+Q4+'='+B+C+'=\\sqrt{'+a+'^{2}+'+a+'^{2}}='+r2+'$.','$'+V(A+B)+'-'+V(A+C)+'='+V(C+B)+'$ nên độ dài cần tìm bằng $'+C+B+'=\\sqrt{'+a+'^{2}+'+a+'^{2}}='+r2+'$.','Gọi $K$ là trung điểm của $'+A+C+'$, ta có $'+V(B+A)+'+'+V(B+C)+'=2'+V(B+'K')+'$ và $'+B+'K=\\sqrt{'+B+A+'^{2}+'+A+'K^{2}}=\\sqrt{'+a+'^{2}+'+frac(a,2)+'^{2}}='+((a%2===0)?(a/2===1?'':a/2)+'\\sqrt{5}':'\\frac{'+a+'\\sqrt{5}}{2}')+'$. Do đó độ dài cần tìm bằng $2'+B+'K='+r5+'$.'][f];
  return mcq(8,'TH','Cho tam giác $'+T.join('')+'$ vuông cân tại $'+A+'$ có $'+A+B+'='+A+C+'='+a+'$. Độ dài của vectơ $'+vtex(ex)+'$ bằng',ok,dsPick(ok,c,3),sol,'Độ dài tổng, hiệu vectơ');}
function d18_7(){var k=pick([-5,-4,-3,-2,2,3,4,5]);var a=Math.abs(k);var neg=k<0;var b='\\vec{b}='+(k<0?'-':'')+a+'\\vec{a}';
  function S(h,len){return 'Vectơ $'+'\\vec{b}'+'$ '+(h?'cùng hướng':'ngược hướng')+' với $\\vec{a}$ và $|\\vec{b}|='+len+'|\\vec{a}|$.';}
  return mcq(9,'NB','Cho vectơ $\\vec{a}\\ne\\vec{0}$ và $'+b+'$. Khẳng định nào sau đây đúng?',S(!neg,a),[S(neg,a),S(!neg,'\\frac{1}{'+a+'}'),S(neg,'\\frac{1}{'+a+'}')],
   'Với $k='+k+'$, vectơ $k\\vec{a}$ '+(neg?'ngược hướng':'cùng hướng')+' với $\\vec{a}$ (vì $k'+(neg?'<':'>')+'0$) và có độ dài $|k|\\cdot|\\vec{a}|='+a+'|\\vec{a}|$.','Tích của vectơ với một số');}
function d18_8(){var A=[R(-6,6),R(-6,6)],B=[R(-6,6),R(-6,6)];if(A[0]===B[0]&&A[1]===B[1])B[0]++;var k=pick([2,3,-1,-2]);var u=[B[0]-A[0],B[1]-A[1]];var M=[A[0]+k*u[0],A[1]+k*u[1]];
  var ok='$'+PT(M)+'$';var c=['$'+P2(k*u[0],k*u[1])+'$','$'+P2(A[0]-k*u[0],A[1]-k*u[1])+'$','$'+P2(B[0]+k*u[0],B[1]+k*u[1])+'$','$'+P2(k*B[0],k*B[1])+'$'];
  return mcq(10,'TH','Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A'+PT(A)+'$ và $B'+PT(B)+'$. Tọa độ điểm $M$ thỏa mãn $'+V('AM')+'='+(k===-1?'-':k)+V('AB')+'$ là',ok,dsPick(ok,c,3),
   '$'+V('AB')+'='+PT(u)+'$. Gọi $M(x;\\,y)$ thì $'+V('AM')+'=\\left(x-('+A[0]+');\\,y-('+A[1]+')\\right)$. Từ $'+V('AM')+'='+(k===-1?'-':k)+V('AB')+'$ suy ra $x='+A[0]+'+('+k*u[0]+')='+M[0]+'$, $y='+A[1]+'+('+k*u[1]+')='+M[1]+'$. Vậy $M'+PT(M)+'$.','Tọa độ điểm');}
function d18_9(){var p=R(2,9),q=R(2,9);var f=pick([0,1,2]);var rel=['cùng hướng','ngược hướng','vuông góc với nhau'][f];var val=[p*q,-p*q,0][f];var ang=['0^{\\circ}','180^{\\circ}','90^{\\circ}'][f];
  var ok='$'+val+'$';var c=['$'+(p*q)+'$','$'+(-p*q)+'$','$0$','$'+(p+q)+'$'];
  return mcq(11,'NB','Cho hai vectơ $\\vec{a}$, $\\vec{b}$ '+rel+', có $|\\vec{a}|='+p+'$ và $|\\vec{b}|='+q+'$. Tích vô hướng $\\vec{a}\\cdot\\vec{b}$ bằng',ok,dsPick(ok,c,3),
   'Hai vectơ '+rel+' nên $(\\vec{a},\\vec{b})='+ang+'$. Do đó $\\vec{a}\\cdot\\vec{b}=|\\vec{a}|\\cdot|\\vec{b}|\\cos'+ang+'='+p+'\\cdot '+q+'\\cdot('+[1,-1,0][f]+')='+val+'$.','Định nghĩa tích vô hướng');}
function d18_10(){var a=R(1000,9999)/100;var ab=Math.round(a*10)/10;if(Math.abs(a-ab)<1e-9)a+=0.03;a=round(a,2);var d=round(Math.abs(a-ab),2);var ctx=pick([['khối lượng thực của một bao gạo','kg'],['chiều dài thực của một thanh gỗ','cm'],['thể tích thực của một can nước mắm','lít'],['chiều cao thực của một cây thốt nốt','m']]);
  var ok='$'+m(d)+'$ '+ctx[1];var c=[m(round(d*10,2)),m(round(a+ab,2)),m(round(d/10,3)),m(round(1-d,2))].map(function(x){return '$'+x+'$ '+ctx[1];});
  return mcq(12,'NB','Biết '+ctx[0]+' là $'+m(a)+'$ '+ctx[1]+', người ta ghi lại giá trị gần đúng là $'+m(ab)+'$ '+ctx[1]+'. Sai số tuyệt đối của số gần đúng này là',ok,dsPick(ok,c,3),
   'Sai số tuyệt đối $\\Delta=|a-\\overline{a}|=|'+m(a)+'-'+m(ab)+'|='+m(d)+'$ ('+ctx[1]+').','Sai số tuyệt đối');}
function d18_11(){for(var t=0;t<200;t++){var n=R(9,12);var a=[];for(var i=0;i<n;i++)a.push(R(0,6));var f={};a.forEach(function(x){f[x]=(f[x]||0)+1;});var mx=Math.max.apply(null,Object.keys(f).map(function(k){return f[k];}));var mo=Object.keys(f).filter(function(k){return f[k]===mx;});if(mo.length!==1||mx<3)continue;var M=+mo[0];
    var oth=Object.keys(f).map(Number).filter(function(x){return x!==M;});if(oth.length<3)continue;
    var ok='$'+M+'$';var c=[Math.max.apply(null,a),Math.min.apply(null,a),mx,median(a)].filter(function(x){return x!==M;}).map(function(x){return '$'+m(x)+'$';}).concat(oth.map(function(x){return '$'+x+'$';}));
    return mcq(13,'NB','Số học sinh đi học muộn của một trường trong '+n+' ngày được ghi lại như sau: $'+list(a)+'$. Mốt của mẫu số liệu trên là',ok,dsPick(ok,c,3),
     'Giá trị $'+M+'$ xuất hiện nhiều nhất ('+mx+' lần) nên mốt của mẫu số liệu là $M_o='+M+'$.','Mốt');}E('mot');}
function d18_12(){for(var t=0;t<3000;t++){var n=pick([4,5,6]);var a=[];for(var i=0;i<n;i++)a.push(R(1,20));if(new Set(a).size<3)continue;var mu=mean(a);if(!isInt(mu))continue;var v=vari(a);if(!isInt(v)||v===0)continue;var s=Math.sqrt(v);if(!isInt(s))continue;
    var ok='$'+s+'$';var c=['$'+v+'$','$'+(s+1)+'$','$'+m(round(s/2,2))+'$','$'+(2*s)+'$'];
    return mcq(14,'TH','Cho mẫu số liệu: $'+list(a)+'$. Độ lệch chuẩn của mẫu số liệu trên bằng',ok,dsPick(ok,c,3),
     'Số trung bình $\\overline{x}=\\frac{'+sum(a)+'}{'+n+'}='+mu+'$. Phương sai $s^{2}=\\frac{1}{'+n+'}\\left['+a.map(function(x){return '('+x+'-'+mu+')^{2}';}).join('+')+'\\right]='+v+'$. Độ lệch chuẩn $s=\\sqrt{'+v+'}='+s+'$.','Độ lệch chuẩn');}E('dlc');}
function d18_tf1(){var r=lpTF({text:function(L){return 'Một cơ sở ở thị xã Tịnh Biên (An Giang) làm hai sản phẩm từ cây thốt nốt là đường thốt nốt và bánh bò thốt nốt. Mỗi mẻ đường cần $'+L.a1+'$ giờ nấu và $'+L.a2+'$ thùng nước thốt nốt; mỗi mẻ bánh cần $'+L.b1+'$ giờ nấu và $'+L.b2+'$ thùng nước thốt nốt. Mỗi ngày cơ sở có tối đa $'+L.c1+'$ giờ nấu và $'+L.c2+'$ thùng nước thốt nốt. Mỗi mẻ đường lãi $'+L.p+'$ trăm nghìn đồng, mỗi mẻ bánh lãi $'+L.q+'$ trăm nghìn đồng.';},
   xy:'số mẻ đường và số mẻ bánh làm trong một ngày',r1:'số giờ nấu',pu:'trăm nghìn đồng',who:'cơ sở',plan:function(x,y){return 'làm $'+x+'$ mẻ đường và $'+y+'$ mẻ bánh mỗi ngày';}},{a:1,d:1});
  return tf(4,'VD',r.stem,r.items,'','Hệ bất phương trình và bài toán tối ưu');}
function coordTF(ctx,dForm){var A,B,C;for(var t=0;t<200;t++){A=[R(-4,6),R(-4,6)];B=[R(-4,8),R(-4,8)];C=[R(-4,8),R(-4,8)];var s=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]);if(Math.abs(s)<4)continue;if((A[0]+B[0]+C[0])%3||(A[1]+B[1]+C[1])%3)continue;break;}
  var AB=[B[0]-A[0],B[1]-A[1]],L2=AB[0]*AB[0]+AB[1]*AB[1];var G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3];
  var it=[];var tA=RNG()<0.5;it.push(['Tọa độ của vectơ $'+V('AB')+'$ là $'+(tA?PT(AB):P2(-AB[0],-AB[1]))+'$.',tA,'$'+V('AB')+'=\\left(x_B-x_A;\\,y_B-y_A\\right)='+PT(AB)+'$.']);
  var tB=RNG()<0.5;var Lw=tB?L2:pick([L2+2,L2-2>0?L2-2:L2+4,AB[0]*AB[0]+AB[1]*AB[1]+2*Math.abs(AB[0]*AB[1])||L2+1]);if(Lw===L2&&!tB)Lw=L2+1;
  it.push(['Khoảng cách từ '+ctx.nA+' đến '+ctx.nB+' bằng $'+sq(Lw)+'$ '+ctx.u+'.',tB,'$AB=\\sqrt{('+AB[0]+')^{2}+('+AB[1]+')^{2}}=\\sqrt{'+L2+'}'+(sq(L2)==='\\sqrt{'+L2+'}'?'':'='+sq(L2))+'$ ('+ctx.u+').']);
  var tC=RNG()<0.5;var Gw=tC?G:pick([[G[0]+1,G[1]],[G[0],G[1]-1],[A[0]+B[0]+C[0],A[1]+B[1]+C[1]]]);
  it.push(['Trọng tâm $G$ của tam giác $ABC$ có tọa độ $'+PT(Gw)+'$.',tC,'$x_G=\\frac{'+A[0]+'+('+B[0]+')+('+C[0]+')}{3}='+G[0]+'$, $y_G=\\frac{'+A[1]+'+('+B[1]+')+('+C[1]+')}{3}='+G[1]+'$. Vậy $G'+PT(G)+'$.']);
  it.push(dForm(A,B,C));
  return {stem:ctx.text(A,B,C),items:it};}
function d18_tf2(){var r=coordTF({text:function(A,B,C){return 'Trên sơ đồ khuôn viên một trường học ở An Giang, người ta gắn hệ trục tọa độ $Oxy$ (đơn vị trên mỗi trục là $10$ m). Cột cờ đặt tại điểm $A'+PT(A)+'$, thư viện đặt tại điểm $B'+PT(B)+'$ và nhà đa năng đặt tại điểm $C'+PT(C)+'$.';},nA:'cột cờ',nB:'thư viện',u:'đơn vị'},
   function(A,B,C){// điểm M trên Ox cách đều A, B
     for(var t=0;t<1;t++){}var num=(B[0]*B[0]+B[1]*B[1])-(A[0]*A[0]+A[1]*A[1]),den=2*(B[0]-A[0]);
     if(den===0)E('den');if(num%den)E('khong nguyen');var x=num/den;var tD=RNG()<0.5;var xw=tD?x:x+pick([-2,-1,1,2]);
     return ['Vòi nước uống đặt tại điểm $M$ trên trục $Ox$ sao cho $M$ cách đều cột cờ và thư viện. Khi đó $M'+P2(xw,0)+'$.',tD,'Gọi $M(x;\\,0)$. $MA=MB\\Leftrightarrow (x-('+A[0]+'))^{2}+('+A[1]+')^{2}=(x-('+B[0]+'))^{2}+('+B[1]+')^{2}\\Leftrightarrow '+den+'x='+num+'\\Leftrightarrow x='+x+'$. Vậy $M'+P2(x,0)+'$.'];});
  return tf(10,'VD',r.stem,r.items,'','Vectơ trong mặt phẳng tọa độ');}
function d18_sa1(){var T=pick([[3,5,7,120],[5,3,7,120],[7,8,13,120],[8,7,13,120],[5,16,19,120],[3,8,7,60],[5,8,7,60],[8,15,13,60],[7,15,13,60],[5,21,19,60],[16,21,19,60],[6,10,14,120],[6,16,14,60],[10,16,14,60]]);var k=pick([1,1,2,3]);var a=T[0]*k,b=T[1]*k,c=T[2]*k,C=T[3];var c2=a*a+b*b-2*a*b*cosv(C);
  if(Math.abs(c2-c*c)>1e-6)E('sa1');
  return sa(6,'TH','Cho tam giác $ABC$ có $BC='+a+'$, $CA='+b+'$ và $\\widehat{ACB}='+C+'^{\\circ}$. Tính độ dài cạnh $AB$.',c,'Theo định lí côsin: $AB^{2}=BC^{2}+CA^{2}-2\\cdot BC\\cdot CA\\cdot\\cos'+C+'^{\\circ}='+a*a+'+'+b*b+(C===120?'+':'-')+(a*b)+'='+c*c+'$. Vậy $AB='+c+'$.','Định lí côsin');}
function d18_sa2(){for(var t=0;t<200;t++){var F=R(6,30)*10,d=R(3,40),a=pick([30,45]);var A=F*d*cosv(a);var ans=Math.round(A);if(String(ans).length>4)continue;
    return sa(11,'VD','Một người kéo chiếc xuồng ba lá đi dọc theo bờ kênh ở huyện Chợ Mới (An Giang) bằng một sợi dây. Lực kéo có độ lớn $'+F+'$ N, hướng của sợi dây hợp với hướng di chuyển của xuồng một góc $'+a+'^{\\circ}$. Tính công (đơn vị: J) của lực kéo khi xuồng di chuyển được $'+d+'$ m (làm tròn kết quả đến hàng đơn vị).',ans,
     'Công của lực $A=\\overrightarrow{F}\\cdot\\overrightarrow{d}=F\\cdot d\\cdot\\cos'+a+'^{\\circ}='+F+'\\cdot '+d+'\\cdot '+cosTxt(a)+'\\approx '+m(round(A,2))+'$ (J). Làm tròn: $'+ans+'$ J.','Công của lực');}E('cong');}
function d18_sa3(){for(var t=0;t<500;t++){var vals=[0,1,2,3,4];var fr=vals.map(function(){return R(2,12);});var n=sum(fr);var S=sum(vals.map(function(x,i){return x*fr[i];}));var mu=S/n;if(isInt(mu*10))continue;var ans=round(mu,1);if(fmt(ans).length>4)continue;
    return sa(13,'TH','Kết quả khảo sát số anh chị em ruột của các học sinh lớp 10A được cho trong bảng sau:\n|Số anh chị em ruột|'+vals.join('|')+'|\n|Số học sinh|'+fr.join('|')+'|\nTính số trung bình của mẫu số liệu (làm tròn kết quả đến hàng phần mười).',ans,
     'Cỡ mẫu $n='+fr.join('+')+'='+n+'$. Số trung bình $\\overline{x}=\\frac{'+vals.map(function(x,i){return x+'\\cdot '+fr[i];}).join('+')+'}{'+n+'}=\\frac{'+S+'}{'+n+'}\\approx '+m(ans)+'$.','Số trung bình');}E('tb');}
function d18_sa4(){var n=R(7,10);var a=[];for(var i=0;i<n;i++)a.push(R(18,45));var r=Math.max.apply(null,a)-Math.min.apply(null,a);
  return sa(14,'NB','Số khách đến tham quan một làng nghề dệt thổ cẩm ở An Giang (đơn vị: chục lượt khách) trong '+n+' ngày được ghi lại như sau: $'+list(a)+'$. Tính khoảng biến thiên của mẫu số liệu trên.',r,
   'Giá trị lớn nhất là $'+Math.max.apply(null,a)+'$, giá trị nhỏ nhất là $'+Math.min.apply(null,a)+'$. Khoảng biến thiên $R='+Math.max.apply(null,a)+'-'+Math.min.apply(null,a)+'='+r+'$.','Khoảng biến thiên');}
function d18_es1(){var T=names(4,['A','B','C','D','M','N','P','Q']);var a=T[0],b=T[1],c=T[2],d=T[3];
  return es(8,'NB','Cho bốn điểm $'+T.join(', ')+'$ bất kì. Chứng minh rằng $'+V(a+b)+'+'+V(c+d)+'='+V(a+d)+'+'+V(c+b)+'$.',
   'Theo quy tắc ba điểm: $'+V(a+b)+'='+V(a+d)+'+'+V(d+b)+'$ ($0{,}25$ điểm).\nDo đó $'+V(a+b)+'+'+V(c+d)+'='+V(a+d)+'+'+V(d+b)+'+'+V(c+d)+'$ ($0{,}25$ điểm).\n$='+V(a+d)+'+\\left('+V(c+d)+'+'+V(d+b)+'\\right)$ ($0{,}25$ điểm).\n$='+V(a+d)+'+'+V(c+b)+'$ (quy tắc ba điểm). Vậy đẳng thức được chứng minh ($0{,}25$ điểm).','Tổng và hiệu của hai vectơ');}
function d18_es2(){var t3=tri();var A=t3[0],B=t3[1],C=t3[2];for(var k=0;k<200&&((A[0]+B[0]+C[0])%3||(A[1]+B[1]+C[1])%3);k++){t3=tri();A=t3[0];B=t3[1];C=t3[2];}if((A[0]+B[0]+C[0])%3||(A[1]+B[1]+C[1])%3)E('G');
  var AB=[B[0]-A[0],B[1]-A[1]],AC=[C[0]-A[0],C[1]-A[1]];var u=[2*AB[0]-AC[0],2*AB[1]-AC[1]];var G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3];
  return ek(es(10,'TH','Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A'+PT(A)+'$, $B'+PT(B)+'$, $C'+PT(C)+'$.\na) Tìm tọa độ của vectơ $\\vec{u}=2'+V('AB')+'-'+V('AC')+'$.\nb) Tìm tọa độ trọng tâm $G$ của tam giác $ABC$.',
   'a) $'+V('AB')+'='+PT(AB)+'$, $'+V('AC')+'='+PT(AC)+'$ ($0{,}25$ điểm).\n$\\vec{u}=\\left(2\\cdot('+AB[0]+')-('+AC[0]+');\\,2\\cdot('+AB[1]+')-('+AC[1]+')\\right)='+PT(u)+'$ ($0{,}25$ điểm).\nb) $x_G=\\frac{x_A+x_B+x_C}{3}=\\frac{'+(A[0]+B[0]+C[0])+'}{3}='+G[0]+'$ ($0{,}25$ điểm).\n$y_G=\\frac{y_A+y_B+y_C}{3}=\\frac{'+(A[1]+B[1]+C[1])+'}{3}='+G[1]+'$. Vậy $G'+PT(G)+'$ ($0{,}25$ điểm).','Tọa độ vectơ, trọng tâm'),[{l:'Tọa độ $\\vec{u}$',v:u,st:1},{l:'Tọa độ trọng tâm $G$',v:G,st:3}]);}
/* hai mẫu số liệu cùng trung bình nguyên, so sánh độ ổn định */
function twoSets(n,lo,hi){for(var t=0;t<5000;t++){var a=[],b=[];for(var i=0;i<n;i++){a.push(R(lo,hi));b.push(R(lo,hi));}var ma=mean(a),mb=mean(b);if(!isInt(ma)||!isInt(mb))continue;var va=vari(a),vb=vari(b);if(!isInt(va*100)||!isInt(vb*100))continue;if(va===0||vb===0)continue;if(Math.abs(va-vb)<1)continue;if(Math.abs(ma-mb)>2)continue;return [a,b,ma,mb,va,vb];}E('twoSets');}
function stabES(topic,stem,nA,nB,unit,conc){return function(){var n=pick([5,6]);var r=twoSets(n,stem.lo,stem.hi);var a=r[0],b=r[1];var sa_=Math.sqrt(r[4]),sb=Math.sqrt(r[5]);var better=r[4]<r[5]?nA:nB;
  function ln(x,mu){return 's^{2}=\\frac{1}{'+n+'}\\left['+x.map(function(v){return '('+v+'-'+mu+')^{2}';}).join('+')+'\\right]';}
  return ek(es(14,'VD',stem.text(a,b,n),
   'Số trung bình: $\\overline{x}_{1}=\\frac{'+sum(a)+'}{'+n+'}='+r[2]+'$; $\\overline{x}_{2}=\\frac{'+sum(b)+'}{'+n+'}='+r[3]+'$ ('+unit+') ($0{,}25$ điểm).\n'+nA+': $'+ln(a,r[2])+'='+m(r[4])+'$; '+nB+': $'+ln(b,r[3])+'='+m(r[5])+'$ ($0{,}25$ điểm).\nĐộ lệch chuẩn: $s_{1}=\\sqrt{'+m(r[4])+'}'+(isInt(sa_*100)?'=':'\\approx ')+m(round(sa_,2))+'$; $s_{2}=\\sqrt{'+m(r[5])+'}'+(isInt(sb*100)?'=':'\\approx ')+m(round(sb,2))+'$ ($0{,}25$ điểm).\nVì $s_{'+(r[4]<r[5]?1:2)+'}<s_{'+(r[4]<r[5]?2:1)+'}$ nên '+conc(better)+' ($0{,}25$ điểm).','So sánh độ phân tán'),[{l:'Số trung bình $\\overline{x}_1$; $\\overline{x}_2$',v:[r[2],r[3]],st:0},{l:'Độ lệch chuẩn $s_1$; $s_2$',v:[round(sa_,2),round(sb,2)],t:0.006,st:2}]);};}
var d18_es3=stabES(14,{lo:12,hi:20,text:function(a,b,n){return 'Thời gian (đơn vị: giây) chạy cự li $100$ m của hai học sinh lớp 10A trong '+n+' lần tập luyện được ghi lại như sau:\n- Bạn Sơn: $'+list(a)+'$.\n- Bạn Hải: $'+list(b)+'$.\nTính số trung bình, phương sai, độ lệch chuẩn của thời gian chạy của mỗi bạn (độ lệch chuẩn làm tròn đến hàng phần trăm). Bạn nào có thành tích ổn định hơn?';}},'Bạn Sơn','Bạn Hải','giây',function(w){return lc1(w)+' có thành tích ổn định hơn';});
/* ======================================================================
   ĐỀ 19
   ====================================================================== */
function divs(n){var r=[];for(var i=1;i<=n;i++)if(n%i===0)r.push(i);return r;}
function setT(a){return '\\left\\{'+a.join(';\\,')+'\\right\\}';}
function d19_1(){var n=pick([12,18,20,28,30,24,16,45]);var dv=divs(n);var ok=setT(dv);var c=[setT(dv.slice(1)),setT(dv.slice(0,-1)),setT([0].concat(dv)),setT(dv.filter(function(x){return x!==dv[1];}))];
  return mcq(2,'NB','Cho tập hợp $A=\\left\\{x\\in\\mathbb{N}\\mid x \\text{ là ước của } '+n+'\\right\\}$. Tập hợp $A$ được viết dưới dạng liệt kê các phần tử là','$A='+ok+'$',dsPick(ok,c,3).map(function(x){return '$A='+x+'$';}),
   'Các ước tự nhiên của $'+n+'$ là $'+dv.join(';\\,')+'$. Vậy $A='+ok+'$.','Cách xác định tập hợp');}
function d19_2(){var a=R(-6,2),b=a+R(2,7);var Al=pick(['[','(']),Ar=pick([']',')']);var A=Al+a+';\\,'+b+Ar;
  var ok='(-\\infty;\\,'+a+(Al==='['?')':']')+'\\cup'+(Ar===']'?'(':'[')+b+';\\,+\\infty)';
  var c=['(-\\infty;\\,'+a+(Al==='['?']':')')+'\\cup'+(Ar===']'?'[':'(')+b+';\\,+\\infty)','(-\\infty;\\,'+a+(Al==='['?')':']')+'\\cap'+(Ar===']'?'(':'[')+b+';\\,+\\infty)',(Al==='['?'(':'[')+a+';\\,'+b+(Ar===']'?')':']'),'(-\\infty;\\,'+b+(Ar===']'?')':']')+'\\cup'+(Al==='['?'(':'[')+a+';\\,+\\infty)'];
  return mcq(2,'TH','Cho tập hợp $A='+A+'$. Phần bù của $A$ trong $\\mathbb{R}$ là','$'+ok+'$',dsPick(ok,c,3).map(D),
   '$C_{\\mathbb{R}}A=\\mathbb{R}\\setminus A$ gồm các số thực không thuộc $A$. Điểm $'+a+'$ '+(Al==='['?'thuộc $A$ nên không thuộc phần bù':'không thuộc $A$ nên thuộc phần bù')+', điểm $'+b+'$ '+(Ar===']'?'thuộc $A$ nên không thuộc phần bù':'không thuộc $A$ nên thuộc phần bù')+'. Vậy $C_{\\mathbb{R}}A='+ok+'$.','Phần bù');}
function d19_3(){for(var t=0;t<200;t++){var a=nz(-6,6),b=nz(-6,6),c=R(-12,12);var op=pick(['<','\\le ','>','\\ge ']);var pts=[];for(var i=0;i<12;i++)pts.push([R(-4,4),R(-4,4)]);
    function sat(p){var v=a*p[0]+b*p[1];return op==='<'?v<c:op==='>'?v>c:op==='\\le '?v<=c:v>=c;}
    var no=pts.filter(function(p){return !sat(p);}),yes=pts.filter(function(p){return sat(p);});if(no.length<1||yes.length<3)continue;
    var u=no[0];var ys=[];yes.forEach(function(p){if(ys.length<3&&!ys.some(function(q){return q[0]===p[0]&&q[1]===p[1];})&&!(p[0]===u[0]&&p[1]===u[1]))ys.push(p);});if(ys.length<3)continue;
    var val=a*u[0]+b*u[1];
    return mcq(3,'NB','Điểm nào sau đây **không** thuộc miền nghiệm của bất phương trình $'+lin(a,b,0)+op+c+'$?','$'+PT(u)+'$',ys.map(function(p){return '$'+PT(p)+'$';}),
     'Thay $'+PT(u)+'$ vào vế trái: $'+a+'\\cdot('+u[0]+')+('+b+')\\cdot('+u[1]+')='+val+'$, không thỏa mãn $'+val+op+c+'$. Các điểm còn lại đều thỏa mãn bất phương trình.','Miền nghiệm của bất phương trình');}E('d19_3');}
var UC={30:['\\frac{\\sqrt{3}}{2}','\\frac{1}{2}','\\frac{\\sqrt{3}}{3}','\\sqrt{3}'],45:['\\frac{\\sqrt{2}}{2}','\\frac{\\sqrt{2}}{2}','1','1'],60:['\\frac{1}{2}','\\frac{\\sqrt{3}}{2}','\\sqrt{3}','\\frac{\\sqrt{3}}{3}'],120:['-\\frac{1}{2}','\\frac{\\sqrt{3}}{2}','-\\sqrt{3}','-\\frac{\\sqrt{3}}{3}'],135:['-\\frac{\\sqrt{2}}{2}','\\frac{\\sqrt{2}}{2}','-1','-1'],150:['-\\frac{\\sqrt{3}}{2}','\\frac{1}{2}','-\\frac{\\sqrt{3}}{3}','-\\sqrt{3}']};
function d19_4(){var al=pick([30,60,120,135,150]);var c=UC[al];var f=pick(['goc','tan','cot']);var Mt='M\\left('+c[0]+';\\,'+c[1]+'\\right)';var ok,ds,sol;
  if(f==='goc'){ok='$\\alpha='+al+'^{\\circ}$';var cand=[30,45,60,120,135,150].filter(function(x){return x!==al&&UC[x][1]!==c[1]||x===180-al;}).filter(function(x){return x!==al;});ds=shuf(cand).slice(0,3).map(function(x){return '$\\alpha='+x+'^{\\circ}$';});
    sol='Ta có $\\cos\\alpha=x_0='+c[0]+'$ và $\\sin\\alpha=y_0='+c[1]+'$ với $0^{\\circ}<\\alpha<180^{\\circ}$ nên $\\alpha='+al+'^{\\circ}$.';}
  else{var i=f==='tan'?2:3;ok='$'+c[i]+'$';var pool=[c[5-i],'-'+c[i],c[0],c[1]].map(function(z){return z.replace('--','');});ds=[];pool.forEach(function(z){if(z!==c[i]&&ds.indexOf('$'+z+'$')<0)ds.push('$'+z+'$');});if(ds.length<3)ds.push('$'+(c[i]==='1'?'0':'1')+'$');ds=ds.slice(0,3);
    sol='Ta có $\\sin\\alpha=y_0='+c[1]+'$ và $\\cos\\alpha=x_0='+c[0]+'$. Do đó $\\'+f+'\\alpha='+(f==='tan'?'\\frac{\\sin\\alpha}{\\cos\\alpha}':'\\frac{\\cos\\alpha}{\\sin\\alpha}')+'='+c[i]+'$.';}
  return mcq(5,'NB','Trên nửa đường tròn đơn vị, cho điểm $'+Mt+'$ và góc $\\alpha=\\widehat{xOM}$ ($0^{\\circ}<\\alpha<180^{\\circ}$). '+(f==='goc'?'Số đo của góc $\\alpha$ là':'Giá trị của $\\'+f+'\\alpha$ bằng'),ok,ds,sol,'Giá trị lượng giác của một góc');}
function d19_5(){var T=names(3,['A','B','C','M','N','P','E','F','K']);var a=T[0],b=T[1],c=T[2];
  var S=[['$'+V(a+b)+'$ và $'+V(b+c)+'$ cùng hướng.',true],['$'+V(a+b)+'$ và $'+V(c+b)+'$ cùng hướng.',false],['$'+V(b+a)+'$ và $'+V(b+c)+'$ cùng hướng.',false],['$'+V(a+b)+'$ và $'+V(a+c)+'$ ngược hướng.',false]];
  return mcq(7,'NB','Cho ba điểm phân biệt $'+a+'$, $'+b+'$, $'+c+'$ thẳng hàng, trong đó $'+b+'$ nằm giữa $'+a+'$ và $'+c+'$. Khẳng định nào sau đây đúng?',S[0][0],S.slice(1).map(function(x){return x[0];}),
   'Vì $'+b+'$ nằm giữa $'+a+'$ và $'+c+'$ nên các vectơ $'+V(a+b)+'$, $'+V(b+c)+'$, $'+V(a+c)+'$ cùng hướng (cùng hướng từ $'+a+'$ đến $'+c+'$); còn $'+V(c+b)+'$, $'+V(b+a)+'$ ngược hướng với chúng.','Hướng của vectơ');}
function d19_6(){var tr=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20],[7,24,25]]);var sw=RNG()<0.5;var p=sw?tr[1]:tr[0],q=sw?tr[0]:tr[1],d=tr[2];var T=['A','B','C','D'];var P={A:[0,0],B:[p,0],C:[p,q],D:[0,q]};
  var f=pick([0,1]);var ex=f?[[1,'AB'],[-1,'AD']]:[[1,'BA'],[1,'BC']];if(Math.abs(vlen(P,ex)-d)>1e-9)E('d19_6');
  var ok='$'+d+'$';var c=['$'+(p+q)+'$','$'+Math.abs(p-q)+'$','$'+(d*d)+'$','$'+sq(p*p+q*q+2)+'$'];
  return mcq(8,'TH','Cho hình chữ nhật $ABCD$ có $AB='+p+'$ và $AD='+q+'$. Độ dài của vectơ $'+vtex(ex)+'$ bằng',ok,dsPick(ok,c,3),
   (f?'$'+V('AB')+'-'+V('AD')+'='+V('DB')+'$':'$'+V('BA')+'+'+V('BC')+'='+V('BD')+'$ (quy tắc hình bình hành)')+' nên độ dài cần tìm bằng $BD=\\sqrt{AB^{2}+AD^{2}}=\\sqrt{'+p*p+'+'+q*q+'}='+d+'$.','Độ dài tổng, hiệu vectơ');}
function d19_7(){var T=names(4,['A','B','M','I','K','O','E','F']);var a=T[0],b=T[1],I=T[2],o=T[3];var P={};P[a]=[R(-9,9),R(-9,9)];P[b]=[R(-9,9),R(-9,9)];if(P[a][0]===P[b][0])P[b][0]+=3;P[I]=[(P[a][0]+P[b][0])/2,(P[a][1]+P[b][1])/2];P[o]=[R(-9,9)+0.37,R(-9,9)+0.71];
  var list=[[[[1,o+a],[1,o+b]],[[2,o+I]]],[[[1,o+a],[1,o+b]],[[1,o+I]]],[[[1,o+a],[1,o+b]],[[0.5,o+I]]],[[[1,o+a],[-1,o+b]],[[2,o+I]]]];
  var op=vOpts(P,list);
  return mcq(9,'NB','Cho đoạn thẳng $'+a+b+'$ có trung điểm $'+I+'$ và $'+o+'$ là một điểm bất kì. Khẳng định nào sau đây đúng?',op[0],op.slice(1),
   'Vì $'+I+'$ là trung điểm của $'+a+b+'$ nên $'+V(I+a)+'+'+V(I+b)+'=\\vec{0}$. Do đó $'+V(o+a)+'+'+V(o+b)+'='+V(o+I)+'+'+V(I+a)+'+'+V(o+I)+'+'+V(I+b)+'=2'+V(o+I)+'$.','Tính chất trung điểm');}
function d19_8(){for(var t=0;t<300;t++){var a=nz(-6,6),b=nz(-6,6),c=nz(-9,9);if((a*c)%b)continue;var mm=a*c/b;if(mm===0)continue;
    var ok='$m='+mm+'$';var cc=['$m='+(-mm)+'$','$m='+frac(b*c,a)+'$','$m='+frac(-b*c,a)+'$','$m='+(mm+1)+'$'];
    return mcq(10,'TH','Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{u}='+P2(a,b)+'$ và $\\vec{v}='+P2('m',c)+'$. Giá trị của $m$ để hai vectơ $\\vec{u}$ và $\\vec{v}$ cùng phương là',ok,dsPick(ok,cc,3),
     '$\\vec{u}$ và $\\vec{v}$ cùng phương $\\Leftrightarrow ('+a+')\\cdot('+c+')-('+b+')\\cdot m=0\\Leftrightarrow '+(b===1?'':b===-1?'-':b)+'m='+(a*c)+'\\Leftrightarrow m='+mm+'$.','Hai vectơ cùng phương');}E('d19_8');}
function d19_9(){var x1=nz(-9,9),y1=nz(-9,9),x2=nz(-9,9),y2=nz(-9,9);var d=x1*x2+y1*y2;var f=1;var u=f?'\\vec{u}='+(x1===1?'':x1===-1?'-':x1)+'\\vec{i}'+(y1>0?'+':'-')+(Math.abs(y1)===1?'':Math.abs(y1))+'\\vec{j}':'\\vec{u}='+P2(x1,y1);var v='\\vec{v}='+P2(x2,y2);
  var ok='$'+d+'$';var c=['$'+(x1*y2+x2*y1)+'$','$'+(x1*x2-y1*y2)+'$','$'+(-d)+'$','$'+(x1+x2+y1+y2)+'$','$'+(d+1)+'$'];
  return mcq(11,'NB','Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $'+u+'$ và $'+v+'$. Tích vô hướng $\\vec{u}\\cdot\\vec{v}$ bằng',ok,dsPick(ok,c,3),
   (f?'$\\vec{u}='+P2(x1,y1)+'$. ':'')+'$\\vec{u}\\cdot\\vec{v}=x_1x_2+y_1y_2=('+x1+')\\cdot('+x2+')+('+y1+')\\cdot('+y2+')='+d+'$.','Biểu thức tọa độ của tích vô hướng');}
function d19_10(){for(var t=0;t<300;t++){var Lr=pick([[1250,5],[2400,6],[850,2],[3200,8],[1600,4],[500,1],[4000,12],[750,3]]);var k=pick([1,2]);var a=Lr[0]*k,d=Lr[1]*k;var del=d/a*100;if(!isInt(del*100))continue;
    var ctx=pick(['chiều dài một đoạn kênh thủy lợi ở huyện Châu Phú (An Giang)','chiều dài một tuyến đê bao chống lũ ở An Giang','chiều dài một đoạn đường giao thông nông thôn ở huyện Tri Tôn (An Giang)']);
    var ok='$'+m(del)+'\\%$';var c=['$'+m(round(del*10,2))+'\\%$','$'+m(round(del/10,3))+'\\%$','$'+d+'\\%$','$'+m(round(a/d/100,2))+'\\%$'];
    return mcq(12,'NB','Kết quả đo '+ctx+' được ghi là $'+big(a)+'\\text{ m}\\pm '+d+'\\text{ m}$. Sai số tương đối của phép đo không vượt quá',ok,dsPick(ok,c,3),
     'Sai số tương đối $\\delta_a=\\frac{\\Delta_a}{|a|}\\le\\frac{d}{|a|}=\\frac{'+d+'}{'+big(a)+'}='+m(del/100)+'='+m(del)+'\\%$.','Sai số tương đối');}E('d19_10');}
function d19_11(){var n=pick([7,9,11]);var a=[];for(var i=0;i<n;i++)a.push(R(5,30));a=srt(a);var md=median(a);var ok='$'+md+'$';var c=[a[(n-1)/2-1],a[(n-1)/2+1],m(round(mean(a),1)),a[0]+a[n-1]].map(function(x){return '$'+x+'$';});
  return mcq(13,'NB','Số buổi tham gia hoạt động tình nguyện trong học kì I của '+n+' đoàn viên được sắp xếp theo thứ tự không giảm như sau: $'+list(a)+'$. Trung vị của mẫu số liệu trên là',ok,dsPick(ok,c,3),
   'Mẫu số liệu đã sắp xếp có $n='+n+'$ (lẻ) giá trị nên trung vị là giá trị đứng ở vị trí thứ $'+((n+1)/2)+'$, tức là $M_e='+md+'$.','Trung vị');}
function d19_12(){var n=pick([8,10,12]);var a=[];for(var i=0;i<n;i++)a.push(R(10,40));var q=quart(a);var iq=q[2]-q[0];if(iq===0)return d19_12();var s=srt(a);
  var ok='$'+m(iq)+'$';var c=[m(s[n-1]-s[0]),m(q[2]),m(q[1]-q[0]),m(iq+1),m(round((q[2]+q[0])/2,1))].map(function(x){return '$'+x+'$';});
  return mcq(14,'TH','Số sản phẩm thủ công đan từ lục bình mà mỗi thành viên của một tổ hợp tác làm được trong một tuần là: $'+list(a)+'$. Khoảng tứ phân vị của mẫu số liệu trên là',ok,dsPick(ok,c,3),
   'Sắp xếp: $'+list(s)+'$. Nửa dưới $'+list(s.slice(0,n/2))+'$ có trung vị $Q_1='+m(q[0])+'$; nửa trên $'+list(s.slice(n/2))+'$ có trung vị $Q_3='+m(q[2])+'$. Khoảng tứ phân vị $\\Delta_Q=Q_3-Q_1='+m(iq)+'$.','Khoảng tứ phân vị');}
function d19_tf1(){var r=lpTF({text:function(L){return 'Một tổ hợp tác ở huyện Chợ Mới (An Giang) đan hai loại sản phẩm từ lục bình là giỏ xách và thảm trải sàn. Mỗi chiếc giỏ cần $'+L.a1+'$ kg lục bình khô và $'+L.a2+'$ giờ công; mỗi tấm thảm cần $'+L.b1+'$ kg lục bình khô và $'+L.b2+'$ giờ công. Trong một tuần, tổ có tối đa $'+L.c1+'$ kg lục bình khô và $'+L.c2+'$ giờ công. Mỗi chiếc giỏ lãi $'+L.p+'0$ nghìn đồng, mỗi tấm thảm lãi $'+L.q+'0$ nghìn đồng.';},
   xy:'số giỏ xách và số thảm trải sàn tổ làm trong một tuần',r1:'khối lượng lục bình khô',pu:'chục nghìn đồng',who:'tổ hợp tác',plan:function(x,y){return 'đan $'+x+'$ giỏ xách và $'+y+'$ tấm thảm trong một tuần';}},{a:2,d:2});
  return tf(4,'VD',r.stem,r.items,'(Đơn vị lợi nhuận trong lời giải: chục nghìn đồng.)','Hệ bất phương trình và bài toán tối ưu');}
function d19_tf2(){var r=coordTF({text:function(A,B,C){return 'Trên bản đồ một khu dân cư ven sông Hậu ở thành phố Long Xuyên (An Giang), người ta gắn hệ trục tọa độ $Oxy$ (đơn vị trên mỗi trục là $100$ m). Trạm y tế đặt tại điểm $A'+PT(A)+'$, chợ đặt tại điểm $B'+PT(B)+'$ và trường tiểu học đặt tại điểm $C'+PT(C)+'$.';},nA:'trạm y tế',nB:'chợ',u:'đơn vị'},
   function(A,B,C){// điểm E trên Oy thẳng hàng A, B
     var dx=B[0]-A[0];if(dx===0)E('dx');var num=A[1]*dx-A[0]*(B[1]-A[1]);if(num%dx)E('khong nguyen');var y=num/dx;var tD=RNG()<0.5;var yw=tD?y:y+pick([-2,-1,1,2]);
     return ['Một cột phát sóng đặt tại điểm $E$ trên trục $Oy$ sao cho $E$, trạm y tế và chợ thẳng hàng. Khi đó $E'+P2(0,yw)+'$.',tD,'Gọi $E(0;\\,y)$. $'+V('AB')+'='+P2(dx,B[1]-A[1])+'$, $'+V('AE')+'='+P2(-A[0],'y-('+A[1]+')')+'$. Ba điểm thẳng hàng khi $'+V('AE')+'$ cùng phương $'+V('AB')+'$: $('+(-A[0])+')\\cdot('+(B[1]-A[1])+')-'+dx+'\\cdot(y-('+A[1]+'))=0\\Leftrightarrow y='+y+'$. Vậy $E'+P2(0,y)+'$.'];});
  return tf(10,'VD',r.stem,r.items,'','Vectơ trong mặt phẳng tọa độ');}
var HERON=[[13,14,15,84],[5,5,6,12],[5,5,8,12],[10,13,13,60],[9,10,17,36],[13,20,21,126],[7,15,20,42],[6,25,29,60],[11,13,20,66],[17,10,9,36],[4,13,15,24],[3,25,26,36]];
function d19_sa1(){var h=pick(HERON);var k=pick([1,1,2]);var a=h[0]*k,b=h[1]*k,c=h[2]*k,S=h[3]*k*k;var p=(a+b+c)/2;var S2=Math.sqrt(p*(p-a)*(p-b)*(p-c));if(Math.abs(S2-S)>1e-9)E('heron');if(String(S).length>4)E('S');
  return sa(6,'TH','Một mảnh vườn hình tam giác ở xã Ô Lâm (An Giang) có độ dài ba cạnh là $'+a+'$ m, $'+b+'$ m và $'+c+'$ m. Tính diện tích của mảnh vườn (đơn vị: m$^{2}$).',S,
   'Nửa chu vi $p=\\frac{'+a+'+'+b+'+'+c+'}{2}='+p+'$. Theo công thức Heron: $S=\\sqrt{p(p-a)(p-b)(p-c)}=\\sqrt{'+p+'\\cdot '+(p-a)+'\\cdot '+(p-b)+'\\cdot '+(p-c)+'}='+S+'$ (m$^{2}$).','Công thức Heron');}
function d19_sa2(){for(var t=0;t<300;t++){var F=R(10,40)*5,d=R(5,30)*2,a=pick([30,60]);var A=F*d*cosv(a);var ans=Math.round(A);if(String(ans).length>4)continue;
    return sa(11,'VD','Trên sân phơi lúa ở huyện Thoại Sơn (An Giang), một người kéo bao lúa trượt trên mặt sân nằm ngang bằng một lực $\\overrightarrow{F}$ có độ lớn $'+F+'$ N, hướng của lực hợp với hướng chuyển động một góc $'+a+'^{\\circ}$. Tính công (đơn vị: J) của lực $\\overrightarrow{F}$ khi bao lúa di chuyển được $'+d+'$ m (làm tròn kết quả đến hàng đơn vị).',ans,
     '$A=F\\cdot d\\cdot\\cos'+a+'^{\\circ}='+F+'\\cdot '+d+'\\cdot '+cosTxt(a)+(isInt(A)?'=':'\\approx ')+m(round(A,2))+'$ (J)'+(isInt(A)?'.':'. Làm tròn: $'+ans+'$ J.'),'Công của lực');}E('cong2');}
function d19_sa3(){for(var t=0;t<200;t++){var n=pick([8,10,12]);var a=[];for(var i=0;i<n;i++)a.push(R(2,20));var md=median(a);if(fmt(md).length>4)continue;var s=srt(a);
    return sa(13,'TH','Số giờ tham gia lao động công ích trong một tháng của '+n+' học sinh lớp 10A là: $'+list(a)+'$. Tìm trung vị của mẫu số liệu trên.',md,
     'Sắp xếp theo thứ tự không giảm: $'+list(s)+'$. Cỡ mẫu $n='+n+'$ chẵn nên $M_e=\\frac{'+s[n/2-1]+'+'+s[n/2]+'}{2}='+m(md)+'$.','Trung vị');}E('tv');}
function d19_sa4(){var n=7;var a=[];for(var i=0;i<n;i++)a.push(R(20,60));var s=srt(a);var q=quart(a);var iq=q[2]-q[0];
  return sa(14,'NB','Lượng nước (đơn vị: lít) mà một gia đình ở An Giang dùng trong '+n+' ngày, sắp xếp theo thứ tự không giảm là: $'+list(s)+'$. Tính khoảng tứ phân vị của mẫu số liệu.',iq,
   'Nửa dưới $'+list(s.slice(0,3))+'$ có trung vị $Q_1='+q[0]+'$; nửa trên $'+list(s.slice(4))+'$ có trung vị $Q_3='+q[2]+'$. Khoảng tứ phân vị $\\Delta_Q=Q_3-Q_1='+q[2]+'-'+q[0]+'='+iq+'$.','Khoảng tứ phân vị');}
function d19_es1(){var T=names(4,['A','B','C','D','M','N','P','Q']).concat([pick(['O','I'])]);var A=T[0],B=T[1],C=T[2],Dd=T[3],O=T[4];
  return es(8,'NB','Cho hình bình hành $'+A+B+C+Dd+'$ có tâm $'+O+'$. Chứng minh rằng:\na) $'+V(B+A)+'+'+V(B+C)+'='+V(B+Dd)+'$;\nb) $'+V(O+A)+'-'+V(O+B)+'+'+V(Dd+C)+'=\\vec{0}$.',
   'a) Vì $'+A+B+C+Dd+'$ là hình bình hành nên theo quy tắc hình bình hành (tại đỉnh $'+B+'$), $'+V(B+A)+'+'+V(B+C)+'='+V(B+Dd)+'$ ($0{,}5$ điểm).\nb) $'+V(O+A)+'-'+V(O+B)+'='+V(B+A)+'$ ($0{,}25$ điểm).\nVì $'+A+B+C+Dd+'$ là hình bình hành nên $'+V(Dd+C)+'='+V(A+B)+'$. Suy ra $'+V(B+A)+'+'+V(Dd+C)+'='+V(B+A)+'+'+V(A+B)+'='+V(B+B)+'=\\vec{0}$ ($0{,}25$ điểm).','Tổng và hiệu của hai vectơ');}
function d19_es2(){for(var t=0;t<300;t++){var A=[R(-6,6),R(-6,6)],B=[R(-6,6),R(-6,6)];if((A[0]+B[0])%2||(A[1]+B[1])%2)continue;var AB=[B[0]-A[0],B[1]-A[1]];if(AB[0]===0||AB[1]===0)continue;var c=nz(-6,6);if((c*AB[0])%AB[1])continue;var mm=c*AB[0]/AB[1];
    var I=[(A[0]+B[0])/2,(A[1]+B[1])/2];
    return ek(es(10,'TH','Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A'+PT(A)+'$, $B'+PT(B)+'$ và vectơ $\\vec{u}='+P2('m',c)+'$.\na) Tìm tọa độ trung điểm $I$ của đoạn thẳng $AB$.\nb) Tìm $m$ để vectơ $\\vec{u}$ cùng phương với vectơ $'+V('AB')+'$.',
     'a) $x_I=\\frac{'+A[0]+'+('+B[0]+')}{2}='+I[0]+'$ ($0{,}25$ điểm); $y_I=\\frac{'+A[1]+'+('+B[1]+')}{2}='+I[1]+'$. Vậy $I'+PT(I)+'$ ($0{,}25$ điểm).\nb) $'+V('AB')+'='+PT(AB)+'$ ($0{,}25$ điểm).\n$\\vec{u}$ cùng phương $'+V('AB')+'\\Leftrightarrow m\\cdot('+AB[1]+')-('+c+')\\cdot('+AB[0]+')=0\\Leftrightarrow m='+mm+'$ ($0{,}25$ điểm).','Trung điểm, hai vectơ cùng phương'),[{l:'Tọa độ trung điểm $I$',v:I,st:1},{l:'Giá trị $m$',v:[mm],st:3}]);}E('es2');}
var d19_es3=stabES(14,{lo:20,hi:32,text:function(a,b,n){return 'Sản lượng cá tra (đơn vị: tấn) thu hoạch được ở hai ao nuôi của một hộ dân tại huyện Châu Phú (An Giang) trong '+n+' vụ gần đây như sau:\n- Ao thứ nhất: $'+list(a)+'$.\n- Ao thứ hai: $'+list(b)+'$.\nTính số trung bình, phương sai, độ lệch chuẩn sản lượng của mỗi ao (độ lệch chuẩn làm tròn đến hàng phần trăm). Ao nào cho sản lượng ổn định hơn?';}},'Ao thứ nhất','Ao thứ hai','tấn',function(w){return lc1(w)+' cho sản lượng ổn định hơn';});
/* ======================================================================
   ĐỀ 20
   ====================================================================== */
function d20_1(){var k=R(2,9),p=pick([2,3,5,7]),q=pick([2,3,4,5,7]);var items=[['$-'+k+'\\in\\mathbb{Z}$',true],['$-'+k+'\\in\\mathbb{N}$',false],['$\\sqrt{'+p+'}\\in\\mathbb{Q}$',false],['$\\frac{1}{'+q+'}\\in\\mathbb{Z}$',false],['$'+k+'\\notin\\mathbb{Q}$',false],['$\\pi\\in\\mathbb{Q}$',false]];
  var tr=pick([['$-'+k+'\\in\\mathbb{Z}$'],['$\\frac{1}{'+q+'}\\in\\mathbb{Q}$'],['$\\sqrt{'+p+'}\\notin\\mathbb{Q}$'],['$'+k+'\\in\\mathbb{N}$']])[0];
  var DS=shuf(items.filter(function(x){return !x[1];}).map(function(x){return x[0];})).slice(0,3);
  return mcq(2,'NB','Cách viết nào sau đây đúng?',tr,DS,
   (function(){var W={};W['$-'+k+'\\in\\mathbb{Z}$']='$-'+k+'$ là số nguyên';W['$-'+k+'\\in\\mathbb{N}$']='$-'+k+'$ là số nguyên âm nên không thuộc $\\mathbb{N}$';W['$\\sqrt{'+p+'}\\in\\mathbb{Q}$']='$\\sqrt{'+p+'}$ là số vô tỉ nên không thuộc $\\mathbb{Q}$';W['$\\frac{1}{'+q+'}\\in\\mathbb{Z}$']='$\\frac{1}{'+q+'}$ không phải là số nguyên';W['$'+k+'\\notin\\mathbb{Q}$']='$'+k+'$ là số tự nhiên nên thuộc $\\mathbb{Q}$';W['$\\pi\\in\\mathbb{Q}$']='$\\pi$ là số vô tỉ nên không thuộc $\\mathbb{Q}$';W['$\\frac{1}{'+q+'}\\in\\mathbb{Q}$']='$\\frac{1}{'+q+'}$ là số hữu tỉ';W['$\\sqrt{'+p+'}\\notin\\mathbb{Q}$']='$\\sqrt{'+p+'}$ là số vô tỉ';W['$'+k+'\\in\\mathbb{N}$']='$'+k+'$ là số tự nhiên';
     return 'Ta có $\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}$. Vì '+W[tr]+' nên cách viết '+tr+' đúng. Các cách viết còn lại sai: '+DS.map(function(x){return W[x];}).join('; ')+'.';})(),'Phần tử của tập hợp');}
function d20_2(){var p=pick([2,3,5,6,7,8,10,11,12]);var a=R(2,7);var c=R(1,9);var n=R(3,9);
  var F=['$\\exists x\\in\\mathbb{Q},\\ x^{2}='+p+'$','$\\forall x\\in\\mathbb{R},\\ x^{2}>0$','$\\forall n\\in\\mathbb{N},\\ n^{2}+n \\text{ là số lẻ}$','$\\exists x\\in\\mathbb{R},\\ x^{2}+'+c+'=0$'];
  var T=['$\\forall x\\in\\mathbb{R},\\ x^{2}-'+(2*a)+'x+'+(a*a)+'\\ge 0$','$\\exists x\\in\\mathbb{Z},\\ '+n+'x='+(n*a)+'$','$\\forall n\\in\\mathbb{N},\\ n^{2}+n \\text{ là số chẵn}$','$\\exists x\\in\\mathbb{R},\\ x^{2}='+p+'$'];
  var f=pick(F);var tt=shuf(T.filter(function(t,i){return !(f===F[2]&&i===2);})).slice(0,3);
  var wT=['$x^{2}-'+(2*a)+'x+'+(a*a)+'=(x-'+a+')^{2}\\ge 0$ với mọi $x$','$x='+a+'$ thỏa mãn $'+n+'x='+(n*a)+'$','$n^{2}+n=n(n+1)$ là tích hai số tự nhiên liên tiếp nên luôn chẵn','$x=\\sqrt{'+p+'}$ thỏa mãn $x^{2}='+p+'$'];
  var why={};why[F[0]]='không có số hữu tỉ nào có bình phương bằng $'+p+'$ (vì $\\sqrt{'+p+'}$ là số vô tỉ)';why[F[1]]='với $x=0$ thì $x^{2}=0$';why[F[2]]='$n^{2}+n=n(n+1)$ là tích hai số tự nhiên liên tiếp nên luôn chẵn';why[F[3]]='$x^{2}+'+c+'\\ge '+c+'>0$ với mọi $x$';
  return mcq(1,'TH','Mệnh đề nào sau đây là mệnh đề **sai**?',f,tt,
   'Mệnh đề '+f+' sai vì '+why[f]+'. Các mệnh đề còn lại đúng: '+tt.map(function(t){return wT[T.indexOf(t)];}).join('; ')+'.','Tính đúng sai của mệnh đề');}
function d20_3(){var a=nz(-5,5),b=nz(-5,5);var cs=shuf([R(1,9),R(1,9),-R(1,9),-R(0,9)]);var ops=['<','\\le ','>','\\ge '];
  function sat(c,op){var v=0;return op==='<'?v<c:op==='>'?v>c:op==='\\le '?v<=c:v>=c;}
  for(var t=0;t<200;t++){var rows=[];for(var i=0;i<4;i++){var A_=nz(-5,5),B_=nz(-5,5),c=R(-9,9),op=pick(ops);rows.push([A_,B_,c,op,sat(c,op)]);}var good=rows.filter(function(r){return r[4];});if(good.length!==1)continue;
    var g=good[0];var bad=rows.filter(function(r){return !r[4];});
    return mcq(3,'NB','Bất phương trình nào sau đây nhận gốc tọa độ $O(0;\\,0)$ làm một nghiệm?','$'+lin(g[0],g[1],0)+g[3]+g[2]+'$',bad.map(function(r){return '$'+lin(r[0],r[1],0)+r[3]+r[2]+'$';}),
     'Thay $x=0$, $y=0$ vào vế trái của mỗi bất phương trình, vế trái bằng $0$. Chỉ có $0'+g[3]+g[2]+'$ là mệnh đề đúng, nên $O$ là một nghiệm của bất phương trình $'+lin(g[0],g[1],0)+g[3]+g[2]+'$.','Nghiệm của bất phương trình');}E('d20_3');}
function d20_4(){var T=names(3,['D','E','F','M','N','P','H','I','K']);var s=[T[0]+T[1],T[1]+T[2],T[2]+T[0]];var i=R(0,2);var x=s[i],y=s[(i+1)%3];var ang=x[1];/* góc chung đỉnh giữa hai cạnh */
  var ok='$S=\\frac{1}{2}'+x+'\\cdot '+y+'\\cdot\\sin '+ang+'$';var c=['$S=\\frac{1}{2}'+x+'\\cdot '+y+'\\cdot\\cos '+ang+'$','$S='+x+'\\cdot '+y+'\\cdot\\sin '+ang+'$','$S=\\frac{1}{2}'+x+'\\cdot '+y+'\\cdot\\sin '+(x[0]===ang?x[1]:x[0])+'$'];
  return mcq(6,'NB','Cho tam giác $'+T.join('')+'$. Diện tích $S$ của tam giác được tính theo công thức nào sau đây?',ok,c,
   'Diện tích tam giác bằng nửa tích hai cạnh nhân với sin của góc xen giữa hai cạnh đó. Góc xen giữa hai cạnh $'+x+'$ và $'+y+'$ là góc $'+ang+'$ nên $S=\\frac{1}{2}'+x+'\\cdot '+y+'\\cdot\\sin '+ang+'$.','Diện tích tam giác');}
function d20_5(){var T=names(4,['A','B','C','D','M','N','P','Q']);var A=T[0],B=T[1],C=T[2],Dd=T[3];var P={};P[A]=[0,0];P[B]=[R(3,9),R(-2,2)];var w=[R(-3,3),R(3,8)];P[Dd]=w;P[C]=[P[B][0]+w[0],P[B][1]+w[1]];
  var k=R(0,3);var vs=[A,B,C,Dd];var X=vs[k],Y=vs[(k+1)%4],Z=vs[(k+3)%4],W=vs[(k+2)%4];
  var list=[[[[1,X+Y],[1,X+Z]],[[1,X+W]]],[[[1,X+Y],[1,X+Z]],[[1,Y+Z]]],[[[1,X+Y],[1,X+Z]],[[1,W+X]]],[[[1,X+Y],[-1,X+Z]],[[1,X+W]]]];
  var op=vOpts(P,list);
  return mcq(8,'NB','Cho hình bình hành $'+A+B+C+Dd+'$. Đẳng thức nào sau đây đúng?',op[0],op.slice(1),'Theo quy tắc hình bình hành tại đỉnh $'+X+'$: $'+V(X+Y)+'+'+V(X+Z)+'='+V(X+W)+'$.','Quy tắc hình bình hành');}
function d20_6(){var a=R(2,9);var T=['A','B','C','D'];var P={A:[0,0],B:[a,0],C:[a,a],D:[0,a]};var f=pick([0,1,2]);var ex=[[[1,'AB'],[1,'AC']],[[1,'AB'],[1,'AD'],[1,'AC']],[[1,'DA'],[-1,'DC']]][f];var L2=Math.round(Math.pow(vlen(P,ex),2));
  var ok='$'+sq(L2)+'$';var c=['$'+sq(5*a*a)+'$','$'+sq(2*a*a)+'$','$'+(2*a)+'$','$'+sq(8*a*a)+'$','$'+(a)+'$','$'+sq(3*a*a)+'$'];
  var sol=['Gọi $M$ là trung điểm của $BC$. $'+V('AB')+'+'+V('AC')+'=2'+V('AM')+'$, mà $AM=\\sqrt{AB^{2}+BM^{2}}=\\sqrt{'+a*a+'+'+m(a*a/4)+'}$ nên độ dài bằng $2AM='+sq(5*a*a)+'$.','$'+V('AB')+'+'+V('AD')+'='+V('AC')+'$ nên tổng bằng $2'+V('AC')+'$, có độ dài $2AC=2\\cdot '+sq(2*a*a)+'='+sq(8*a*a)+'$.','$'+V('DA')+'-'+V('DC')+'='+V('CA')+'$ nên độ dài bằng $CA='+sq(2*a*a)+'$.'][f];
  return mcq(8,'TH','Cho hình vuông $ABCD$ có cạnh bằng $'+a+'$. Độ dài của vectơ $'+vtex(ex)+'$ bằng',ok,dsPick(ok,c,3),sol,'Độ dài tổng, hiệu vectơ');}
function d20_7(){var T=names(3,['A','B','C','D','E','F','H','N','P']);var A=T[0],B=T[1],C=T[2],G='G';var P={};var t3=tri();P[A]=t3[0];P[B]=t3[1];P[C]=t3[2];P[G]=[(t3[0][0]+t3[1][0]+t3[2][0])/3,(t3[0][1]+t3[1][1]+t3[2][1])/3];
  var M=pick(['M','O','K','I']);P[M]=[R(-9,9)+0.31,R(-9,9)+0.53];
  var list=[[[[1,M+A],[1,M+B],[1,M+C]],[[3,M+G]]],[[[1,M+A],[1,M+B],[1,M+C]],[[1,M+G]]],[[[1,M+A],[1,M+B],[1,M+C]],[[1/3,M+G]]],[[[1,M+A],[1,M+B],[1,M+C]],[[2,M+G]]]];
  var op=vOpts(P,list);
  return mcq(9,'NB','Cho tam giác $'+A+B+C+'$ có trọng tâm $'+G+'$ và $'+M+'$ là một điểm bất kì. Khẳng định nào sau đây đúng?',op[0],op.slice(1),
   'Vì $'+G+'$ là trọng tâm nên $'+V(G+A)+'+'+V(G+B)+'+'+V(G+C)+'=\\vec{0}$. Do đó $'+V(M+A)+'+'+V(M+B)+'+'+V(M+C)+'=3'+V(M+G)+'+\\left('+V(G+A)+'+'+V(G+B)+'+'+V(G+C)+'\\right)=3'+V(M+G)+'$.','Tính chất trọng tâm');}
function d20_8(){var t3=tri();var A=t3[0],B=t3[1];var G=[R(-5,5),R(-5,5)];var C=[3*G[0]-A[0]-B[0],3*G[1]-A[1]-B[1]];
  var ok='$C'+PT(C)+'$';var c=['$C'+P2(G[0]-A[0]-B[0],G[1]-A[1]-B[1])+'$','$C'+P2(3*G[0]+A[0]+B[0],3*G[1]+A[1]+B[1])+'$','$C'+P2((A[0]+B[0]+G[0])/3,(A[1]+B[1]+G[1])/3)+'$','$C'+P2(-C[0],-C[1])+'$'].filter(function(s){return s.indexOf('.')<0;});
  return mcq(10,'TH','Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $A'+PT(A)+'$, $B'+PT(B)+'$ và trọng tâm $G'+PT(G)+'$. Tọa độ đỉnh $C$ là',ok,dsPick(ok,c,3),
   'Vì $G$ là trọng tâm nên $x_C=3x_G-x_A-x_B=3\\cdot('+G[0]+')-('+A[0]+')-('+B[0]+')='+C[0]+'$; $y_C=3y_G-y_A-y_B=3\\cdot('+G[1]+')-('+A[1]+')-('+B[1]+')='+C[1]+'$.','Tọa độ trọng tâm');}
function d20_9(){var T=names(3,['A','B','C','M','N','P','D','E','F']);var a=T[0],b=T[1],c=T[2];var P={};P[a]=[0,0];P[b]=[2,0];P[c]=[1,Math.sqrt(3)];
  var pairs=[[[a,b],[a,c],60],[[a,b],[b,c],120],[[b,a],[c,a],60],[[b,c],[c,a],120],[[a,b],[c,a],120],[[c,b],[c,a],60]];var pr=pick(pairs);
  function ang(u,v){var x=[P[u[1]][0]-P[u[0]][0],P[u[1]][1]-P[u[0]][1]],y=[P[v[1]][0]-P[v[0]][0],P[v[1]][1]-P[v[0]][1]];var cs=(x[0]*y[0]+x[1]*y[1])/(Math.hypot(x[0],x[1])*Math.hypot(y[0],y[1]));return Math.round(Math.acos(cs)*180/Math.PI);}
  if(ang(pr[0],pr[1])!==pr[2])E('d20_9');var ok='$'+pr[2]+'^{\\circ}$';var cc=['$60^{\\circ}$','$120^{\\circ}$','$30^{\\circ}$','$150^{\\circ}$','$90^{\\circ}$'];
  return mcq(11,'NB','Cho tam giác đều $'+T.join('')+'$. Góc giữa hai vectơ $'+V(pr[0].join(''))+'$ và $'+V(pr[1].join(''))+'$ bằng',ok,dsPick(ok,cc,3),
   'Để xác định góc giữa hai vectơ, ta đưa chúng về chung điểm đầu. '+(pr[2]===60?'Hai vectơ này (sau khi đưa về chung điểm đầu) tạo thành một góc trong của tam giác đều nên góc giữa chúng bằng $60^{\\circ}$.':'Sau khi đưa về chung điểm đầu, góc giữa hai vectơ là góc ngoài, bù với góc $60^{\\circ}$ của tam giác đều nên bằng $180^{\\circ}-60^{\\circ}=120^{\\circ}$.'),'Góc giữa hai vectơ');}
function d20_10(){var lv=pick([[2,100,'trăm','chục'],[3,1000,'nghìn','trăm']]);var d=pick(lv[1]===100?[20,30,50,40]:[200,300,500,400]);var a=R(1000000,9999999);var q=Math.round(a/lv[1])*lv[1];
  var ok='$'+big(q)+'$';var c=[big(Math.round(a/10)*10),big(Math.round(a/(lv[1]*10))*lv[1]*10),big(Math.floor(a/lv[1])*lv[1]+(q===Math.floor(a/lv[1])*lv[1]?lv[1]:0)),big(Math.round(a/(lv[1]/10))*(lv[1]/10))].map(function(x){return '$'+x+'$';});
  return mcq(12,'NB','Theo thống kê, sản lượng lúa cả năm của một huyện ở An Giang là $a='+big(a)+'\\pm '+d+'$ (tấn). Số quy tròn của số gần đúng $'+big(a)+'$ là',ok,dsPick(ok,c,3),
   'Độ chính xác $d='+d+'$ đến hàng '+lv[3]+' nên ta quy tròn $a$ đến hàng '+lv[2]+' (hàng liền kề bên trái): $'+big(q)+'$.','Số quy tròn');}
function d20_11(){for(var t=0;t<300;t++){var n=R(6,9);var a=[];for(var i=0;i<n;i++)a.push(R(15,40));var mu=mean(a);if(!isInt(mu))continue;
    var ok='$'+mu+'$';var c=[m(median(a)),String(mu+1),String(mu-1),m(round(sum(a)/(n-1),1))].map(function(x){return '$'+x+'$';});
    return mcq(13,'NB','Số lượng vé xe buýt bán được tại một trạm ở phường Châu Đốc (An Giang) trong '+n+' giờ đầu của một ngày lần lượt là: $'+list(a)+'$. Số trung bình của mẫu số liệu trên là',ok,dsPick(ok,c,3),
     '$\\overline{x}=\\frac{'+a.join('+')+'}{'+n+'}=\\frac{'+sum(a)+'}{'+n+'}='+mu+'$.','Số trung bình');}E('d20_11');}
function d20_12(){for(var t=0;t<500;t++){var n=pick([9,11]);var a=[];for(var i=0;i<n-1;i++)a.push(R(20,35));var q=quart(a.concat([30]));var iq0;
    var s=srt(a);var q0=quart(s.concat([s[s.length-1]]));
    var out=R(52,80);var all=a.concat([out]);var Q=quart(all);var dq=Q[2]-Q[0];if(dq<=0)continue;var hi=Q[2]+1.5*dq,lo=Q[0]-1.5*dq;if(!(out>hi))continue;if(all.some(function(x){return x!==out&&(x>hi||x<lo);}))continue;
    var ss=srt(all);var others=shuf(ss.filter(function(x){return x!==out;}));var ds=[];others.forEach(function(x){if(ds.indexOf(x)<0&&ds.length<3)ds.push(x);});if(ds.length<3)continue;
    var data=shuf(all);
    return mcq(14,'TH','Số lượt người đến khám bệnh mỗi ngày tại một trạm y tế xã trong '+n+' ngày được ghi lại như sau: $'+list(data)+'$. Giá trị nào sau đây là giá trị bất thường của mẫu số liệu?','$'+out+'$',ds.map(function(x){return '$'+x+'$';}),
     'Sắp xếp: $'+list(ss)+'$. $Q_1='+m(Q[0])+'$, $Q_3='+m(Q[2])+'$, $\\Delta_Q='+m(dq)+'$. Giá trị $x$ là bất thường nếu $x>Q_3+1{,}5\\Delta_Q='+m(hi)+'$ hoặc $x<Q_1-1{,}5\\Delta_Q='+m(lo)+'$. Chỉ có $'+out+'$ thỏa mãn.','Giá trị bất thường');}E('d20_12');}
function d20_tf1(){var r=lpTF({text:function(L){return 'Một trang trại ở huyện Chợ Mới (An Giang) dự định trồng bắp và đậu xanh trên các khu đất bãi bồi ven sông. Mỗi héc-ta bắp cần $'+L.a1+'$ tấn phân bón và $'+L.a2+'$ chục ngày công; mỗi héc-ta đậu xanh cần $'+L.b1+'$ tấn phân bón và $'+L.b2+'$ chục ngày công. Trang trại có tối đa $'+L.c1+'$ tấn phân bón và $'+L.c2+'$ chục ngày công. Mỗi héc-ta bắp lãi $'+L.p+'$ chục triệu đồng, mỗi héc-ta đậu xanh lãi $'+L.q+'$ chục triệu đồng.';},
   xy:'diện tích (đơn vị: ha) trồng bắp và trồng đậu xanh',r1:'lượng phân bón',pu:'chục triệu đồng',who:'trang trại',plan:function(x,y){return 'trồng $'+x+'$ ha bắp và $'+y+'$ ha đậu xanh';}},{a:1,d:2});
  return tf(4,'VD',r.stem,r.items,'','Hệ bất phương trình và bài toán tối ưu');}
function d20_tf2(){var r=coordTF({text:function(A,B,C){return 'Trên màn hình định vị của một trạm điều phối giao thông đường thủy trên sông Hậu, người ta gắn hệ trục tọa độ $Oxy$ (đơn vị trên mỗi trục là $1$ km). Bến phà đặt tại điểm $A'+PT(A)+'$, trạm xăng nổi đặt tại điểm $B'+PT(B)+'$ và chốt cứu hộ đặt tại điểm $C'+PT(C)+'$.';},nA:'bến phà',nB:'trạm xăng nổi',u:'km'},
   function(A,B,C){var v=[nz(-4,4),nz(-4,4)];var tt=R(2,3);var M=[A[0]+tt*v[0],A[1]+tt*v[1]];var tD=RNG()<0.5;var Mw=tD?M:pick([[A[0]+v[0]*(tt+1),A[1]+v[1]*(tt+1)],[tt*v[0],tt*v[1]],[A[0]-tt*v[0],A[1]-tt*v[1]]]);
     return ['Một ca nô xuất phát từ bến phà, chuyển động thẳng đều với vectơ vận tốc (tính theo km/giờ) là $\\vec{v}='+PT(v)+'$. Sau $'+tt+'$ giờ, ca nô ở vị trí điểm có tọa độ $'+PT(Mw)+'$.',tD,'Sau $t$ giờ, vị trí $M$ của ca nô thỏa mãn $'+V('AM')+'=t\\vec{v}$. Với $t='+tt+'$: $'+V('AM')+'='+P2(tt*v[0],tt*v[1])+'$ nên $M=\\left('+A[0]+'+('+tt*v[0]+');\\,'+A[1]+'+('+tt*v[1]+')\\right)='+PT(M)+'$.'];});
  return tf(10,'VD',r.stem,r.items,'','Vectơ trong mặt phẳng tọa độ');}
function d20_sa1(){var f=pick([0,1]);if(f===0){var a=R(3,30),A=pick([30,150]);return sa(6,'TH','Cho tam giác $ABC$ có $BC='+a+'$ và $\\widehat{BAC}='+A+'^{\\circ}$. Tính bán kính $R$ của đường tròn ngoại tiếp tam giác $ABC$.',a,'Theo định lí sin: $\\frac{BC}{\\sin A}=2R\\Rightarrow R=\\frac{BC}{2\\sin '+A+'^{\\circ}}=\\frac{'+a+'}{2\\cdot\\frac{1}{2}}='+a+'$.','Định lí sin');}
  var k=R(2,20),A2=pick([60,120]);return sa(6,'TH','Cho tam giác $ABC$ có $BC='+k+'\\sqrt{3}$ và $\\widehat{BAC}='+A2+'^{\\circ}$. Tính bán kính $R$ của đường tròn ngoại tiếp tam giác $ABC$.',k,'Theo định lí sin: $R=\\frac{BC}{2\\sin '+A2+'^{\\circ}}=\\frac{'+k+'\\sqrt{3}}{2\\cdot\\frac{\\sqrt{3}}{2}}='+k+'$.','Định lí sin');}
function d20_sa2(){for(var t=0;t<300;t++){var F=R(8,30)*10,d=R(4,25)*2,a=pick([30,45,60]);var A=F*d*cosv(a);var ans=Math.round(A);if(String(ans).length>4)continue;
    return sa(11,'VD','Một công nhân đẩy một xe chở gạch trượt trên mặt đường nằm ngang tại một công trình ở huyện Tri Tôn (An Giang) bằng một lực có độ lớn $'+F+'$ N, hướng của lực hợp với hướng chuyển động một góc $'+a+'^{\\circ}$. Tính công (đơn vị: J) của lực đẩy khi xe di chuyển được $'+d+'$ m (làm tròn kết quả đến hàng đơn vị).',ans,
     '$A=F\\cdot d\\cdot\\cos'+a+'^{\\circ}='+F+'\\cdot '+d+'\\cdot '+cosTxt(a)+(isInt(A)?'=':'\\approx ')+m(round(A,2))+'$ (J)'+(isInt(A)?'.':'. Làm tròn: $'+ans+'$ J.'),'Công của lực');}E('cong3');}
function d20_sa3(){var n=pick([8,10,12]);var a=[];for(var i=0;i<n;i++)a.push(R(10,50));var q=quart(a);if(fmt(q[2]).length>4)return d20_sa3();var s=srt(a);
  return sa(13,'TH','Số cây xanh mà mỗi chi đoàn của một trường THPT ở An Giang trồng được trong đợt phát động “Tết trồng cây” là: $'+list(a)+'$. Tìm tứ phân vị thứ ba $Q_3$ của mẫu số liệu trên.',q[2],
   'Sắp xếp: $'+list(s)+'$. Nửa trên gồm $'+(n/2)+'$ giá trị cuối: $'+list(s.slice(n/2))+'$. '+((n/2)%2?'Trung vị của nửa trên là giá trị ở giữa nên $Q_3='+m(q[2])+'$.':'Trung vị của nửa trên là $\\frac{'+s[n/2+n/4-1]+'+'+s[n/2+n/4]+'}{2}='+m(q[2])+'$. Vậy $Q_3='+m(q[2])+'$.'),'Tứ phân vị');}
function d20_sa4(){var s=R(2,12);var f=pick([0,1]);if(f)return sa(14,'NB','Một mẫu số liệu có phương sai $s^{2}='+(s*s)+'$. Tính độ lệch chuẩn của mẫu số liệu đó.',s,'Độ lệch chuẩn là căn bậc hai số học của phương sai: $s=\\sqrt{'+(s*s)+'}='+s+'$.','Độ lệch chuẩn');
  var sd=R(11,30)/10;return sa(14,'NB','Một mẫu số liệu có độ lệch chuẩn $s='+m(sd)+'$. Tính phương sai của mẫu số liệu đó (viết kết quả dưới dạng số thập phân).',round(sd*sd,2),'Phương sai bằng bình phương của độ lệch chuẩn: $s^{2}='+m(sd)+'^{2}='+m(round(sd*sd,2))+'$.','Phương sai');}
function d20_es1(){var T=names(6,['A','B','C','D','E','F','M','N','P','Q']);var A=T[0],B=T[1],C=T[2],Dd=T[3],Ee=T[4],F=T[5];
  return es(8,'NB','Cho sáu điểm $'+T.join(', ')+'$. Chứng minh rằng $'+V(A+Dd)+'+'+V(B+Ee)+'+'+V(C+F)+'='+V(A+Ee)+'+'+V(B+F)+'+'+V(C+Dd)+'$.',
   'Theo quy tắc ba điểm: $'+V(A+Dd)+'='+V(A+Ee)+'+'+V(Ee+Dd)+'$; $'+V(B+Ee)+'='+V(B+F)+'+'+V(F+Ee)+'$; $'+V(C+F)+'='+V(C+Dd)+'+'+V(Dd+F)+'$ ($0{,}5$ điểm).\nCộng vế theo vế: $'+V(A+Dd)+'+'+V(B+Ee)+'+'+V(C+F)+'='+V(A+Ee)+'+'+V(B+F)+'+'+V(C+Dd)+'+\\left('+V(Ee+Dd)+'+'+V(Dd+F)+'+'+V(F+Ee)+'\\right)$ ($0{,}25$ điểm).\nMà $'+V(Ee+Dd)+'+'+V(Dd+F)+'+'+V(F+Ee)+'='+V(Ee+Ee)+'=\\vec{0}$ nên đẳng thức được chứng minh ($0{,}25$ điểm).','Tổng và hiệu của hai vectơ');}
function d20_es2(){var t3=tri();for(var k=0;k<300&&((t3[0][0]+t3[1][0]+t3[2][0])%3||(t3[0][1]+t3[1][1]+t3[2][1])%3);k++)t3=tri();var A=t3[0],B=t3[1],C=t3[2];if((A[0]+B[0]+C[0])%3||(A[1]+B[1]+C[1])%3)E('G2');
  var AB=[B[0]-A[0],B[1]-A[1]],AC=[C[0]-A[0],C[1]-A[1]];var det=AB[0]*AC[1]-AB[1]*AC[0];var G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3];
  return ek(es(10,'TH','Trong mặt phẳng tọa độ $Oxy$, cho ba điểm $A'+PT(A)+'$, $B'+PT(B)+'$, $C'+PT(C)+'$.\na) Chứng minh rằng ba điểm $A$, $B$, $C$ không thẳng hàng.\nb) Tìm tọa độ trọng tâm $G$ của tam giác $ABC$.',
   'a) $'+V('AB')+'='+PT(AB)+'$, $'+V('AC')+'='+PT(AC)+'$ ($0{,}25$ điểm).\nXét $('+AB[0]+')\\cdot('+AC[1]+')-('+AB[1]+')\\cdot('+AC[0]+')='+det+'\\ne 0$ nên $'+V('AB')+'$, $'+V('AC')+'$ không cùng phương. Vậy $A$, $B$, $C$ không thẳng hàng ($0{,}25$ điểm).\nb) $x_G=\\frac{'+A[0]+'+('+B[0]+')+('+C[0]+')}{3}='+G[0]+'$ ($0{,}25$ điểm); $y_G=\\frac{'+A[1]+'+('+B[1]+')+('+C[1]+')}{3}='+G[1]+'$. Vậy $G'+PT(G)+'$ ($0{,}25$ điểm).','Ba điểm thẳng hàng, trọng tâm'),[{l:'Tọa độ trọng tâm $G$',v:G,st:3}]);}
var d20_es3=stabES(14,{lo:8,hi:20,text:function(a,b,n){return 'Số sản phẩm đan lục bình hoàn thành mỗi ngày của hai thợ tại một cơ sở thủ công ở An Giang trong '+n+' ngày được ghi lại như sau:\n- Thợ thứ nhất: $'+list(a)+'$.\n- Thợ thứ hai: $'+list(b)+'$.\nTính số trung bình, phương sai, độ lệch chuẩn số sản phẩm của mỗi thợ (độ lệch chuẩn làm tròn đến hàng phần trăm). Thợ nào làm việc ổn định hơn?';}},'Thợ thứ nhất','Thợ thứ hai','sản phẩm',function(w){return lc1(w)+' làm việc ổn định hơn';});
/* ======================================================================
   ĐỀ 21
   ====================================================================== */
function d21_1(){var c=R(1,9);var op=pick(['>','\\ge ']);var opw=op==='>'?'lớn hơn':'lớn hơn hoặc bằng';var opn=op==='>'?'\\ge ':'>';var opnw=op==='>'?'lớn hơn hoặc bằng':'lớn hơn';
  var ok='“Với mọi số thực $x$, $x^{2}+'+c+'$ '+opw+' $0$.”';
  var cc=['“Tồn tại số thực $x$ sao cho $x^{2}+'+c+'$ '+opw+' $0$.”','“Với mọi số thực $x$, $x^{2}+'+c+'$ '+opnw+' $0$.”','“Có ít nhất một số thực $x$ để $x^{2}+'+c+'$ không '+opw+' $0$.”'];
  return mcq(1,'NB','Mệnh đề “$\\forall x\\in\\mathbb{R},\\ x^{2}+'+c+op+'0$” được phát biểu là',ok,cc,'Kí hiệu $\\forall$ đọc là “với mọi”, $x\\in\\mathbb{R}$ nghĩa là $x$ là số thực, dấu “$'+op.trim()+'$” đọc là “'+opw+'”. Vậy mệnh đề được phát biểu là '+ok,'Kí hiệu với mọi, tồn tại');}
function d21_2(){var m1=R(2,4),n1=R(2,5),k=R(2,6);var A=[];for(var x=-m1;x<n1;x++)A.push(x);var B=[];for(var y=0;y<=k;y++)B.push(y);var I=A.filter(function(x){return B.indexOf(x)>=0;});var U=srt(A.concat(B.filter(function(y){return A.indexOf(y)<0;})));
  var ok=setT(I);var c=[setT(U),setT(A.filter(function(x){return B.indexOf(x)<0;})),setT(I.filter(function(x){return x!==0;})),setT(I.concat([n1]).filter(function(x,i,a){return a.indexOf(x)===i;}))];
  return mcq(2,'TH','Cho hai tập hợp $A=\\left\\{x\\in\\mathbb{Z}\\mid -'+m1+'\\le x<'+n1+'\\right\\}$ và $B=\\left\\{x\\in\\mathbb{N}\\mid x\\le '+k+'\\right\\}$. Tập hợp $A\\cap B$ là','$'+ok+'$',dsPick(ok,c,3).map(D),
   '$A='+setT(A)+'$, $B='+setT(B)+'$. $A\\cap B$ gồm các phần tử thuộc cả $A$ và $B$ nên $A\\cap B='+ok+'$.','Giao của hai tập hợp');}
function d21_3(){for(var t=0;t<300;t++){var M=[R(-3,4),R(-3,4)];var rows=[];for(var i=0;i<4;i++){var r=[];for(var j=0;j<2;j++){var a=nz(-4,4),b=nz(-4,4),op=pick(['<','\\le ','>','\\ge ']);var v=a*M[0]+b*M[1];var c=v+R(-3,3);r.push([a,b,c,op,op==='<'?v<c:op==='>'?v>c:op==='\\le '?v<=c:v>=c]);}rows.push(r);}
    var good=rows.filter(function(r){return r[0][4]&&r[1][4];});if(good.length!==1)continue;var bad=rows.filter(function(r){return !(r[0][4]&&r[1][4]);});
    function S(r){return '$'+sys(r.map(function(e){return lin(e[0],e[1],0)+e[3]+e[2];}))+'$';}
    var g=good[0];
    return mcq(4,'NB','Hệ bất phương trình nào sau đây nhận điểm $M'+PT(M)+'$ làm một nghiệm?',S(g),bad.map(S),
     'Thay $x='+M[0]+'$, $y='+M[1]+'$ vào hệ '+S(g)+': $'+g.map(function(e){return (e[0]*M[0]+e[1]*M[1])+e[3]+e[2];}).join('$ và $')+'$ đều đúng. Mỗi hệ còn lại có ít nhất một bất phương trình không thỏa mãn.','Nghiệm của hệ bất phương trình');}E('d21_3');}
function d21_4(){var T=names(3,['M','N','P','D','E','F','H','I','K']);var i=R(0,2);var v=T[i],o=T.filter(function(x){return x!==v;});var side=o[0]+o[1];var s1=v+o[0],s2=v+o[1];
  var ok='$'+side+'^{2}='+s1+'^{2}+'+s2+'^{2}-2\\cdot '+s1+'\\cdot '+s2+'\\cdot\\cos '+v+'$';
  var c=['$'+side+'^{2}='+s1+'^{2}+'+s2+'^{2}+2\\cdot '+s1+'\\cdot '+s2+'\\cdot\\cos '+v+'$','$'+side+'^{2}='+s1+'^{2}+'+s2+'^{2}-2\\cdot '+s1+'\\cdot '+s2+'\\cdot\\sin '+v+'$','$'+side+'^{2}='+s1+'^{2}+'+s2+'^{2}-'+s1+'\\cdot '+s2+'\\cdot\\cos '+v+'$'];
  return mcq(6,'NB','Cho tam giác $'+T.join('')+'$. Khẳng định nào sau đây đúng?',ok,c,'Theo định lí côsin, bình phương một cạnh bằng tổng bình phương hai cạnh còn lại trừ đi hai lần tích của chúng nhân với côsin của góc xen giữa. Cạnh $'+side+'$ đối diện góc $'+v+'$ nên '+ok+'.','Định lí côsin');}
function d21_5(){var T=names(2,['A','B','M','N','P','Q','E']).concat([pick(['I','O','K'])]);var a=T[0],b=T[1],I=T[2];var P={};P[a]=[R(-9,9),R(-9,9)];P[b]=[P[a][0]+R(2,8),P[a][1]+R(-5,5)];P[I]=[(P[a][0]+P[b][0])/2,(P[a][1]+P[b][1])/2];
  var list=[[[[1,I+a],[1,I+b]],[]],[[[1,I+a],[1,I+b]],[[1,a+b]]],[[[1,a+I]],[[1,I+a]]],[[[1,I+a],[-1,I+b]],[]]];
  var op=vOpts(P,list);
  return mcq(8,'NB','Cho đoạn thẳng $'+a+b+'$ có trung điểm $'+I+'$. Khẳng định nào sau đây đúng?',op[0],op.slice(1),
   'Vì $'+I+'$ là trung điểm của $'+a+b+'$ nên $'+V(I+a)+'$ và $'+V(I+b)+'$ là hai vectơ đối nhau. Do đó $'+V(I+a)+'+'+V(I+b)+'=\\vec{0}$.','Tính chất trung điểm');}
function d21_6(){var a=R(2,9);var P={A:[0,0],B:[a,0],D:[a/2,a*Math.sqrt(3)/2]};P.C=[P.B[0]+P.D[0],P.B[1]+P.D[1]];var f=pick([0,1,2]);var ex=[[[1,'AB'],[1,'AD']],[[1,'AB'],[-1,'AD']],[[1,'BA'],[1,'BC']]][f];var L2=Math.round(Math.pow(vlen(P,ex),2));if(Math.abs(Math.sqrt(L2)-vlen(P,ex))>1e-6)E('d21_6');
  var ok='$'+sq(L2)+'$';var c=['$'+sq(3*a*a)+'$','$'+a+'$','$'+(2*a)+'$','$'+sq(2*a*a)+'$','$'+half3(a)+'$'];
  var sol=['$'+V('AB')+'+'+V('AD')+'='+V('AC')+'$. Tam giác $ABD$ đều cạnh $'+a+'$ nên $AC=2\\cdot\\frac{'+a+'\\sqrt{3}}{2}='+sq(3*a*a)+'$.','$'+V('AB')+'-'+V('AD')+'='+V('DB')+'$. Tam giác $ABD$ cân tại $A$ có $\\widehat{BAD}=60^{\\circ}$ nên đều, suy ra $DB='+a+'$.','$'+V('BA')+'+'+V('BC')+'='+V('BD')+'$. Tam giác $ABD$ đều nên $BD='+a+'$.'][f];
  return mcq(8,'TH','Cho hình thoi $ABCD$ có cạnh bằng $'+a+'$ và $\\widehat{BAD}=60^{\\circ}$. Độ dài của vectơ $'+vtex(ex)+'$ bằng',ok,dsPick(ok,c,3),sol,'Độ dài tổng, hiệu vectơ');}
function d21_7(){var T=names(5,['A','B','C','M','N','P','E','F']);var A=T[0],B=T[1],C=T[2],M=T[3],N=T[4];var P={};var t3=tri();P[A]=t3[0];P[B]=t3[1];P[C]=t3[2];P[M]=[(t3[0][0]+t3[1][0])/2,(t3[0][1]+t3[1][1])/2];P[N]=[(t3[0][0]+t3[2][0])/2,(t3[0][1]+t3[2][1])/2];
  var list=[[[[1,M+N]],[[0.5,B+C]]],[[[1,M+N]],[[-0.5,B+C]]],[[[1,M+N]],[[2,B+C]]],[[[1,B+C]],[[0.5,M+N]]]];
  var op=vOpts(P,list);
  return mcq(9,'NB','Cho tam giác $'+A+B+C+'$ có $'+M+'$, $'+N+'$ lần lượt là trung điểm của các cạnh $'+A+B+'$, $'+A+C+'$. Khẳng định nào sau đây đúng?',op[0],op.slice(1),
   '$'+M+N+'$ là đường trung bình của tam giác $'+A+B+C+'$ nên $'+M+N+'\\parallel '+B+C+'$ và $'+M+N+'=\\frac{1}{2}'+B+C+'$. Hai vectơ $'+V(M+N)+'$, $'+V(B+C)+'$ cùng hướng nên $'+V(M+N)+'=\\frac{1}{2}'+V(B+C)+'$.','Tích của vectơ với một số');}
function d21_8(){var A=[R(-6,6),R(-6,6)],I=[R(-5,5),R(-5,5)];if(A[0]===I[0]&&A[1]===I[1])I[0]++;var B=[2*I[0]-A[0],2*I[1]-A[1]];
  var ok='$B'+PT(B)+'$';var c=['$B'+P2(2*A[0]-I[0],2*A[1]-I[1])+'$','$B'+P2(I[0]-A[0],I[1]-A[1])+'$','$B'+P2(-A[0],-A[1])+'$','$B'+P2(I[0]+A[0],I[1]+A[1])+'$'];
  return mcq(10,'TH','Trong mặt phẳng tọa độ $Oxy$, cho hai điểm $A'+PT(A)+'$ và $I'+PT(I)+'$. Tọa độ điểm $B$ đối xứng với $A$ qua $I$ là',ok,dsPick(ok,c,3),
   '$B$ đối xứng với $A$ qua $I$ nên $I$ là trung điểm của $AB$. Suy ra $x_B=2x_I-x_A='+B[0]+'$, $y_B=2y_I-y_A='+B[1]+'$.','Tọa độ trung điểm');}
function d21_9(){var f=pick([0,1]);var ok,c,q,s;
  if(f===0){q='Cho hai vectơ $\\vec{a}$ và $\\vec{b}$ đều khác vectơ-không. Khẳng định nào sau đây đúng?';ok='$\\vec{a}\\cdot\\vec{b}=|\\vec{a}|\\cdot|\\vec{b}|\\cdot\\cos\\left(\\vec{a},\\vec{b}\\right)$';c=['$\\vec{a}\\cdot\\vec{b}=|\\vec{a}|\\cdot|\\vec{b}|\\cdot\\sin\\left(\\vec{a},\\vec{b}\\right)$','$\\vec{a}\\cdot\\vec{b}=|\\vec{a}|\\cdot|\\vec{b}|$','$\\vec{a}\\cdot\\vec{b}=\\vec{a}\\cdot|\\vec{b}|\\cdot\\cos\\left(\\vec{a},\\vec{b}\\right)$'];s='Theo định nghĩa, $\\vec{a}\\cdot\\vec{b}=|\\vec{a}|\\cdot|\\vec{b}|\\cdot\\cos\\left(\\vec{a},\\vec{b}\\right)$.';}
  else {q='Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{u}=\\left(x_1;\\,y_1\\right)$ và $\\vec{v}=\\left(x_2;\\,y_2\\right)$. Khẳng định nào sau đây đúng?';ok='$\\vec{u}\\cdot\\vec{v}=x_1x_2+y_1y_2$';c=['$\\vec{u}\\cdot\\vec{v}=x_1y_1+x_2y_2$','$\\vec{u}\\cdot\\vec{v}=x_1y_2+x_2y_1$','$\\vec{u}\\cdot\\vec{v}=x_1x_2-y_1y_2$'];s='Biểu thức tọa độ của tích vô hướng: $\\vec{u}\\cdot\\vec{v}=x_1x_2+y_1y_2$.';}
  return mcq(11,'NB',q,ok,c,s,'Tích vô hướng');}
function d21_10(){var a=R(100,9999)/100;var d=pick([0.01,0.02,0.05,0.03]);var lo=round(a-d,2),hi=round(a+d,2);var ok='$a\\in\\left['+m(lo)+';\\,'+m(hi)+'\\right]$';
  var c=['$a\\in\\left('+m(lo)+';\\,'+m(hi)+'\\right)$','$a\\in\\left['+m(a)+';\\,'+m(hi)+'\\right]$','$a\\in\\left['+m(round(a-2*d,2))+';\\,'+m(round(a+2*d,2))+'\\right]$','$a\\in\\left['+m(lo)+';\\,'+m(a)+'\\right]$'];
  return mcq(12,'NB','Cho $\\overline{a}='+m(a)+'$ là số gần đúng của số đúng $a$ với độ chính xác $d='+m(d)+'$. Khẳng định nào sau đây đúng?',ok,dsPick(ok,c,3),
   'Độ chính xác $d$ nghĩa là $|a-\\overline{a}|\\le d$, tức là $\\overline{a}-d\\le a\\le\\overline{a}+d$. Vậy $'+m(lo)+'\\le a\\le '+m(hi)+'$.','Độ chính xác của số gần đúng');}
function d21_11(){var a=[];for(var i=0;i<7;i++)a.push(R(5,40));var s=srt(a);var q=quart(a);var ok='$'+q[0]+'$';var c=[s[0],s[2],s[3],s[5],round((s[0]+s[1])/2,1)].map(function(x){return '$'+m(x)+'$';});
  return mcq(13,'NB','Số tin nhắn mà một bạn học sinh gửi trong 7 ngày, sắp xếp theo thứ tự không giảm là: $'+list(s)+'$. Tứ phân vị thứ nhất $Q_1$ của mẫu số liệu trên là',ok,dsPick(ok,c,3),
   'Trung vị là $Q_2='+s[3]+'$ (giá trị thứ tư). Nửa dưới $'+list(s.slice(0,3))+'$ có trung vị là $'+s[1]+'$. Vậy $Q_1='+s[1]+'$.','Tứ phân vị');}
function d21_12(){for(var t=0;t<3000;t++){var n=6;var a=[];for(var i=0;i<n;i++)a.push(R(20,34));var mu=mean(a);if(!isInt(mu))continue;var v=vari(a);if(!isInt(v*100)||v===0)continue;if(fmt(v).length>5)continue;
    var ok='$'+m(v)+'$';var c=[m(round(Math.sqrt(v),2)),m(round(v*n/(n-1),2)),m(round(v+1,2)),m(round(v/2,2))].map(function(x){return '$'+x+'$';});
    return mcq(14,'TH','Nhiệt độ cao nhất (đơn vị: $^{\\circ}$C) trong 6 ngày đầu tháng của một xã vùng Bảy Núi là: $'+list(a)+'$. Phương sai của mẫu số liệu trên bằng',ok,dsPick(ok,c,3),
     '$\\overline{x}=\\frac{'+sum(a)+'}{6}='+mu+'$. $s^{2}=\\frac{1}{6}\\left['+a.map(function(x){return '('+x+'-'+mu+')^{2}';}).join('+')+'\\right]='+m(v)+'$.','Phương sai');}E('ps');}
function d21_tf1(){var r=lpTF({text:function(L){return 'Để chuẩn bị cho dịp lễ, một cơ sở ở huyện Tri Tôn (An Giang) làm hai loại bánh là bánh tét lá cẩm và bánh ít lá gai. Mỗi chục bánh tét cần $'+L.a1+'$ kg nếp và $'+L.a2+'$ kg đậu xanh; mỗi chục bánh ít cần $'+L.b1+'$ kg nếp và $'+L.b2+'$ kg đậu xanh. Cơ sở có tối đa $'+L.c1+'$ kg nếp và $'+L.c2+'$ kg đậu xanh. Mỗi chục bánh tét lãi $'+L.p+'0$ nghìn đồng, mỗi chục bánh ít lãi $'+L.q+'0$ nghìn đồng.';},
   xy:'số chục bánh tét và số chục bánh ít cơ sở làm',r1:'lượng nếp',pu:'chục nghìn đồng',who:'cơ sở',plan:function(x,y){return 'làm $'+x+'$ chục bánh tét và $'+y+'$ chục bánh ít';}},{a:2,d:1});
  return tf(4,'VD',r.stem,r.items,'(Đơn vị lợi nhuận trong lời giải: chục nghìn đồng.)','Hệ bất phương trình và bài toán tối ưu');}
function d21_tf2(){var r=coordTF({text:function(A,B,C){return 'Một khu vườn trồng xoài ở xã An Cư (An Giang) được vẽ trên hệ trục tọa độ $Oxy$ (đơn vị trên mỗi trục là $10$ m). Nhà kho đặt tại điểm $A'+PT(A)+'$, giếng nước đặt tại điểm $B'+PT(B)+'$ và trạm bơm đặt tại điểm $C'+PT(C)+'$.';},nA:'nhà kho',nB:'giếng nước',u:'đơn vị'},
   function(A,B,C){var AB=[B[0]-A[0],B[1]-A[1]];var Dd=[C[0]-2*AB[0],C[1]-2*AB[1]];var tD=RNG()<0.5;var Dw=tD?Dd:pick([[C[0]+2*AB[0],C[1]+2*AB[1]],[C[0]-AB[0],C[1]-AB[1]],[2*AB[0]-C[0],2*AB[1]-C[1]]]);
     return ['Chủ vườn muốn đặt chòi canh tại điểm $D$ sao cho $ABCD$ là hình thang có hai đáy $AB$, $CD$ và $'+V('DC')+'=2'+V('AB')+'$. Khi đó $D'+PT(Dw)+'$.',tD,'$'+V('AB')+'='+PT(AB)+'$. Gọi $D(x;\\,y)$ thì $'+V('DC')+'=\\left('+C[0]+'-x;\\,'+C[1]+'-y\\right)$. Từ $'+V('DC')+'=2'+V('AB')+'$ suy ra $x='+C[0]+'-('+(2*AB[0])+')='+Dd[0]+'$, $y='+C[1]+'-('+(2*AB[1])+')='+Dd[1]+'$. Vậy $D'+PT(Dd)+'$.'];});
  return tf(10,'VD',r.stem,r.items,'','Vectơ trong mặt phẳng tọa độ');}
function d21_sa1(){for(var t=0;t<300;t++){var b=R(4,40),c=R(4,40),A=pick([30,150]);var S=b*c/4;if(!isInt(S))continue;if(String(S).length>4)continue;
    return sa(6,'TH','Một khu đất hình tam giác $ABC$ ở xã Vĩnh Hanh (An Giang) có $AB='+c+'$ m, $AC='+b+'$ m và $\\widehat{BAC}='+A+'^{\\circ}$. Tính diện tích của khu đất (đơn vị: m$^{2}$).',S,
     '$S=\\frac{1}{2}AB\\cdot AC\\cdot\\sin A=\\frac{1}{2}\\cdot '+c+'\\cdot '+b+'\\cdot\\sin '+A+'^{\\circ}=\\frac{1}{2}\\cdot '+c+'\\cdot '+b+'\\cdot\\frac{1}{2}='+S+'$ (m$^{2}$).','Diện tích tam giác');}E('d21_sa1');}
function d21_sa2(){for(var t=0;t<300;t++){var F=[nz(-30,30),nz(-30,30)].map(function(x){return x*5;});var A=[R(-10,10),R(-10,10)],B=[R(-10,20),R(-10,20)];var d=[B[0]-A[0],B[1]-A[1]];var W=F[0]*d[0]+F[1]*d[1];if(W<=0||String(W).length>4)continue;
    return sa(11,'VD','Trong mặt phẳng tọa độ $Oxy$ (đơn vị trên mỗi trục là mét), một vật di chuyển thẳng từ điểm $A'+PT(A)+'$ đến điểm $B'+PT(B)+'$ dưới tác dụng của lực không đổi $\\overrightarrow{F}='+PT(F)+'$ (đơn vị trên mỗi trục là niutơn). Tính công (đơn vị: J) của lực $\\overrightarrow{F}$ trên quãng đường đó.',W,
     '$'+V('AB')+'='+PT(d)+'$. Công $A=\\overrightarrow{F}\\cdot'+V('AB')+'='+F[0]+'\\cdot('+d[0]+')+('+F[1]+')\\cdot('+d[1]+')='+W+'$ (J).','Công của lực');}E('d21_sa2');}
function d21_sa3(){for(var t=0;t<300;t++){var k=R(4,6);var a=[];for(var i=0;i<k-1;i++)a.push(R(5,9)+pick([0,0.5]));var target=R(7,9)+pick([0,0.5]);var x=round(target*k-sum(a),2);if(x<0||x>10)continue;if(!isInt(x*4))continue;
    return sa(13,'TH','Điểm trung bình của '+k+' bài kiểm tra môn Toán của một học sinh là $'+m(target)+'$. Điểm của '+(k-1)+' bài đầu lần lượt là $'+list(a)+'$. Tính điểm của bài kiểm tra còn lại.',x,
     'Tổng điểm '+k+' bài là $'+m(target)+'\\cdot '+k+'='+m(round(target*k,2))+'$. Tổng điểm '+(k-1)+' bài đầu là $'+m(sum(a))+'$. Điểm bài còn lại là $'+m(round(target*k,2))+'-'+m(sum(a))+'='+m(x)+'$.','Số trung bình');}E('d21_sa3');}
function d21_sa4(){var vals=srt(shuf([4,5,6,7,8,9,10]).slice(0,5));var fr=vals.map(function(){return R(1,9);});var r=vals[4]-vals[0];
  return sa(14,'NB','Điểm thi đấu của một vận động viên bắn cung trong một buổi tập được cho trong bảng sau:\n|Điểm|'+vals.join('|')+'|\n|Số lần|'+fr.join('|')+'|\nTính khoảng biến thiên của mẫu số liệu trên.',r,
   'Giá trị lớn nhất là $'+vals[4]+'$, giá trị nhỏ nhất là $'+vals[0]+'$. Khoảng biến thiên $R='+vals[4]+'-'+vals[0]+'='+r+'$.','Khoảng biến thiên');}
function d21_es1(){var T=names(5,['A','B','C','D','E','M','N','P','Q']);var A=T[0],B=T[1],C=T[2],Dd=T[3],Ee=T[4];
  return es(8,'NB','Cho năm điểm $'+T.join(', ')+'$. Chứng minh rằng $'+V(A+C)+'+'+V(Dd+Ee)+'-'+V(Dd+C)+'-'+V(C+Ee)+'+'+V(C+B)+'='+V(A+B)+'$.',
   'Ta có $'+V(Dd+Ee)+'-'+V(Dd+C)+'='+V(C+Ee)+'$ ($0{,}25$ điểm).\nSuy ra vế trái $='+V(A+C)+'+'+V(C+Ee)+'-'+V(C+Ee)+'+'+V(C+B)+'$ ($0{,}25$ điểm).\n$='+V(A+C)+'+'+V(C+B)+'$ ($0{,}25$ điểm).\n$='+V(A+B)+'$ (quy tắc ba điểm). Vậy đẳng thức được chứng minh ($0{,}25$ điểm).','Tổng và hiệu của hai vectơ');}
function d21_es2(){for(var t=0;t<500;t++){var a=[nz(-5,5),nz(-5,5)],b=[nz(-5,5),nz(-5,5)];var det=a[0]*b[1]-a[1]*b[0];if(det===0)continue;var h=nz(-4,4),k=nz(-4,4);var c=[h*a[0]+k*b[0],h*a[1]+k*b[1]];
    var A=[R(-5,5),R(-5,5)],B=[R(-5,5),R(-5,5)];if((A[0]+2*B[0])%3||(A[1]+2*B[1])%3)continue;if(A[0]===B[0]&&A[1]===B[1])continue;var M=[(A[0]+2*B[0])/3,(A[1]+2*B[1])/3];
    return ek(es(10,'TH','Trong mặt phẳng tọa độ $Oxy$:\na) Cho hai điểm $A'+PT(A)+'$ và $B'+PT(B)+'$. Tìm tọa độ điểm $M$ thỏa mãn $'+V('MA')+'+2'+V('MB')+'=\\vec{0}$.\nb) Cho các vectơ $\\vec{a}='+PT(a)+'$, $\\vec{b}='+PT(b)+'$, $\\vec{c}='+PT(c)+'$. Biểu diễn vectơ $\\vec{c}$ theo hai vectơ $\\vec{a}$ và $\\vec{b}$.',
     'a) Gọi $M(x;\\,y)$. $'+V('MA')+'+2'+V('MB')+'=\\left('+A[0]+'-x+2('+B[0]+'-x);\\,'+A[1]+'-y+2('+B[1]+'-y)\\right)=\\vec{0}$ ($0{,}25$ điểm).\n$\\Leftrightarrow x=\\frac{'+A[0]+'+2\\cdot('+B[0]+')}{3}='+M[0]+'$, $y=\\frac{'+A[1]+'+2\\cdot('+B[1]+')}{3}='+M[1]+'$. Vậy $M'+PT(M)+'$ ($0{,}25$ điểm).\nb) Giả sử $\\vec{c}=h\\vec{a}+k\\vec{b}$, ta có hệ $'+sys([hk(a[0],b[0])+'='+c[0],hk(a[1],b[1])+'='+c[1]])+'$ ($0{,}25$ điểm).\nGiải hệ được $h='+h+'$, $k='+k+'$. Vậy $\\vec{c}='+(h===1?'':h===-1?'-':h)+'\\vec{a}'+(k<0?'-':'+')+(Math.abs(k)===1?'':Math.abs(k))+'\\vec{b}$ ($0{,}25$ điểm).','Tọa độ điểm, biểu diễn vectơ'),[{l:'Tọa độ điểm $M$',v:M,st:1},{l:'Hệ số $h$; $k$',v:[h,k],st:3}]);}E('d21_es2');}
var d21_es3=stabES(14,{lo:30,hi:45,text:function(a,b,n){return 'Số lượt khách (đơn vị: trăm lượt) đến tham quan hai điểm du lịch ở An Giang trong '+n+' tháng gần đây như sau:\n- Điểm du lịch thứ nhất: $'+list(a)+'$.\n- Điểm du lịch thứ hai: $'+list(b)+'$.\nTính số trung bình, phương sai, độ lệch chuẩn số lượt khách của mỗi điểm (độ lệch chuẩn làm tròn đến hàng phần trăm). Điểm du lịch nào có lượng khách ổn định hơn?';}},'Điểm du lịch thứ nhất','Điểm du lịch thứ hai','trăm lượt',function(w){return lc1(w)+' có lượng khách ổn định hơn';});
/* ======================================================================
   ĐỀ 22
   ====================================================================== */
function cf(k,v){return (k===1?'':k===-1?'-':String(k))+v;}
function t3(a){return a%3===0?((a/3===1?'':a/3)+'\\sqrt{3}'):'\\frac{'+a+'\\sqrt{3}}{3}';}
function fx(v,k){var neg=v<0;var s=String(Math.abs(v));while(s.length<=k)s='0'+s;return (neg?'-':'')+(k?s.slice(0,-k)+'{,}'+s.slice(-k):s);}
function d22_1(){for(var t=0;t<300;t++){var k=pick([3,4,5,7]),c=R(1,9);var tr=[],fa=[];for(var n=1;n<=12;n++)((n*n+c)%k===0?tr:fa).push(n);if(!tr.length||fa.length<3)continue;var nT=pick(tr),nF=shuf(fa).slice(0,3);
    var Pn='P(n):\\ \\text{“}n^{2}+'+c+'\\text{ chia hết cho }'+k+'\\text{”}';
    return mcq(1,'NB','Cho mệnh đề chứa biến “$P(n)$: $n^{2}+'+c+'$ chia hết cho $'+k+'$” với $n$ là số tự nhiên. Mệnh đề nào sau đây đúng?','$P('+nT+')$',nF.map(function(n){return '$P('+n+')$';}),
     'Thay từng giá trị của $n$: $'+[nT].concat(nF).map(function(n){return n+'^{2}+'+c+'='+(n*n+c);}).join('$; $')+'$. Trong các số trên chỉ có $'+(nT*nT+c)+'$ chia hết cho $'+k+'$ nên $P('+nT+')$ là mệnh đề đúng.','Mệnh đề chứa biến');}E('d22_1');}
function d22_2(){var a=R(-7,-1),c=a+R(1,4),b=c+R(1,4),d=b+R(1,4);var Al=pick(['[','(']),Ar=pick([']',')']),Bl=pick(['[','(']),Br=pick([']',')']);var inf=RNG()<0.35;if(inf)Bl='[';
  var A=Al+a+';\\,'+b+Ar,B=inf?'['+c+';\\,+\\infty)':Bl+c+';\\,'+d+Br;
  var ok=inf?Al+a+';\\,+\\infty)':Al+a+';\\,'+d+Br;
  var cA=[inf?(Al==='['?'(':'[')+a+';\\,+\\infty)':(Al==='['?'(':'[')+a+';\\,'+d+Br, Bl+c+';\\,'+b+Ar, inf?'['+c+';\\,+\\infty)':Al+a+';\\,'+d+(Br===']'?')':']'), Al+a+';\\,'+c+(Bl==='['?')':']')];
  return mcq(2,'TH','Cho hai tập hợp $A='+A+'$ và $B='+B+'$. Tập hợp $A\\cup B$ là','$'+ok+'$',dsPick(ok,cA,3).map(D),
   '$A\\cup B$ gồm các phần tử thuộc ít nhất một trong hai tập hợp $A$, $B$. Biểu diễn hai tập hợp trên trục số, vì $'+c+'<'+b+'$ nên $A$ và $B$ có phần chung là $'+Bl+c+';\\,'+b+Ar+'$. Do đó $A\\cup B='+ok+'$.','Hợp của hai tập hợp');}
function d22_3(){for(var t=0;t<300;t++){var x0=R(-4,4),y0=R(-4,4);var rows=[];var ops=['<','\\le ','>','\\ge '];function ev(a,b,op,c){var v=a*x0+b*y0;return op==='<'?v<c:op==='>'?v>c:op==='\\le '?v<=c:v>=c;}
    var good=null,bad=[];for(var i=0;i<40&&(good===null||bad.length<3);i++){var a=nz(-5,5),b=nz(-5,5),c=R(-9,9),op=pick(ops);var s=lin(a,b,0)+op+c;var v=a*x0+b*y0;if(Math.abs(v-c)<1)continue;if(ev(a,b,op,c)){if(!good)good=[s,a,b,op,c];}else if(bad.length<3&&bad.indexOf(s)<0)bad.push([s,a,b,op,c]);}
    if(!good||bad.length<3)continue;
    function sub(r){var v=r[1]*x0+r[2]*y0;return r[1]+'\\cdot('+x0+')'+(r[2]<0?'-':'+')+Math.abs(r[2])+'\\cdot('+y0+')='+v;}
    return mcq(3,'NB','Bất phương trình nào sau đây nhận cặp số $'+P2(x0,y0)+'$ làm một nghiệm?','$'+good[0]+'$',bad.map(function(r){return '$'+r[0]+'$';}),
     'Thay $x='+x0+'$, $y='+y0+'$ vào vế trái của bất phương trình $'+good[0]+'$ ta được $'+sub(good)+'$, thỏa mãn $'+(good[1]*x0+good[2]*y0)+good[3]+good[4]+'$. Với các bất phương trình còn lại, giá trị vế trái lần lượt là $'+bad.map(function(r){return r[1]*x0+r[2]*y0;}).join('$; $')+'$, không thỏa mãn.','Nghiệm của bất phương trình bậc nhất hai ẩn');}E('d22_3');}
var GT={'sin 30':[1,2],'sin 90':[1,1],'sin 150':[1,2],'cos 0':[1,1],'cos 60':[1,2],'cos 120':[-1,2],'cos 180':[-1,1],'tan 45':[1,1],'tan 135':[-1,1],'cot 45':[1,1],'cot 135':[-1,1]};
function d22_4(){var keys=shuf(Object.keys(GT));var k1=keys[0],k2=keys.filter(function(k){return k.slice(0,3)!==k1.slice(0,3);})[0];var p=R(1,4),q=pick([-4,-3,-2,-1,1,2,3,4]);
  var v1=GT[k1],v2=GT[k2];var h1=v1[0]*2/v1[1],h2=v2[0]*2/v2[1];/* giá trị nhân 2 */
  function tt(k){var s=k.split(' ');return '\\'+s[0]+' '+s[1]+'^{\\circ}';}function vt(v){return frac(v[0],v[1]);}
  var ex=cf(p,tt(k1))+(q<0?'-':'+')+(Math.abs(q)===1?'':Math.abs(q))+tt(k2);var val=p*h1+q*h2;
  var ok='$'+frac(val,2)+'$';var cand=[p*h1-q*h2,-p*h1+q*h2,p*Math.abs(h1)+q*Math.abs(h2),val+2,val-2,p*h2+q*h1].map(function(z){return '$'+frac(z,2)+'$';});
  return mcq(5,'NB','Giá trị của biểu thức $P='+ex+'$ bằng',ok,dsPick(ok,cand,3),
   'Ta có $'+tt(k1)+'='+vt(v1)+'$, $'+tt(k2)+'='+vt(v2)+'$. Do đó $P='+(p===1?'':p+'\\cdot')+'\\left('+vt(v1)+'\\right)'+(q<0?'-':'+')+(Math.abs(q)===1?'':Math.abs(q)+'\\cdot')+'\\left('+vt(v2)+'\\right)='+frac(val,2)+'$.','Giá trị lượng giác của góc đặc biệt');}
function d22_5(){var P={A:[0,0],B:[R(3,8),0]};var w=[R(1,3),R(3,6)];P.D=w;P.C=[P.B[0]+w[0],w[1]];var V4=['A','B','C','D'];var k=R(0,3);var X=V4[k],Y=V4[(k+1)%4];var tg=X+Y;
  var all=[];V4.forEach(function(u){V4.forEach(function(v){if(u!==v)all.push(u+v);});});
  var opp=all.filter(function(s){return s!==Y+X&&veq(P,[[1,s]],[[-1,tg]]);});if(opp.length!==1)E('d22_5');
  var eq=all.filter(function(s){return s!==tg&&veq(P,[[1,s]],[[1,tg]]);});
  var oth=shuf(all.filter(function(s){return s!==tg&&s!==Y+X&&eq.indexOf(s)<0&&s!==opp[0];}));
  var ds=eq.concat(oth).slice(0,3).map(function(s){return '$'+V(s)+'$';});
  return mcq(7,'NB','Cho hình bình hành $ABCD$. Vectơ đối của vectơ $'+V(tg)+'$ là','$'+V(opp[0])+'$',ds,
   'Vectơ đối của $'+V(tg)+'$ là vectơ ngược hướng và có cùng độ dài với $'+V(tg)+'$. Vì $ABCD$ là hình bình hành nên $'+opp[0]+'\\parallel '+tg+'$, $'+opp[0]+'='+tg+'$ và $'+V(opp[0])+'$ ngược hướng với $'+V(tg)+'$. Vậy vectơ đối của $'+V(tg)+'$ là $'+V(opp[0])+'$.','Vectơ đối');}
function d22_6(){var T=names(3,['A','B','C','M','N','P','D','E','F']);var a=R(2,12);var P={};P[T[0]]=[0,0];P[T[1]]=[a,0];P[T[2]]=[a/2,a*Math.sqrt(3)/2];P.G=[a/2,a*Math.sqrt(3)/6];
  var i=R(0,2);var u=T[i],v=T[(i+1)%3],w=T[(i+2)%3];var ex=[[1,'G'+u],[1,'G'+v]];if(Math.abs(vlen(P,ex)-a/Math.sqrt(3))>1e-6)E('d22_6');
  var ok='$'+t3(a)+'$';var c=['$'+t3(2*a)+'$','$'+half3(a)+'$','$'+(a===1?'':a)+'\\sqrt{3}$','$'+frac(a,3)+'$'];
  return mcq(8,'TH','Cho tam giác đều $'+T.join('')+'$ có cạnh bằng $'+a+'$ và trọng tâm $G$. Độ dài của vectơ $'+vtex(ex)+'$ bằng',ok,dsPick(ok,c,3),
   'Vì $G$ là trọng tâm nên $'+V('G'+u)+'+'+V('G'+v)+'+'+V('G'+w)+'=\\vec{0}$, suy ra $'+V('G'+u)+'+'+V('G'+v)+'=-'+V('G'+w)+'$. Do đó độ dài cần tìm bằng $G'+w+'=\\frac{2}{3}\\cdot '+half3(a)+'='+t3(a)+'$.','Độ dài tổng, hiệu vectơ');}
function d22_7(){var r=pick([2,3,4]);var T=names(3,['A','B','M','N','P','I','K','E']);var A=T[0],B=T[1],M=T[2];var P={};P[A]=[0,0];P[B]=[r+1,0];P[M]=[1,0];var f=1/(r+1);
  var list=[[[[1,A+M]],[[f,A+B]]]].concat(shuf([[[[1,A+M]],[[-f,A+B]]],[[[1,A+M]],[[r*f,A+B]]],[[[1,M+B]],[[r,M+A]]],[[[1,A+B]],[[r+1,M+A]]]]).slice(0,3));
  var op=vOpts(P,list);
  return mcq(9,'NB','Cho đoạn thẳng $'+A+B+'$ và điểm $'+M+'$ nằm trên đoạn thẳng $'+A+B+'$ sao cho $'+M+B+'='+r+M+A+'$. Khẳng định nào sau đây đúng?',op[0],op.slice(1),
   'Vì $'+M+'$ nằm trên đoạn thẳng $'+A+B+'$ và $'+M+B+'='+r+M+A+'$ nên $'+A+B+'='+A+M+'+'+M+B+'='+(r+1)+A+M+'$, suy ra $'+A+M+'=\\frac{1}{'+(r+1)+'}'+A+B+'$. Hai vectơ $'+V(A+M)+'$, $'+V(A+B)+'$ cùng hướng nên $'+V(A+M)+'=\\frac{1}{'+(r+1)+'}'+V(A+B)+'$.','Tích của vectơ với một số');}
function d22_8(){var a=[nz(-5,5),nz(-5,5)],b=[nz(-5,5),nz(-5,5)];var p=pick([2,3,-2,-3]),q=pick([2,3,4,-2,-3,-1,1]);var u=[p*a[0]+q*b[0],p*a[1]+q*b[1]];
  var ex=cf(p,'\\vec{a}')+(q<0?'-':'+')+(Math.abs(q)===1?'':Math.abs(q))+'\\vec{b}';
  var ok='$\\vec{u}='+PT(u)+'$';var c=[[p*a[0]-q*b[0],p*a[1]-q*b[1]],[q*a[0]+p*b[0],q*a[1]+p*b[1]],[p*a[0]+q*b[0],a[1]+q*b[1]],[-u[0],-u[1]],[u[1],u[0]]].map(function(z){return '$\\vec{u}='+PT(z)+'$';});
  return mcq(10,'TH','Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{a}='+PT(a)+'$ và $\\vec{b}='+PT(b)+'$. Tọa độ của vectơ $\\vec{u}='+ex+'$ là',ok,dsPick(ok,c,3),
   '$'+cf(p,'\\vec{a}')+'='+P2(p*a[0],p*a[1])+'$, $'+cf(q,'\\vec{b}')+'='+P2(q*b[0],q*b[1])+'$. Suy ra $\\vec{u}=\\left('+(p*a[0])+'+('+(q*b[0])+');\\,'+(p*a[1])+'+('+(q*b[1])+')\\right)='+PT(u)+'$.','Biểu thức tọa độ của các phép toán vectơ');}
function d22_9(){var ang='\\left(\\vec{a},\\vec{b}\\right)';var f=pick([0,1,2]);
  var C={pos:'$0^{\\circ}\\le '+ang+'<90^{\\circ}$',neg:'$90^{\\circ}<'+ang+'\\le 180^{\\circ}$',per:'$\\vec{a}\\perp\\vec{b}$',z0:'$'+ang+'=0^{\\circ}$',z180:'$'+ang+'=180^{\\circ}$',eq:'$|\\vec{a}|=|\\vec{b}|$'};
  var sg=['>0','<0','=0'][f];var ok=[C.pos,C.neg,C.per][f];var ds=[[C.neg,C.per,C.z180],[C.pos,C.per,C.z0],[C.z0,C.z180,C.eq]][f];
  return mcq(11,'NB','Cho hai vectơ $\\vec{a}$ và $\\vec{b}$ đều khác $\\vec{0}$. Điều kiện cần và đủ để $\\vec{a}\\cdot\\vec{b}'+sg+'$ là',ok,ds,
   'Ta có $\\vec{a}\\cdot\\vec{b}=|\\vec{a}|\\cdot|\\vec{b}|\\cdot\\cos'+ang+'$ với $|\\vec{a}|>0$, $|\\vec{b}|>0$ nên $\\vec{a}\\cdot\\vec{b}'+sg+'\\Leftrightarrow\\cos'+ang+sg+['\\Leftrightarrow 0^{\\circ}\\le '+ang+'<90^{\\circ}$.','\\Leftrightarrow 90^{\\circ}<'+ang+'\\le 180^{\\circ}$.','\\Leftrightarrow '+ang+'=90^{\\circ}$, tức là $\\vec{a}\\perp\\vec{b}$.'][f],'Tích vô hướng');}
function d22_10(){for(var t=0;t<300;t++){var u=pick([['chiều dài một chiếc cầu','m',R(800,3000),pick([0.5,1,2])],['chiều dài một con kênh','m',R(5000,20000),pick([5,10,20])]]);var v=pick([['chiều cao của một cây thốt nốt','m',R(150,250)/10,pick([0.1,0.2])],['chiều dài một chiếc ghe','m',R(80,150)/10,pick([0.05,0.1])]]);
    var r1=u[3]/u[2],r2=v[3]/v[2];if(Math.abs(r1/r2-1)<0.3)continue;var better=r1<r2?0:1;var nm=[u[0],v[0]];
    var ok='Phép đo '+nm[better]+' chính xác hơn.';var ds=['Phép đo '+nm[1-better]+' chính xác hơn.','Hai phép đo chính xác như nhau.','Không so sánh được vì hai số đo có độ lớn khác nhau.'];
    return mcq(12,'NB','Người ta đo '+u[0]+' được $'+(u[2]>=10000?big(u[2]):m(u[2]))+'\\pm '+m(u[3])+'$ ('+u[1]+') và đo '+v[0]+' được $'+m(v[2])+'\\pm '+m(v[3])+'$ ('+v[1]+'). Khẳng định nào sau đây đúng?',ok,ds,
     'Sai số tương đối của phép đo thứ nhất không vượt quá $\\frac{'+m(u[3])+'}{'+(u[2]>=10000?big(u[2]):m(u[2]))+'}\\approx '+m(round(r1*100,3))+'\\%$; của phép đo thứ hai không vượt quá $\\frac{'+m(v[3])+'}{'+m(v[2])+'}\\approx '+m(round(r2*100,3))+'\\%$. Phép đo có sai số tương đối nhỏ hơn thì chính xác hơn, vậy phép đo '+nm[better]+' chính xác hơn.','Sai số tương đối');}E('d22_10');}
function d22_11(){for(var t=0;t<300;t++){var s0=R(36,38);var sz=[s0,s0+1,s0+2,s0+3,s0+4];var fr=sz.map(function(){return R(3,25);});var mx=Math.max.apply(null,fr);if(fr.filter(function(x){return x===mx;}).length>1)continue;var M=sz[fr.indexOf(mx)];
    var ok='$'+M+'$';var c=[mx].concat(sz.filter(function(x){return x!==M;})).map(function(x){return '$'+x+'$';});
    return mcq(13,'NB','Một cửa hàng giày dép ở thành phố Long Xuyên (An Giang) thống kê số đôi giày thể thao bán được trong một tuần theo cỡ giày như sau:\n|Cỡ giày|'+sz.join('|')+'|\n|Số đôi bán được|'+fr.join('|')+'|\nMốt của mẫu số liệu trên là',ok,dsPick(ok,c,3),
     'Cỡ giày $'+M+'$ có tần số lớn nhất ($'+mx+'$ đôi) nên mốt của mẫu số liệu là $M_o='+M+'$.','Mốt');}E('d22_11');}
function d22_12(){for(var t=0;t<3000;t++){var x0=R(1,2);var xs=[x0,x0+1,x0+2,x0+3,x0+4];var fr=xs.map(function(){return R(1,8);});var n=sum(fr);if(n<10||n>25)continue;
    var S1=sum(xs.map(function(x,i){return x*fr[i];})),S2=sum(xs.map(function(x,i){return x*x*fr[i];}));var mu=S1/n;if(!isInt(mu*10))continue;var v=S2/n-mu*mu;if(!isInt(round(v*100,6)))continue;v=round(v,2);if(fmt(v).length>4||v<=0)continue;
    var ok='$'+m(v)+'$';var c=[m(round(Math.sqrt(v),2)),m(round(v*n/(n-1),2)),m(round(S2/n,2)),m(round(v+mu,2))].map(function(z){return '$'+z+'$';});
    return mcq(14,'TH','Số giờ tự học ở nhà trong một ngày của một nhóm học sinh lớp 10 được cho trong bảng sau:\n|Số giờ tự học|'+xs.join('|')+'|\n|Số học sinh|'+fr.join('|')+'|\nPhương sai của mẫu số liệu trên bằng',ok,dsPick(ok,c,3),
     'Cỡ mẫu $n='+n+'$. Số trung bình $\\overline{x}=\\frac{'+xs.map(function(x,i){return x+'\\cdot '+fr[i];}).join('+')+'}{'+n+'}=\\frac{'+S1+'}{'+n+'}='+m(mu)+'$. Phương sai $s^{2}=\\frac{1}{'+n+'}\\left('+xs.map(function(x,i){return fr[i]+'\\cdot '+x+'^{2}';}).join('+')+'\\right)-\\overline{x}^{2}=\\frac{'+S2+'}{'+n+'}-'+m(mu)+'^{2}='+m(v)+'$.','Phương sai');}E('d22_12');}
function d22_tf1(){var r=lpTF({text:function(L){return 'Một cơ sở chế biến thủy sản ở thành phố Châu Đốc (An Giang) làm hai loại khô là khô cá lóc và khô cá sặc. Mỗi mẻ khô cá lóc cần $'+L.a1+'$ giờ sấy và $'+L.a2+'$ kg muối; mỗi mẻ khô cá sặc cần $'+L.b1+'$ giờ sấy và $'+L.b2+'$ kg muối. Mỗi tuần, cơ sở có tối đa $'+L.c1+'$ giờ sấy và $'+L.c2+'$ kg muối. Mỗi mẻ khô cá lóc lãi $'+L.p+'$ trăm nghìn đồng, mỗi mẻ khô cá sặc lãi $'+L.q+'$ trăm nghìn đồng.';},
   xy:'số mẻ khô cá lóc và số mẻ khô cá sặc làm trong một tuần',r1:'số giờ sấy',pu:'trăm nghìn đồng',who:'cơ sở',plan:function(x,y){return 'làm $'+x+'$ mẻ khô cá lóc và $'+y+'$ mẻ khô cá sặc mỗi tuần';}},{a:1,d:2});
  return tf(4,'VD',r.stem,r.items,'','Hệ bất phương trình và bài toán tối ưu');}
function coordTF2(ctx,dF){var A,B,C,okk=false;for(var t=0;t<4000;t++){A=[R(-5,6),R(-5,6)];B=[R(-5,8),R(-5,8)];C=[R(-5,8),R(-5,8)];var s=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]);if(Math.abs(s)<4)continue;if((B[0]+C[0])%2||(B[1]+C[1])%2)continue;if(!dF.ok(A,B,C))continue;okk=true;break;}if(!okk)E('coordTF2');
  var AB=[B[0]-A[0],B[1]-A[1]],AC=[C[0]-A[0],C[1]-A[1]],Mm=[(B[0]+C[0])/2,(B[1]+C[1])/2],S=[AB[0]+AC[0],AB[1]+AC[1]];
  function wr(ok,list){var l=list.filter(function(z){return z[0]!==ok[0]||z[1]!==ok[1];});if(!l.length)E('wr');return pick(l);}
  var it=[];var tA=RNG()<0.5;var a1=tA?AC:wr(AC,[[-AC[0],-AC[1]],[C[0]+A[0],C[1]+A[1]],[AC[1],AC[0]]]);
  it.push(['Tọa độ của vectơ $'+V('AC')+'$ là $'+PT(a1)+'$.',tA,'$'+V('AC')+'=\\left(x_C-x_A;\\,y_C-y_A\\right)=\\left('+C[0]+'-('+A[0]+');\\,'+C[1]+'-('+A[1]+')\\right)='+PT(AC)+'$.']);
  var tB=RNG()<0.5;var b1=tB?Mm:wr(Mm,[[B[0]+C[0],B[1]+C[1]],[(C[0]-B[0])/2,(C[1]-B[1])/2],[Mm[0]+1,Mm[1]],[Mm[0],Mm[1]-1]]);
  it.push(['Trung điểm $M$ của đoạn thẳng $BC$ có tọa độ $'+PT(b1)+'$.',tB,'$x_M=\\frac{x_B+x_C}{2}=\\frac{'+B[0]+'+('+C[0]+')}{2}='+Mm[0]+'$, $y_M=\\frac{y_B+y_C}{2}=\\frac{'+B[1]+'+('+C[1]+')}{2}='+Mm[1]+'$. Vậy $M'+PT(Mm)+'$.']);
  var tC=RNG()<0.5;var c1=tC?S:wr(S,[[AB[0]-AC[0],AB[1]-AC[1]],[B[0]+C[0],B[1]+C[1]],[S[0],-S[1]]]);
  it.push(['Tọa độ của vectơ $'+V('AB')+'+'+V('AC')+'$ là $'+PT(c1)+'$.',tC,'$'+V('AB')+'='+PT(AB)+'$, $'+V('AC')+'='+PT(AC)+'$ nên $'+V('AB')+'+'+V('AC')+'=\\left('+AB[0]+'+('+AC[0]+');\\,'+AB[1]+'+('+AC[1]+')\\right)='+PT(S)+'$.']);
  it.push(dF.item(A,B,C));
  return {stem:ctx.text(A,B,C),items:it};}
function d22_tf2(){var r=coordTF2({text:function(A,B,C){return 'Trên sơ đồ một khu du lịch ở vùng Bảy Núi (An Giang), người ta gắn hệ trục tọa độ $Oxy$ (đơn vị trên mỗi trục là $100$ m). Bãi đỗ xe đặt tại điểm $A'+PT(A)+'$, quầy bán vé đặt tại điểm $B'+PT(B)+'$ và nhà chờ cáp treo đặt tại điểm $C'+PT(C)+'$.';}},
   {ok:function(A,B,C){return (A[0]+2*C[0])%3===0&&(A[1]+2*C[1])%3===0;},item:function(A,B,C){var N=[(A[0]+2*C[0])/3,(A[1]+2*C[1])/3];var tD=RNG()<0.5;var cand=[[N[0]+1,N[1]],[N[0],N[1]-1],[C[0]-A[0],C[1]-A[1]]];if((2*A[0]+C[0])%3===0&&(2*A[1]+C[1])%3===0)cand.push([(2*A[0]+C[0])/3,(2*A[1]+C[1])/3]);
     cand=cand.filter(function(z){return z[0]!==N[0]||z[1]!==N[1];});var Nw=tD?N:pick(cand);
     return ['Một trạm nghỉ chân $N$ được đặt trên đoạn đường thẳng nối bãi đỗ xe với nhà chờ cáp treo sao cho $'+V('AN')+'=2'+V('NC')+'$. Khi đó $N'+PT(Nw)+'$.',tD,
      'Gọi $N(x;\\,y)$. Ta có $'+V('AN')+'=\\left(x-('+A[0]+');\\,y-('+A[1]+')\\right)$, $'+V('NC')+'=\\left('+C[0]+'-x;\\,'+C[1]+'-y\\right)$. Từ $'+V('AN')+'=2'+V('NC')+'$ suy ra $x-('+A[0]+')=2\\left('+C[0]+'-x\\right)\\Leftrightarrow x='+N[0]+'$ và $y-('+A[1]+')=2\\left('+C[1]+'-y\\right)\\Leftrightarrow y='+N[1]+'$. Vậy $N'+PT(N)+'$.'];}});
  return tf(10,'VD',r.stem,r.items,'','Vectơ trong mặt phẳng tọa độ');}
function d22_sa1(){var T=pick([[3,5,7,120],[5,3,7,120],[7,8,13,120],[5,16,19,120],[3,8,7,60],[5,8,7,60],[8,15,13,60],[5,21,19,60],[6,10,14,120],[3,4,5,90],[5,12,13,90],[8,15,17,90],[6,8,10,90]]);var k=pick([1,1,2,3]);var a=T[0]*k,b=T[1]*k,c=T[2]*k,C=T[3];
  var num=a*a+b*b-c*c,den=2*a*b;if(Math.abs(num/den-cosv(C))>1e-9)E('d22_sa1');
  return sa(6,'TH','Ba cây thốt nốt $M$, $N$, $P$ trên một bờ ruộng ở huyện Tịnh Biên (An Giang) có khoảng cách $PM='+a+'$ m, $PN='+b+'$ m và $MN='+c+'$ m. Tính số đo của góc $\\widehat{MPN}$ (đơn vị: độ).',C,
   'Theo hệ quả của định lí côsin: $\\cos\\widehat{MPN}=\\frac{PM^{2}+PN^{2}-MN^{2}}{2\\cdot PM\\cdot PN}=\\frac{'+(a*a)+'+'+(b*b)+'-'+(c*c)+'}{'+den+'}=\\frac{'+num+'}{'+den+'}='+frac(num,den)+'$. Vậy $\\widehat{MPN}='+C+'^{\\circ}$.','Hệ quả của định lí côsin');}
function d22_sa2(){for(var t=0;t<400;t++){var F1=R(8,30)*10,F2=R(8,30)*10;var an=shuf([30,45,60]);var a1=an[0],a2=an[1];var d=R(5,30);var A1=F1*d*cosv(a1),A2=F2*d*cosv(a2);var W=A1+A2;var ans=Math.round(W);if(String(ans).length>4)continue;if(Math.abs(W-ans)<0.05||Math.abs(Math.abs(W-ans)-0.5)<0.02)continue;
    return sa(11,'VD','Hai người đứng trên hai bờ một con kênh ở huyện Phú Tân (An Giang), mỗi người dùng một sợi dây cùng kéo một chiếc ghe đi thẳng dọc theo giữa kênh. Lực kéo của người thứ nhất có độ lớn $'+F1+'$ N và hợp với hướng đi của ghe một góc $'+a1+'^{\\circ}$; lực kéo của người thứ hai có độ lớn $'+F2+'$ N và hợp với hướng đi của ghe một góc $'+a2+'^{\\circ}$. Tính tổng công (đơn vị: J) của hai lực kéo khi ghe đi được $'+d+'$ m (làm tròn kết quả đến hàng đơn vị).',ans,
     'Công của lực thứ nhất: $A_1='+F1+'\\cdot '+d+'\\cdot\\cos'+a1+'^{\\circ}='+F1+'\\cdot '+d+'\\cdot '+cosTxt(a1)+(isInt(round(A1,6))?'=':'\\approx ')+m(round(A1,2))+'$ (J).\nCông của lực thứ hai: $A_2='+F2+'\\cdot '+d+'\\cdot\\cos'+a2+'^{\\circ}='+F2+'\\cdot '+d+'\\cdot '+cosTxt(a2)+(isInt(round(A2,6))?'=':'\\approx ')+m(round(A2,2))+'$ (J).\nTổng công $A=A_1+A_2\\approx '+m(round(W,2))+'\\approx '+ans+'$ (J).','Công của lực');}E('d22_sa2');}
function d22_sa3(){var xs=[0,1,2,3,4,5];var fr=xs.map(function(){return R(1,9);});var n=sum(fr);var arr=[];xs.forEach(function(x,i){for(var j=0;j<fr[i];j++)arr.push(x);});var md=median(arr);
  var sol=n%2?'Cỡ mẫu $n='+n+'$ lẻ nên trung vị là giá trị thứ $'+((n+1)/2)+'$ của mẫu số liệu đã sắp xếp theo thứ tự không giảm, đó là $'+md+'$. Vậy $M_e='+md+'$.':'Cỡ mẫu $n='+n+'$ chẵn nên trung vị là trung bình cộng của giá trị thứ $'+(n/2)+'$ và thứ $'+(n/2+1)+'$ của mẫu số liệu đã sắp xếp theo thứ tự không giảm, lần lượt là $'+arr[n/2-1]+'$ và $'+arr[n/2]+'$. Vậy $M_e=\\frac{'+arr[n/2-1]+'+'+arr[n/2]+'}{2}='+m(md)+'$.';
  return sa(13,'TH','Số lần mượn sách ở thư viện trường trong một tháng của các học sinh lớp 10A được thống kê như sau:\n|Số lần mượn sách|'+xs.join('|')+'|\n|Số học sinh|'+fr.join('|')+'|\nTìm trung vị của mẫu số liệu trên.',md,sol,'Trung vị');}
function d22_sa4(){var n=R(7,9);var a=[];for(var i=0;i<n;i++)a.push(R(150,320));if(new Set(a).size<n)return d22_sa4();var mx=Math.max.apply(null,a),mn=Math.min.apply(null,a);var r=(mx-mn)/100;
  return sa(14,'NB','Mực nước (đơn vị: m) đo được lúc 7 giờ sáng tại một trạm thủy văn trên sông Hậu trong '+n+' ngày liên tiếp như sau: $'+list(a.map(function(x){return x/100;}))+'$. Tính khoảng biến thiên của mẫu số liệu trên.',r,
   'Giá trị lớn nhất là $'+m(mx/100)+'$, giá trị nhỏ nhất là $'+m(mn/100)+'$. Khoảng biến thiên $R='+m(mx/100)+'-'+m(mn/100)+'='+m(r)+'$ (m).','Khoảng biến thiên');}
function d22_es1(){var T=names(4,['A','B','C','D','M','N','P','Q']);var A=T[0],B=T[1],C=T[2],Dd=T[3];
  return es(8,'NB','Cho bốn điểm $'+T.join(', ')+'$ bất kì. Chứng minh rằng $'+V(A+B)+'-'+V(C+Dd)+'='+V(A+C)+'+'+V(Dd+B)+'$.',
   'Ta có $'+V(A+B)+'-'+V(C+Dd)+'='+V(A+B)+'+'+V(Dd+C)+'$ ($0{,}25$ điểm).\nTheo quy tắc ba điểm: $'+V(A+C)+'='+V(A+B)+'+'+V(B+C)+'$ và $'+V(Dd+B)+'='+V(Dd+C)+'+'+V(C+B)+'$ ($0{,}25$ điểm).\nSuy ra $'+V(A+C)+'+'+V(Dd+B)+'='+V(A+B)+'+'+V(Dd+C)+'+\\left('+V(B+C)+'+'+V(C+B)+'\\right)='+V(A+B)+'+'+V(Dd+C)+'$ ($0{,}25$ điểm).\nVậy $'+V(A+B)+'-'+V(C+Dd)+'='+V(A+C)+'+'+V(Dd+B)+'$ ($0{,}25$ điểm).','Tổng và hiệu của hai vectơ');}
function d22_es2(){for(var t=0;t<300;t++){var p=nz(-5,5),q=nz(-5,5);if(Math.abs(p)===Math.abs(q))continue;var A=[R(-4,4),R(-4,4)];var u=[p,q];var vs=shuf([[q,p],[-q,p],[q,-p],[-p,q],[p,-q]]);var v=vs[0];if(u[0]*v[1]-u[1]*v[0]===0)continue;
    var B=[A[0]+u[0],A[1]+u[1]],C=[A[0]+v[0],A[1]+v[1]];var L=p*p+q*q;var BC=[C[0]-B[0],C[1]-B[1]];var Ee=[A[0]-2*BC[0],A[1]-2*BC[1]];
    return ek(es(10,'TH','Trong mặt phẳng tọa độ $Oxy$, cho ba điểm $A'+PT(A)+'$, $B'+PT(B)+'$, $C'+PT(C)+'$.\na) Chứng minh rằng tam giác $ABC$ cân tại $A$.\nb) Tìm tọa độ điểm $E$ sao cho $'+V('EA')+'=2'+V('BC')+'$.',
     'a) $'+V('AB')+'='+PT(u)+'$ nên $AB=\\sqrt{('+u[0]+')^{2}+('+u[1]+')^{2}}=\\sqrt{'+L+'}$; $'+V('AC')+'='+PT(v)+'$ nên $AC=\\sqrt{('+v[0]+')^{2}+('+v[1]+')^{2}}=\\sqrt{'+L+'}$ ($0{,}25$ điểm).\nXét $('+u[0]+')\\cdot('+v[1]+')-('+u[1]+')\\cdot('+v[0]+')='+(u[0]*v[1]-u[1]*v[0])+'\\ne 0$ nên $A$, $B$, $C$ không thẳng hàng. Tam giác $ABC$ có $AB=AC$ nên cân tại $A$ ($0{,}25$ điểm).\nb) $'+V('BC')+'='+PT(BC)+'$. Gọi $E(x;\\,y)$ thì $'+V('EA')+'=\\left('+A[0]+'-x;\\,'+A[1]+'-y\\right)$ ($0{,}25$ điểm).\n$'+V('EA')+'=2'+V('BC')+'\\Leftrightarrow\\left\\{\\begin{array}{l}'+A[0]+'-x='+(2*BC[0])+'\\\\'+A[1]+'-y='+(2*BC[1])+'\\end{array}\\right.\\Leftrightarrow\\left\\{\\begin{array}{l}x='+Ee[0]+'\\\\y='+Ee[1]+'\\end{array}\\right.$ Vậy $E'+PT(Ee)+'$ ($0{,}25$ điểm).','Tọa độ vectơ, độ dài vectơ'),[{l:'Tọa độ điểm $E$',v:Ee,st:3}]);}E('d22_es2');}
var d22_es3=stabES(14,{lo:15,hi:28,text:function(a,b,n){return 'Số cây giống thốt nốt ươm thành công mỗi ngày tại hai vườn ươm ở huyện Tri Tôn (An Giang) trong '+n+' ngày được ghi lại như sau:\n- Vườn ươm thứ nhất: $'+list(a)+'$.\n- Vườn ươm thứ hai: $'+list(b)+'$.\nTính số trung bình, phương sai, độ lệch chuẩn của số cây ươm thành công ở mỗi vườn (độ lệch chuẩn làm tròn đến hàng phần trăm). Vườn ươm nào có số cây ươm thành công ổn định hơn?';}},'Vườn ươm thứ nhất','Vườn ươm thứ hai','cây',function(w){return lc1(w)+' có số cây ươm thành công ổn định hơn';});
/* ======================================================================
   ĐỀ 23
   ====================================================================== */
function d23_1(){var n=R(4,6);var A=srt(shuf([1,2,3,4,5,6,7,8,9,10,11,12]).slice(0,n));var out=[1,2,3,4,5,6,7,8,9,10,11,12,0,13,15].filter(function(x){return A.indexOf(x)<0;});
  var ok=srt(shuf(A).slice(0,R(2,3)));var ds=[];var fo=[];for(var i=0;i<3;i++){var s=shuf(A).slice(0,R(1,2));var f=out[(i*3+R(0,2))%out.length];if(fo.indexOf(f)>=0)f=out.filter(function(z){return fo.indexOf(z)<0;})[0];fo.push(f);ds.push(srt(s.concat([f])));}
  return mcq(2,'NB','Cho tập hợp $A='+setT(A)+'$. Tập hợp nào sau đây là tập con của $A$?','$'+setT(ok)+'$',ds.map(function(s){return '$'+setT(s)+'$';}),
   'Mọi phần tử của tập hợp $'+setT(ok)+'$ đều thuộc $A$ nên tập hợp này là tập con của $A$. Mỗi tập hợp còn lại đều chứa một phần tử không thuộc $A$ (là một trong các số $'+fo.join('$, $')+'$) nên không phải là tập con của $A$.','Tập con');}
var CDPAIRS=[['tam giác $ABC$ là tam giác đều','tam giác $ABC$ là tam giác cân'],['tứ giác $ABCD$ là hình vuông','tứ giác $ABCD$ là hình thoi'],['tứ giác $ABCD$ là hình chữ nhật','tứ giác $ABCD$ có hai đường chéo bằng nhau'],['số tự nhiên $n$ có chữ số tận cùng là $0$','số tự nhiên $n$ chia hết cho $5$'],['hai số nguyên $a$ và $b$ đều là số chẵn','$a+b$ là số chẵn'],['hai góc là hai góc đối đỉnh','hai góc đó bằng nhau'],['tứ giác $ABCD$ là hình bình hành','tứ giác $ABCD$ có hai cạnh đối song song']];
function d23_2(){var pr=pick(CDPAIRS);var P=pr[0],Q=pr[1];function up(s){return s.charAt(0)==='$'?s:s.charAt(0).toUpperCase()+s.slice(1);}
  function W(x,k,y){return '“'+up(x)+'” là điều kiện '+k+' để có “'+y+'”.';}var f=pick([0,1]);var ok=f?W(Q,'cần',P):W(P,'đủ',Q);
  var ds=[W(P,'cần',Q),W(Q,'đủ',P),W(P,'cần và đủ',Q)];
  return mcq(1,'TH','Cho định lí “Nếu '+P+' thì '+Q+'”. Khẳng định nào sau đây đúng?',ok,ds,
   'Định lí có dạng $P\\Rightarrow Q$ với $P$: “'+P+'”, $Q$: “'+Q+'”. Khi đó $P$ là điều kiện đủ để có $Q$, và $Q$ là điều kiện cần để có $P$. Mệnh đề đảo $Q\\Rightarrow P$ là mệnh đề sai nên $P$ không phải là điều kiện cần và đủ để có $Q$.','Điều kiện cần, điều kiện đủ');}
function d23_3(){var a=nz(-6,6),b=nz(-6,6),c=nz(-12,12);var op=pick(['<','\\le ','>','\\ge ']);var sat=op==='<'?0<c:op==='>'?0>c:op==='\\le '?0<=c:0>=c;var strict=op==='<'||op==='>';
  function S(ch,kb){return (ch?'chứa':'không chứa')+' gốc tọa độ $O$, '+(kb?'kể cả':'không kể')+' đường thẳng $d$.';}
  var ok=S(sat,!strict);var ds=[S(!sat,!strict),S(sat,strict),S(!sat,strict)];
  return mcq(3,'NB','Miền nghiệm của bất phương trình $'+lin(a,b,0)+op+c+'$ là nửa mặt phẳng có bờ là đường thẳng $d:\\ '+lin(a,b,0)+'='+c+'$ và',ok,ds,
   'Thay $O(0;\\,0)$ vào bất phương trình ta được $0'+op+c+'$, là mệnh đề '+(sat?'đúng':'sai')+' nên miền nghiệm '+(sat?'chứa':'không chứa')+' điểm $O$. Bất phương trình có dấu “$'+op.trim()+'$” nên miền nghiệm '+(strict?'không kể':'kể cả')+' đường thẳng $d$.','Miền nghiệm của bất phương trình');}
function d23_4(){var good=['\\sin^{2}\\alpha+\\cos^{2}\\alpha=1','1+\\tan^{2}\\alpha=\\frac{1}{\\cos^{2}\\alpha}','1+\\cot^{2}\\alpha=\\frac{1}{\\sin^{2}\\alpha}','\\tan\\alpha\\cdot\\cot\\alpha=1'];
  var bad=['\\sin^{2}\\alpha-\\cos^{2}\\alpha=1','1+\\tan^{2}\\alpha=\\frac{1}{\\sin^{2}\\alpha}','1+\\cot^{2}\\alpha=\\frac{1}{\\cos^{2}\\alpha}','\\tan\\alpha\\cdot\\cot\\alpha=-1','\\sin\\alpha+\\cos\\alpha=1','\\tan\\alpha=\\frac{\\cos\\alpha}{\\sin\\alpha}'];
  var ok=pick(good);
  return mcq(5,'NB','Cho góc $\\alpha$ thỏa mãn $0^{\\circ}<\\alpha<180^{\\circ}$ và $\\alpha\\ne 90^{\\circ}$. Khẳng định nào sau đây đúng?','$'+ok+'$',shuf(bad).slice(0,3).map(D),
   'Gọi $M(x_0;\\,y_0)$ là điểm trên nửa đường tròn đơn vị sao cho $\\widehat{xOM}=\\alpha$. Khi đó $\\sin\\alpha=y_0$, $\\cos\\alpha=x_0$, $\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}$, $\\cot\\alpha=\\frac{\\cos\\alpha}{\\sin\\alpha}$ và $x_0^{2}+y_0^{2}=OM^{2}=1$. Từ đó $\\sin^{2}\\alpha+\\cos^{2}\\alpha=1$, $\\tan\\alpha\\cdot\\cot\\alpha=1$; chia hai vế của $\\sin^{2}\\alpha+\\cos^{2}\\alpha=1$ cho $\\cos^{2}\\alpha$ (hoặc $\\sin^{2}\\alpha$) được $1+\\tan^{2}\\alpha=\\frac{1}{\\cos^{2}\\alpha}$, $1+\\cot^{2}\\alpha=\\frac{1}{\\sin^{2}\\alpha}$. Vậy khẳng định đúng là $'+ok+'$.','Hệ thức giữa các giá trị lượng giác');}
function d23_5(){var O=pick(['O','M','I']);var T=names(2,['A','B','C','D','E','N','P','Q']);var a=T[0],b=T[1];var P={};P[O]=[R(-9,9)+0.23,R(-9,9)+0.61];P[a]=[R(-9,9),R(-9,9)];P[b]=[R(-9,9)+0.5,R(-9,9)+0.3];
  var list=[[[[1,O+a],[-1,O+b]],[[1,b+a]]],[[[1,O+a],[-1,O+b]],[[1,a+b]]],[[[1,O+a],[1,O+b]],[[1,a+b]]],[[[1,O+b],[-1,O+a]],[[1,b+a]]]];
  var op=vOpts(P,list);
  return mcq(7,'NB','Cho ba điểm $'+O+'$, $'+a+'$, $'+b+'$ phân biệt. Khẳng định nào sau đây đúng?',op[0],op.slice(1),
   'Theo quy tắc hiệu, với ba điểm $'+O+'$, $'+a+'$, $'+b+'$ bất kì ta có $'+V(O+a)+'-'+V(O+b)+'='+V(b+a)+'$.','Hiệu của hai vectơ');}
function d23_6(){var a=R(2,10);var P={A:[0,0],B:[a,0],C:[0,a*Math.sqrt(3)]};var f=pick([0,1,2]);var ex=[[[1,'BA'],[-1,'BC']],[[1,'CA'],[-1,'CB']],[[1,'AB'],[1,'AC']]][f];
  var r3='$'+(a===1?'':a)+'\\sqrt{3}$';var val=[r3,'$'+a+'$','$'+(2*a)+'$'][f];var len=[a*Math.sqrt(3),a,2*a][f];if(Math.abs(vlen(P,ex)-len)>1e-6)E('d23_6');
  var c=[r3,'$'+a+'$','$'+(2*a)+'$','$'+half3(a)+'$','$'+sq(2*a*a)+'$'];
  var sol=['$'+V('BA')+'-'+V('BC')+'='+V('CA')+'$ nên độ dài cần tìm bằng $CA=AB\\cdot\\tan 60^{\\circ}='+a+'\\sqrt{3}$.','$'+V('CA')+'-'+V('CB')+'='+V('BA')+'$ nên độ dài cần tìm bằng $BA='+a+'$.','Gọi $M$ là trung điểm của $BC$, ta có $'+V('AB')+'+'+V('AC')+'=2'+V('AM')+'$. Tam giác $ABC$ vuông tại $A$ nên $AM=\\frac{BC}{2}$, mà $BC=\\frac{AB}{\\cos 60^{\\circ}}='+(2*a)+'$. Do đó độ dài cần tìm bằng $2AM=BC='+(2*a)+'$.'][f];
  return mcq(8,'TH','Cho tam giác $ABC$ vuông tại $A$ có $AB='+a+'$ và $\\widehat{ABC}=60^{\\circ}$. Độ dài của vectơ $'+vtex(ex)+'$ bằng',val,dsPick(val,c,3),sol,'Độ dài tổng, hiệu vectơ');}
function d23_7(){var T=names(3,['A','B','C','M','N','P','E','F','K']);var A=T[0],B=T[1],C=T[2];
  var ok='Tồn tại số thực $k\\ne 0$ sao cho $'+V(A+B)+'=k'+V(A+C)+'$.';
  var ds=['$'+V(A+B)+'='+V(A+C)+'$.','$'+V(A+B)+'+'+V(B+C)+'='+V(A+C)+'$.','Tồn tại số thực $k\\ne 0$ sao cho $'+A+B+'=k\\cdot '+A+C+'$.'];
  return mcq(9,'NB','Cho ba điểm phân biệt $'+A+'$, $'+B+'$, $'+C+'$. Ba điểm $'+A+'$, $'+B+'$, $'+C+'$ thẳng hàng khi và chỉ khi',ok,ds,
   'Ba điểm phân biệt $'+A+'$, $'+B+'$, $'+C+'$ thẳng hàng khi và chỉ khi hai vectơ $'+V(A+B)+'$, $'+V(A+C)+'$ cùng phương, tức là tồn tại số thực $k\\ne 0$ sao cho $'+V(A+B)+'=k'+V(A+C)+'$. Đẳng thức $'+V(A+B)+'+'+V(B+C)+'='+V(A+C)+'$ đúng với mọi ba điểm; $'+V(A+B)+'='+V(A+C)+'$ không xảy ra vì $'+B+'\\ne '+C+'$; còn đẳng thức về độ dài luôn có với $k=\\frac{'+A+B+'}{'+A+C+'}$.','Điều kiện để ba điểm thẳng hàng');}
function d23_8(){var al=pick([2,3,-2]),be=nz(-6,6),ga=pick([1,2,3]),de=nz(-6,6);var X=nz(-5,5),Y=nz(-5,5);var c2=al*X+be,c1=ga*Y+de;
  var u='\\vec{u}='+P2(cf(al,'x')+sgnTerm(be,'',false),c1),v='\\vec{v}='+P2(c2,cf(ga,'y')+sgnTerm(de,'',false));
  function O(x,y){return '$x='+x+'$, $y='+y+'$';}var ok=O(X,Y);var cand=[O(-X,Y),O(X,-Y),O(Y,X),O(X+1,Y)];if((c2+be)%al===0)cand.push(O((c2+be)/al,Y));if((c1+de)%ga===0)cand.push(O(X,(c1+de)/ga));
  return mcq(10,'TH','Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $'+u+'$ và $'+v+'$. Hai vectơ $\\vec{u}$ và $\\vec{v}$ bằng nhau khi',ok,dsPick(ok,cand,3),
   '$\\vec{u}=\\vec{v}\\Leftrightarrow\\left\\{\\begin{array}{l}'+cf(al,'x')+sgnTerm(be,'',false)+'='+c2+'\\\\'+c1+'='+cf(ga,'y')+sgnTerm(de,'',false)+'\\end{array}\\right.\\Leftrightarrow\\left\\{\\begin{array}{l}x='+X+'\\\\y='+Y+'\\end{array}\\right.$','Hai vectơ bằng nhau');}
function d23_9(){var a=R(2,9);var vs=[['AB','AD',90,0],['AB','DC',0,a*a],['AB','CD',180,-a*a],['AD','CB',180,-a*a],['BA','CD',0,a*a]];var p=pick(vs);
  var ok='$'+p[3]+'$';var c=['$0$','$'+(a*a)+'$','$'+(-a*a)+'$','$'+(2*a*a)+'$','$'+a+'$'];
  return mcq(11,'NB','Cho hình vuông $ABCD$ có cạnh bằng $'+a+'$. Tích vô hướng $'+V(p[0])+'\\cdot'+V(p[1])+'$ bằng',ok,dsPick(ok,c,3),
   '$\\left('+V(p[0])+','+V(p[1])+'\\right)='+p[2]+'^{\\circ}$ nên $'+V(p[0])+'\\cdot'+V(p[1])+'='+p[0]+'\\cdot '+p[1]+'\\cdot\\cos'+p[2]+'^{\\circ}='+a+'\\cdot '+a+'\\cdot('+[1,0,-1][[0,90,180].indexOf(p[2])]+')='+p[3]+'$.','Tích vô hướng');}
function d23_10(){var ns=[2,3,5,6,7,8,10,11,12,13,14,15,17,18,19,20,21,22,23,24,26,27,28,29,30];var p=pick(ns),k=pick([1,2,3]);var sc=Math.pow(10,k);var lo=Math.floor(Math.sqrt(p)*sc);
  if(!(lo*lo<=p*sc*sc&&(lo+1)*(lo+1)>p*sc*sc))E('d23_10');var useHi=RNG()<0.35;var ap=useHi?lo+1:lo;
  var opts=['0{,}1','0{,}01','0{,}001','0{,}0001'];var ok='$'+opts[k-1]+'$';
  return mcq(12,'NB','Biết $'+fx(lo,k)+'<\\sqrt{'+p+'}<'+fx(lo+1,k)+'$. Nếu lấy $\\sqrt{'+p+'}\\approx '+fx(ap,k)+'$ thì sai số tuyệt đối của số gần đúng này không vượt quá',ok,opts.filter(function(o,i){return i!==k-1;}).map(function(o){return '$'+o+'$';}),
   'Vì $\\sqrt{'+p+'}$ và $'+fx(ap,k)+'$ cùng thuộc đoạn $\\left['+fx(lo,k)+';\\,'+fx(lo+1,k)+'\\right]$ nên $\\Delta=\\left|\\sqrt{'+p+'}-'+fx(ap,k)+'\\right|<'+fx(lo+1,k)+'-'+fx(lo,k)+'='+opts[k-1]+'$.','Sai số tuyệt đối');}
function d23_11(){var a=[];for(var i=0;i<9;i++)a.push(R(10,45));var s=srt(a);if(s[6]===s[7]||s[1]===s[2]||new Set(s).size<6)return d23_11();var q=quart(s);
  var ok='$'+m(q[2])+'$';var c=[s[6],s[7],s[4],q[0],s[8]].map(function(x){return '$'+m(x)+'$';});
  return mcq(13,'NB','Thời gian (đơn vị: phút) đi từ nhà đến trường của $9$ học sinh, sắp xếp theo thứ tự không giảm là: $'+list(s)+'$. Tứ phân vị thứ ba $Q_3$ của mẫu số liệu trên là',ok,dsPick(ok,c,3),
   'Trung vị là $Q_2='+s[4]+'$ (giá trị thứ năm). Nửa trên gồm $'+list(s.slice(5))+'$ có trung vị là $\\frac{'+s[6]+'+'+s[7]+'}{2}='+m(q[2])+'$. Vậy $Q_3='+m(q[2])+'$.','Tứ phân vị');}
function d23_12(){for(var t=0;t<300;t++){var a=[];for(var i=0;i<8;i++)a.push(R(10,50));var s=srt(a);var q=quart(a);var r=s[7]-s[0],iq=q[2]-q[0];if(iq<=0||iq===r)continue;
    function O(x,y){return '$'+m(x)+'$ và $'+m(y)+'$';}var ok=O(r,iq);var c=[O(iq,r),O(r,q[2]),O(r,round(q[2]-q[1],2)),O(r+1,iq),O(s[7],iq)];
    return mcq(14,'TH','Khối lượng (đơn vị: kg) rác thải nhựa thu gom được trong $8$ buổi lao động của Đoàn trường là: $'+list(a)+'$. Khoảng biến thiên $R$ và khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu trên lần lượt là',ok,dsPick(ok,c,3),
     'Sắp xếp: $'+list(s)+'$. Khoảng biến thiên $R='+s[7]+'-'+s[0]+'='+r+'$. Nửa dưới $'+list(s.slice(0,4))+'$ có trung vị $Q_1='+m(q[0])+'$; nửa trên $'+list(s.slice(4))+'$ có trung vị $Q_3='+m(q[2])+'$. Khoảng tứ phân vị $\\Delta_Q=Q_3-Q_1='+m(iq)+'$.','Khoảng biến thiên, khoảng tứ phân vị');}E('d23_12');}
function d23_tf1(){var r=lpTF({text:function(L){return 'Một hộ dân nuôi cá lồng bè trên sông Hậu ở thành phố Châu Đốc (An Giang) dự định nuôi hai loại cá là cá điêu hồng và cá lóc. Mỗi lồng cá điêu hồng cần $'+L.a1+'$ tấn thức ăn và $'+L.a2+'$ chục triệu đồng tiền con giống; mỗi lồng cá lóc cần $'+L.b1+'$ tấn thức ăn và $'+L.b2+'$ chục triệu đồng tiền con giống. Hộ dân có tối đa $'+L.c1+'$ tấn thức ăn và $'+L.c2+'$ chục triệu đồng tiền con giống. Mỗi lồng cá điêu hồng lãi $'+L.p+'$ chục triệu đồng, mỗi lồng cá lóc lãi $'+L.q+'$ chục triệu đồng.';},
   xy:'số lồng cá điêu hồng và số lồng cá lóc hộ dân nuôi',r1:'lượng thức ăn',pu:'chục triệu đồng',who:'hộ dân',plan:function(x,y){return 'nuôi $'+x+'$ lồng cá điêu hồng và $'+y+'$ lồng cá lóc';}},{a:2,d:1});
  return tf(4,'VD',r.stem,r.items,'','Hệ bất phương trình và bài toán tối ưu');}
function d23_tf2(){var r=coordTF2({text:function(A,B,C){return 'Trên bản vẽ một cánh đồng lúa ở huyện Thoại Sơn (An Giang), người ta gắn hệ trục tọa độ $Oxy$ (đơn vị trên mỗi trục là $100$ m). Trạm bơm đặt tại điểm $A'+PT(A)+'$, nhà kho đặt tại điểm $B'+PT(B)+'$ và máy sấy lúa đặt tại điểm $C'+PT(C)+'$.';}},
   {ok:function(A,B,C){return (A[0]+B[0])%2===0&&(A[1]+B[1])%2===0;},item:function(A,B,C){var I=[(A[0]+B[0])/2,(A[1]+B[1])/2];var w=[C[0]-I[0],C[1]-I[1]];var L=w[0]*w[0]+w[1]*w[1];var tD=RNG()<0.5;var Lw=tD?L:pick([L+2,L+4,L>4?L-2:L+6,(Math.abs(w[0])+Math.abs(w[1]))*(Math.abs(w[0])+Math.abs(w[1]))].filter(function(z){return z!==L;}));
     return ['Người ta đặt một đường ống thẳng nối máy sấy lúa với điểm $I$ là trung điểm của đoạn thẳng nối trạm bơm và nhà kho. Độ dài đường ống bằng $'+sq(Lw)+'$ đơn vị.',tD,
      'Trung điểm $I$ của $AB$ có tọa độ $I\\left(\\frac{'+A[0]+'+('+B[0]+')}{2};\\,\\frac{'+A[1]+'+('+B[1]+')}{2}\\right)='+PT(I)+'$. $'+V('IC')+'='+PT(w)+'$ nên $IC=\\sqrt{('+w[0]+')^{2}+('+w[1]+')^{2}}=\\sqrt{'+L+'}'+(sq(L)==='\\sqrt{'+L+'}'?'':'='+sq(L))+'$ (đơn vị).'];}});
  return tf(10,'VD',r.stem,r.items,'','Vectơ trong mặt phẳng tọa độ');}
function d23_sa1(){for(var t=0;t<500;t++){var cs=pick([[3,5,4],[-3,5,4],[4,5,3],[-4,5,3]]);var b=R(3,40),c=R(3,40);var S=b*c*cs[2]/10;if(!isInt(S)||S<=0||String(S).length>4)continue;
    return sa(6,'TH','Cho tam giác $ABC$ có $AB='+c+'$ cm, $AC='+b+'$ cm và $\\cos A='+frac(cs[0],cs[1])+'$. Tính diện tích của tam giác $ABC$ (đơn vị: cm$^{2}$).',S,
     'Vì $0^{\\circ}<A<180^{\\circ}$ nên $\\sin A>0$, suy ra $\\sin A=\\sqrt{1-\\cos^{2}A}=\\sqrt{1-'+frac(cs[0]*cs[0],25)+'}='+frac(cs[2],5)+'$. Diện tích $S=\\frac{1}{2}AB\\cdot AC\\cdot\\sin A=\\frac{1}{2}\\cdot '+c+'\\cdot '+b+'\\cdot '+frac(cs[2],5)+'='+S+'$ (cm$^{2}$).','Diện tích tam giác');}E('d23_sa1');}
function d23_sa2(){for(var t=0;t<300;t++){var F=R(5,40)*10,d=R(4,60);var W=F*d/2;if(!isInt(W))continue;var f=pick([0,1]);
    var ctx='Một người dùng dây kéo một chiếc xe ba gác chở hàng đi trên đoạn đường nằm ngang gần chợ Long Xuyên (An Giang). Lực kéo hợp với hướng di chuyển của xe một góc $60^{\\circ}$';
    if(f===0)return sa(11,'VD',ctx+' và có độ lớn $'+F+'$ N. Biết công của lực kéo là $'+big(W)+'$ J. Tính quãng đường (đơn vị: m) mà xe đã di chuyển.',d,
     'Công của lực $A=F\\cdot s\\cdot\\cos 60^{\\circ}$, suy ra $s=\\frac{A}{F\\cdot\\cos 60^{\\circ}}=\\frac{'+big(W)+'}{'+F+'\\cdot\\frac{1}{2}}='+d+'$ (m).','Công của lực');
    if(String(F).length>4)continue;
    return sa(11,'VD',ctx+'. Khi xe di chuyển được $'+d+'$ m thì công của lực kéo là $'+big(W)+'$ J. Tính độ lớn của lực kéo (đơn vị: N).',F,
     'Công của lực $A=F\\cdot s\\cdot\\cos 60^{\\circ}$, suy ra $F=\\frac{A}{s\\cdot\\cos 60^{\\circ}}=\\frac{'+big(W)+'}{'+d+'\\cdot\\frac{1}{2}}='+F+'$ (N).','Công của lực');}E('d23_sa2');}
function d23_sa3(){var n=pick([10,12]);var a=[];for(var i=0;i<n;i++)a.push(R(2,20)*5);var s=srt(a);var q=quart(a);if(fmt(q[0]).length>4)return d23_sa3();var h=n/2;
  return sa(13,'TH','Số tiền (đơn vị: nghìn đồng) mà '+n+' học sinh lớp 10A ủng hộ quỹ khuyến học của trường là: $'+list(a)+'$. Tìm tứ phân vị thứ nhất $Q_1$ của mẫu số liệu trên.',q[0],
   'Sắp xếp theo thứ tự không giảm: $'+list(s)+'$. Nửa dưới gồm $'+h+'$ giá trị đầu: $'+list(s.slice(0,h))+'$. '+(h%2?'Trung vị của nửa dưới là giá trị thứ $'+((h+1)/2)+'$ nên $Q_1='+m(q[0])+'$.':'Trung vị của nửa dưới là $\\frac{'+s[h/2-1]+'+'+s[h/2]+'}{2}='+m(q[0])+'$. Vậy $Q_1='+m(q[0])+'$.'),'Tứ phân vị');}
function d23_sa4(){var a=[];for(var i=0;i<11;i++)a.push(R(20,60));var s=srt(a);var q=quart(s);var iq=q[2]-q[0];if(iq<=0)return d23_sa4();
  return sa(14,'NB','Chiều cao (đơn vị: cm) của $11$ cây giống sầu riêng trong một vườn ươm, sắp xếp theo thứ tự không giảm là: $'+list(s)+'$. Tính khoảng tứ phân vị của mẫu số liệu trên.',iq,
   'Trung vị là $Q_2='+s[5]+'$ (giá trị thứ sáu). Nửa dưới $'+list(s.slice(0,5))+'$ có trung vị $Q_1='+s[2]+'$; nửa trên $'+list(s.slice(6))+'$ có trung vị $Q_3='+s[8]+'$. Khoảng tứ phân vị $\\Delta_Q=Q_3-Q_1='+s[8]+'-'+s[2]+'='+iq+'$.','Khoảng tứ phân vị');}
function d23_es1(){var T=names(4,['A','B','C','D','M','N','P','Q']).concat([pick(['O','I'])]);var A=T[0],B=T[1],C=T[2],Dd=T[3],O=T[4];var M=['E','K','H','S'].filter(function(x){return T.indexOf(x)<0;})[R(0,3)];
  return es(8,'NB','Cho hình bình hành $'+A+B+C+Dd+'$ có tâm $'+O+'$ và $'+M+'$ là một điểm bất kì. Chứng minh rằng:\na) $'+V(O+A)+'+'+V(O+B)+'+'+V(O+C)+'+'+V(O+Dd)+'=\\vec{0}$;\nb) $'+V(M+A)+'+'+V(M+C)+'='+V(M+B)+'+'+V(M+Dd)+'$.',
   'a) Vì $'+O+'$ là trung điểm của $'+A+C+'$ và của $'+B+Dd+'$ nên $'+V(O+A)+'+'+V(O+C)+'=\\vec{0}$ và $'+V(O+B)+'+'+V(O+Dd)+'=\\vec{0}$ ($0{,}25$ điểm).\nDo đó $'+V(O+A)+'+'+V(O+B)+'+'+V(O+C)+'+'+V(O+Dd)+'=\\left('+V(O+A)+'+'+V(O+C)+'\\right)+\\left('+V(O+B)+'+'+V(O+Dd)+'\\right)=\\vec{0}$ ($0{,}25$ điểm).\nb) $'+V(M+A)+'+'+V(M+C)+'='+V(M+O)+'+'+V(O+A)+'+'+V(M+O)+'+'+V(O+C)+'='+V(M+O)+'+'+V(M+O)+'$ ($0{,}25$ điểm).\nTương tự $'+V(M+B)+'+'+V(M+Dd)+'='+V(M+O)+'+'+V(O+B)+'+'+V(M+O)+'+'+V(O+Dd)+'='+V(M+O)+'+'+V(M+O)+'$. Vậy $'+V(M+A)+'+'+V(M+C)+'='+V(M+B)+'+'+V(M+Dd)+'$ ($0{,}25$ điểm).','Tổng và hiệu của hai vectơ');}
function d23_es2(){for(var t=0;t<800;t++){var a=[nz(-5,5),nz(-5,5)],b=[nz(-5,5),nz(-5,5)],c=[nz(-5,5),nz(-5,5)];var den=a[0]*c[1]-a[1]*c[0];if(den===0)continue;var num=b[1]*c[0]-b[0]*c[1];if(num%den)continue;var K=num/den;if(K===0)continue;if(a[0]*b[1]-a[1]*b[0]===0)continue;
    var u=[2*a[0]-b[0],2*a[1]-b[1]];var L=u[0]*u[0]+u[1]*u[1];if(L===0)continue;
    var e1=cf(a[0],'k')+sgnTerm(b[0],'',false),e2=cf(a[1],'k')+sgnTerm(b[1],'',false);
    return ek(es(10,'TH','Trong mặt phẳng tọa độ $Oxy$, cho ba vectơ $\\vec{a}='+PT(a)+'$, $\\vec{b}='+PT(b)+'$ và $\\vec{c}='+PT(c)+'$.\na) Tìm tọa độ của vectơ $\\vec{u}=2\\vec{a}-\\vec{b}$ và tính $|\\vec{u}|$.\nb) Tìm số thực $k$ để vectơ $k\\vec{a}+\\vec{b}$ cùng phương với vectơ $\\vec{c}$.',
     'a) $2\\vec{a}='+P2(2*a[0],2*a[1])+'$ nên $\\vec{u}=2\\vec{a}-\\vec{b}=\\left('+(2*a[0])+'-('+b[0]+');\\,'+(2*a[1])+'-('+b[1]+')\\right)='+PT(u)+'$ ($0{,}25$ điểm).\n$|\\vec{u}|=\\sqrt{('+u[0]+')^{2}+('+u[1]+')^{2}}=\\sqrt{'+L+'}'+(sq(L)==='\\sqrt{'+L+'}'?'':'='+sq(L))+'$ ($0{,}25$ điểm).\nb) $k\\vec{a}+\\vec{b}=\\left('+e1+';\\,'+e2+'\\right)$ ($0{,}25$ điểm).\n$k\\vec{a}+\\vec{b}$ cùng phương với $\\vec{c}\\Leftrightarrow\\left('+e1+'\\right)\\cdot('+c[1]+')-\\left('+e2+'\\right)\\cdot('+c[0]+')=0\\Leftrightarrow '+cf(den,'k')+'='+num+'\\Leftrightarrow k='+K+'$ ($0{,}25$ điểm).','Biểu thức tọa độ, hai vectơ cùng phương'),[{l:'Tọa độ $\\vec{u}$',v:u,st:0},{l:'Độ dài $|\\vec{u}|$',v:[Math.sqrt(L)],t:0.006,st:1},{l:'Giá trị $k$',v:[K],st:3}]);}E('d23_es2');}
var d23_es3=stabES(14,{lo:20,hi:35,text:function(a,b,n){return 'Số hộp bánh pía bán được mỗi ngày tại hai cửa hàng đặc sản ở thành phố Châu Đốc (An Giang) trong '+n+' ngày được ghi lại như sau:\n- Cửa hàng thứ nhất: $'+list(a)+'$.\n- Cửa hàng thứ hai: $'+list(b)+'$.\nTính số trung bình, phương sai, độ lệch chuẩn của số hộp bánh bán được mỗi ngày ở mỗi cửa hàng (độ lệch chuẩn làm tròn đến hàng phần trăm). Cửa hàng nào có số hộp bánh bán ra ổn định hơn?';}},'Cửa hàng thứ nhất','Cửa hàng thứ hai','hộp',function(w){return lc1(w)+' có số hộp bánh bán ra ổn định hơn';});
/* ======================================================================
   KHUNG ĐỀ
   ====================================================================== */
var MT={
 18:{mcq:[d18_1,d18_2,d18_3,d18_4,d18_5,d18_6,d18_7,d18_8,d18_9,d18_10,d18_11,d18_12],tf:[d18_tf1,d18_tf2],sa:[d18_sa1,d18_sa2,d18_sa3,d18_sa4],es:[d18_es1,d18_es2,d18_es3]},
 19:{mcq:[d19_1,d19_2,d19_3,d19_4,d19_5,d19_6,d19_7,d19_8,d19_9,d19_10,d19_11,d19_12],tf:[d19_tf1,d19_tf2],sa:[d19_sa1,d19_sa2,d19_sa3,d19_sa4],es:[d19_es1,d19_es2,d19_es3]},
 20:{mcq:[d20_1,d20_2,d20_3,d20_4,d20_5,d20_6,d20_7,d20_8,d20_9,d20_10,d20_11,d20_12],tf:[d20_tf1,d20_tf2],sa:[d20_sa1,d20_sa2,d20_sa3,d20_sa4],es:[d20_es1,d20_es2,d20_es3]},
 21:{mcq:[d21_1,d21_2,d21_3,d21_4,d21_5,d21_6,d21_7,d21_8,d21_9,d21_10,d21_11,d21_12],tf:[d21_tf1,d21_tf2],sa:[d21_sa1,d21_sa2,d21_sa3,d21_sa4],es:[d21_es1,d21_es2,d21_es3]},
 22:{mcq:[d22_1,d22_2,d22_3,d22_4,d22_5,d22_6,d22_7,d22_8,d22_9,d22_10,d22_11,d22_12],tf:[d22_tf1,d22_tf2],sa:[d22_sa1,d22_sa2,d22_sa3,d22_sa4],es:[d22_es1,d22_es2,d22_es3]},
 23:{mcq:[d23_1,d23_2,d23_3,d23_4,d23_5,d23_6,d23_7,d23_8,d23_9,d23_10,d23_11,d23_12],tf:[d23_tf1,d23_tf2],sa:[d23_sa1,d23_sa2,d23_sa3,d23_sa4],es:[d23_es1,d23_es2,d23_es3]}
};
function run(fn){for(var i=0;i<80;i++){try{var q=fn();if(q)return q;}catch(e){if(i===79)throw e;}}throw new Error('gen fail '+fn.name);}
function build(n){var B=MT[n],ex={mcq:[],tf:[],sa:[],es:[]};['mcq','tf','sa','es'].forEach(function(k){B[k].forEach(function(f){ex[k].push(run(f));});});return ex;}
var API={MT:MT,build:build,run:run,nums:[18,19,20,21,22,23],setRNG:function(f){RNG=f;}};
if(typeof module!=='undefined')module.exports=API;else window.MTGEN=API;
})();
