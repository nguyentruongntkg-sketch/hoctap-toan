/* Bộ sinh câu hỏi đổi số - Toán 11 học kì I (KNTT), dùng cho rèn luyện hằng tuần */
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
/* ================== TOÁN 11 · CHƯƠNG I, II ================== */
function piF(p,q){if(p===0)return '0';if(q<0){p=-p;q=-q;}var g=gcd(p,q);p/=g;q/=g;var s=p<0?'-':'';p=Math.abs(p);if(q===1)return s+(p===1?'':p)+'\\pi';return s+'\\frac{'+(p===1?'':p)+'\\pi}{'+q+'}';}
function sg(v){return v<0?'('+v+')':String(v);}
var PY=[[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
// góc phần tư: [khoảng, dấu sin, dấu cos]
var QD=[['\\left(0;\\,\\frac{\\pi}{2}\\right)',1,1,'I'],['\\left(\\frac{\\pi}{2};\\,\\pi\\right)',1,-1,'II'],['\\left(\\pi;\\,\\frac{3\\pi}{2}\\right)',-1,-1,'III'],['\\left(\\frac{3\\pi}{2};\\,2\\pi\\right)',-1,1,'IV']];
function trip(){var T=pick(PY),sw=RNG()<0.5;return {s:sw?T[1]:T[0],c:sw?T[0]:T[1],d:T[2]};}
// ---- Bài 1: Giá trị lượng giác của góc lượng giác ----
var DEG=[15,18,20,30,36,40,45,60,72,75,108,120,135,150,210,225,240,270,300,315,330];
function a1_rad(){var d=pick(DEG),ok=piF(d,180),w=[piF(d,90),piF(d,360),piF(180,d)].filter(function(x){return x!==ok;});var extra=[piF(d+30,180),piF(2*d,90)];while(w.length<3)w.push(extra.shift());
  return mcq(1,'NB','Góc có số đo $'+d+'^{\\circ}$ đổi sang đơn vị radian là','$'+ok+'$',w.slice(0,3).map(function(x){return '$'+x+'$';}),'Ta có $180^{\\circ}=\\pi$ rad nên $'+d+'^{\\circ}=\\frac{'+d+'\\pi}{180}='+ok+'$ rad.','Đơn vị đo góc');}
function a1_dau(){var k=R(0,3),Q=QD[k];var lab=function(s,c){return '$\\sin\\alpha'+(s>0?'>':'<')+'0$ và $\\cos\\alpha'+(c>0?'>':'<')+'0$';};
  var all=[[1,1],[1,-1],[-1,-1],[-1,1]],ok=lab(Q[1],Q[2]),w=all.filter(function(x){return !(x[0]===Q[1]&&x[1]===Q[2]);}).map(function(x){return lab(x[0],x[1]);});
  return mcq(1,'NB','Cho góc $\\alpha$ thỏa mãn $\\alpha\\in'+Q[0]+'$. Khẳng định nào sau đây đúng?',ok,w,'Điểm biểu diễn góc $\\alpha$ trên đường tròn lượng giác thuộc góc phần tư thứ '+Q[3]+' nên '+ok+'.','Dấu của giá trị lượng giác');}
function a1_cung(){for(var z=0;z<100;z++){var Rr=R(5,20),d=pick(DEG),l=Rr*d*Math.PI/180;if(l>=100)continue;
  return sa(1,'TH','Một đường tròn có bán kính $'+Rr+'$ cm. Tính độ dài cung tròn có số đo $'+d+'^{\\circ}$ trên đường tròn đó (đơn vị cm, làm tròn kết quả đến hàng phần trăm).',r2(l),
   '$'+d+'^{\\circ}='+piF(d,180)+'$ rad. Độ dài cung $l=R\\alpha='+Rr+'\\cdot'+piF(d,180)+'\\approx '+m(r2(l))+'$ (cm).','Độ dài cung tròn');}E('cung');}
function a1_tf(){var t=trip(),k=pick([1,2,3]),Q=QD[k],s=t.s*Q[1],c=t.c*Q[2],d=t.d;
  var i1=maybe('$\\cos\\alpha='+frac(c,d)+'$.','$\\cos\\alpha='+frac(-c,d)+'$.');i1.push('$\\cos^{2}\\alpha=1-\\sin^{2}\\alpha='+frac(c*c,d*d)+'$; $\\alpha$ thuộc góc phần tư thứ '+Q[3]+' nên $\\cos\\alpha'+(c>0?'>':'<')+'0$, do đó $\\cos\\alpha='+frac(c,d)+'$.');
  var i2=maybe('$\\tan\\alpha='+frac(s,c)+'$.','$\\tan\\alpha='+frac(c,s)+'$.');i2.push('$\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}='+frac(s,c)+'$.');
  var i3=maybe('$\\cos(\\pi+\\alpha)='+frac(-c,d)+'$.','$\\cos(\\pi+\\alpha)='+frac(c,d)+'$.');i3.push('$\\cos(\\pi+\\alpha)=-\\cos\\alpha='+frac(-c,d)+'$.');
  var i4=maybe('$\\sin\\left(\\frac{\\pi}{2}-\\alpha\\right)='+frac(c,d)+'$.','$\\sin\\left(\\frac{\\pi}{2}-\\alpha\\right)='+frac(s,d)+'$.');i4.push('$\\sin\\left(\\frac{\\pi}{2}-\\alpha\\right)=\\cos\\alpha='+frac(c,d)+'$.');
  return tf(1,'TH','Cho góc lượng giác $\\alpha$ thỏa mãn $\\sin\\alpha='+frac(s,d)+'$ và $\\alpha\\in'+Q[0]+'$.',[i1,i2,i3,i4],'','Giá trị lượng giác, góc có liên quan đặc biệt');}
function a1_sa2(){var t=trip(),k=pick([1,2,3]),Q=QD[k],s=t.s*Q[1],c=t.c*Q[2],d=t.d,a=R(1,4),b=R(1,4);var P=(a*s+b*c)/d;
  return sa(1,'VD','Cho $\\cos\\alpha='+frac(c,d)+'$ với $\\alpha\\in'+Q[0]+'$. Tính $P='+a+'\\sin(\\pi-\\alpha)+'+b+'\\cos(-\\alpha)$ (làm tròn kết quả đến hàng phần trăm).',r2(P),
   '$\\sin^{2}\\alpha=1-'+frac(c*c,d*d)+'='+frac(s*s,d*d)+'$, $\\alpha$ thuộc góc phần tư thứ '+Q[3]+' nên $\\sin\\alpha='+frac(s,d)+'$. $P='+a+'\\sin\\alpha+'+b+'\\cos\\alpha='+frac(a*s+b*c,d)+'\\approx '+m(r2(P))+'$.','Góc có liên quan đặc biệt');}
function a1_es(){var t=trip(),k=pick([1,2,3]),Q=QD[k],s=t.s*Q[1],c=t.c*Q[2],d=t.d,P=(2*s+c)/d;
  return ek(es(1,'TH','Cho $\\sin\\alpha='+frac(s,d)+'$ với $\\alpha\\in'+Q[0]+'$. Tính $\\cos\\alpha$, $\\tan\\alpha$ và giá trị của biểu thức $P=2\\sin(\\pi-\\alpha)-\\cos(\\pi+\\alpha)$.',
   '$\\cos^{2}\\alpha=1-\\sin^{2}\\alpha=1-'+frac(s*s,d*d)+'='+frac(c*c,d*d)+'$ ($0{,}25$ điểm).\n$\\alpha$ thuộc góc phần tư thứ '+Q[3]+' nên $\\cos\\alpha'+(c>0?'>':'<')+'0$, do đó $\\cos\\alpha='+frac(c,d)+'$ ($0{,}25$ điểm).\n$\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}='+frac(s,c)+'$ ($0{,}25$ điểm).\n$P=2\\sin\\alpha+\\cos\\alpha=2\\cdot'+(s<0?'\\left('+frac(s,d)+'\\right)':frac(s,d))+(c<0?'':'+')+frac(c,d)+'='+frac(2*s+c,d)+'$ ($0{,}25$ điểm).','Giá trị lượng giác của góc lượng giác'),
   [{l:'$\\cos\\alpha$',v:[c/d],t:0.006,st:1},{l:'$\\tan\\alpha$',v:[s/c],t:0.006,st:2},{l:'$P$',v:[P],t:0.006,st:3}]);}
// ---- Bài 2: Công thức lượng giác ----
var SP={15:['\\frac{\\sqrt{6}-\\sqrt{2}}{4}','\\frac{\\sqrt{6}+\\sqrt{2}}{4}','2-\\sqrt{3}'],75:['\\frac{\\sqrt{6}+\\sqrt{2}}{4}','\\frac{\\sqrt{6}-\\sqrt{2}}{4}','2+\\sqrt{3}'],105:['\\frac{\\sqrt{6}+\\sqrt{2}}{4}','\\frac{\\sqrt{2}-\\sqrt{6}}{4}','-2-\\sqrt{3}'],165:['\\frac{\\sqrt{6}-\\sqrt{2}}{4}','-\\frac{\\sqrt{6}+\\sqrt{2}}{4}','\\sqrt{3}-2']};
var SPH={15:'45^{\\circ}-30^{\\circ}',75:'45^{\\circ}+30^{\\circ}',105:'60^{\\circ}+45^{\\circ}',165:'120^{\\circ}+45^{\\circ}'};
function a2_cong(){var a=pick([15,75,105,165]),f=R(0,2),nm=['\\sin','\\cos','\\tan'][f],ok=SP[a][f],pool=[];[15,75,105,165].forEach(function(b){SP[b].forEach(function(v){if(pool.indexOf(v)<0&&v!==ok)pool.push(v);});});
  return mcq(2,'TH','Giá trị của $'+nm+' '+a+'^{\\circ}$ bằng','$'+ok+'$',shuf(pool).slice(0,3).map(function(v){return '$'+v+'$';}),'Áp dụng công thức cộng với $'+a+'^{\\circ}='+SPH[a]+'$, ta được $'+nm+' '+a+'^{\\circ}='+ok+'$.','Công thức cộng');}
function a2_tf(){var t=trip(),s=t.s,c=t.c,d=t.d;
  var i1=maybe('$\\sin 2a='+frac(2*s*c,d*d)+'$.','$\\sin 2a='+frac(s*c,d*d)+'$.');i1.push('$\\cos a='+frac(c,d)+'$ (vì $0<a<\\frac{\\pi}{2}$), $\\sin 2a=2\\sin a\\cos a='+frac(2*s*c,d*d)+'$.');
  var i2=maybe('$\\cos 2a='+frac(c*c-s*s,d*d)+'$.','$\\cos 2a='+frac(s*s-c*c,d*d)+'$.');i2.push('$\\cos 2a=1-2\\sin^{2}a=1-'+frac(2*s*s,d*d)+'='+frac(c*c-s*s,d*d)+'$.');
  var i3=maybe('$\\tan 2a='+frac(2*s*c,c*c-s*s)+'$.','$\\tan 2a='+frac(2*s*c,s*s-c*c)+'$.');i3.push('$\\tan 2a=\\frac{\\sin 2a}{\\cos 2a}='+frac(2*s*c,c*c-s*s)+'$.');
  var i4=maybe('$\\sin^{2}\\frac{a}{2}='+frac(d-c,2*d)+'$.','$\\sin^{2}\\frac{a}{2}='+frac(d+c,2*d)+'$.');i4.push('$\\sin^{2}\\frac{a}{2}=\\frac{1-\\cos a}{2}='+frac(d-c,2*d)+'$.');
  return tf(2,'TH','Cho $\\sin a='+frac(s,d)+'$ với $0<a<\\frac{\\pi}{2}$.',[i1,i2,i3,i4],'','Công thức nhân đôi, hạ bậc');}
function a2_sa(){for(var z=0;z<100;z++){var t=nz(-5,5);if(Math.abs(t)===1)continue;var md=R(0,2),v,ex,sol;
  if(md===0){v=2*t/(1-t*t);ex='\\tan 2a';sol='$\\tan 2a=\\frac{2\\tan a}{1-\\tan^{2}a}=\\frac{'+(2*t)+'}{'+(1-t*t)+'}';}
  else if(md===1){v=(1-t*t)/(1+t*t);ex='\\cos 2a';sol='$\\cos 2a=\\frac{1-\\tan^{2}a}{1+\\tan^{2}a}=\\frac{'+(1-t*t)+'}{'+(1+t*t)+'}';}
  else{v=(t+1)/(1-t);ex='\\tan\\left(a+\\frac{\\pi}{4}\\right)';sol='$\\tan\\left(a+\\frac{\\pi}{4}\\right)=\\frac{\\tan a+1}{1-\\tan a}=\\frac{'+(t+1)+'}{'+(1-t)+'}';}
  var ex2=Math.abs(v*100-Math.round(v*100))<1e-9;
  return sa(2,'VD','Cho $\\tan a='+t+'$. Tính $'+ex+'$'+(ex2?'.':' (làm tròn kết quả đến hàng phần trăm).'),r2(v),sol+(ex2?'=':'\\approx ')+m(r2(v))+'$.','Công thức lượng giác');}E('a2sa');}
function a2_es(){var t=trip(),s=t.s,c=t.c,d=t.d;var cs=(c*0.5-s*Math.sqrt(3)/2)/d;
  return ek(es(2,'VD','Cho $\\cos a='+frac(c,d)+'$ với $0<a<\\frac{\\pi}{2}$. Tính $\\sin a$, $\\sin 2a$, $\\cos 2a$ và $\\cos\\left(a+\\frac{\\pi}{3}\\right)$ (giá trị cuối làm tròn đến hàng phần trăm).',
   'Vì $0<a<\\frac{\\pi}{2}$ nên $\\sin a>0$, $\\sin a=\\sqrt{1-'+frac(c*c,d*d)+'}='+frac(s,d)+'$ ($0{,}25$ điểm).\n$\\sin 2a=2\\sin a\\cos a='+frac(2*s*c,d*d)+'$ ($0{,}25$ điểm).\n$\\cos 2a=2\\cos^{2}a-1='+frac(c*c-s*s,d*d)+'$ ($0{,}25$ điểm).\n$\\cos\\left(a+\\frac{\\pi}{3}\\right)=\\cos a\\cos\\frac{\\pi}{3}-\\sin a\\sin\\frac{\\pi}{3}='+frac(c,2*d)+'-\\frac{'+s+'\\sqrt{3}}{'+(2*d)+'}\\approx '+m(r2(cs))+'$ ($0{,}25$ điểm).','Công thức cộng, nhân đôi'),
   [{l:'$\\sin 2a$',v:[2*s*c/(d*d)],t:0.006,st:1},{l:'$\\cos 2a$',v:[(c*c-s*s)/(d*d)],t:0.006,st:2},{l:'$\\cos\\left(a+\\frac{\\pi}{3}\\right)$',v:[cs],t:0.006,st:3}]);}
function a2_bien(){var P=pick([[75,15,'\\cos','+'],[75,15,'\\sin','+'],[105,15,'\\cos','-'],[75,15,'\\sin','-']]);
  var res={'\\cos+':'\\frac{\\sqrt{6}}{2}','\\sin+':'\\frac{\\sqrt{6}}{2}','\\cos-':'-\\frac{\\sqrt{2}}{2}','\\sin-':'\\frac{\\sqrt{2}}{2}'}[P[2]+P[3]];
  var sol={'\\cos+':'2\\cos 45^{\\circ}\\cos 30^{\\circ}','\\sin+':'2\\sin 45^{\\circ}\\cos 30^{\\circ}','\\cos-':'-2\\sin 60^{\\circ}\\sin 45^{\\circ}','\\sin-':'2\\cos 45^{\\circ}\\sin 30^{\\circ}'}[P[2]+P[3]];
  var pool=['\\frac{\\sqrt{6}}{2}','\\frac{\\sqrt{2}}{2}','-\\frac{\\sqrt{2}}{2}','\\frac{\\sqrt{3}}{2}','\\frac{\\sqrt{6}}{4}','-\\frac{\\sqrt{6}}{2}'].filter(function(x){return x!==res;});
  return mcq(2,'TH','Giá trị của biểu thức $'+P[2]+' '+P[0]+'^{\\circ}'+P[3]+P[2]+' '+P[1]+'^{\\circ}$ bằng','$'+res+'$',shuf(pool).slice(0,3).map(function(x){return '$'+x+'$';}),'Công thức biến đổi tổng thành tích: $'+P[2]+' '+P[0]+'^{\\circ}'+P[3]+P[2]+' '+P[1]+'^{\\circ}='+sol+'='+res+'$.','Biến đổi tổng thành tích');}
// ---- Bài 3: Hàm số lượng giác ----
function a3_chuki(){var k=R(2,6),f=pick(['\\sin','\\cos','\\tan']),T=f==='\\tan'?piF(1,k):piF(2,k),w=[f==='\\tan'?piF(2,k):piF(1,k),piF(k,1),piF(2*k,1)].filter(function(x){return x!==T;});
  return mcq(3,'NB','Chu kì tuần hoàn của hàm số $y='+f+' '+k+'x$ là','$'+T+'$',w.slice(0,3).map(function(x){return '$'+x+'$';}),'Hàm số $y='+f+' kx$ tuần hoàn với chu kì $'+(f==='\\tan'?'\\frac{\\pi}{|k|}':'\\frac{2\\pi}{|k|}')+'='+T+'$.','Chu kì của hàm số lượng giác');}
function a3_txd(){var C=pick([['\\tan x','x\\ne\\frac{\\pi}{2}+k\\pi'],['\\cot x','x\\ne k\\pi'],['\\frac{1}{\\sin x}','x\\ne k\\pi'],['\\frac{1}{\\cos x-1}','x\\ne k2\\pi'],['\\frac{1}{\\sin x-1}','x\\ne\\frac{\\pi}{2}+k2\\pi'],['\\frac{1}{\\cos x}','x\\ne\\frac{\\pi}{2}+k\\pi']]);
  var all=['x\\ne\\frac{\\pi}{2}+k\\pi','x\\ne k\\pi','x\\ne k2\\pi','x\\ne\\frac{\\pi}{2}+k2\\pi'].filter(function(x){return x!==C[1];});
  return mcq(3,'NB','Tập xác định của hàm số $y='+C[0]+'$ là $D=\\{x\\in\\mathbb{R}\\mid\\ldots\\}$ với điều kiện ($k\\in\\mathbb{Z}$)','$'+C[1]+'$',all.map(function(x){return '$'+x+'$';}),'Hàm số xác định khi $'+C[1]+'$, $k\\in\\mathbb{Z}$.','Tập xác định');}
function a3_tf(){var a=R(-3,3),b=nz(-4,4),k=R(2,5),f=pick(['\\sin','\\cos']),mx=a+Math.abs(b),mn=a-Math.abs(b);
  var y='y='+(a===0?'':a)+(b<0?'-':(a===0?'':'+'))+(Math.abs(b)===1?'':Math.abs(b))+f+' '+k+'x';
  var i1=maybe('Giá trị lớn nhất của hàm số là $'+mx+'$.','Giá trị lớn nhất của hàm số là $'+(mx+1)+'$.');i1.push('$-1\\le '+f+' '+k+'x\\le 1$ nên $'+mn+'\\le y\\le '+mx+'$.');
  var i2=maybe('Hàm số tuần hoàn với chu kì $'+piF(2,k)+'$.','Hàm số tuần hoàn với chu kì $'+piF(1,k)+'$.');i2.push('Chu kì $T=\\frac{2\\pi}{'+k+'}='+piF(2,k)+'$.');
  var i3=maybe('Tập giá trị của hàm số là $['+mn+';\\,'+mx+']$.','Tập giá trị của hàm số là $['+(mn===-1&&mx===1?mn-1:-1)+';\\,1]$.');i3.push('Từ $-1\\le '+f+' '+k+'x\\le 1$ suy ra tập giá trị $['+mn+';\\,'+mx+']$.');
  var par=f==='\\cos'?'chẵn':(a===0?'lẻ':'không chẵn, không lẻ');var cl=RNG()<0.5?'chẵn':'lẻ';
  var i4=['Hàm số đã cho là hàm số '+cl+'.',par===cl,f==='\\cos'?'$\\cos(-'+k+'x)=\\cos '+k+'x$ nên hàm số là hàm số chẵn.':(a===0?'$\\sin(-'+k+'x)=-\\sin '+k+'x$ nên hàm số là hàm số lẻ.':'$y(-x)='+(a)+(b<0?'+':'-')+(Math.abs(b)===1?'':Math.abs(b))+'\\sin '+k+'x$ khác $y(x)$ và $-y(x)$ nên hàm số không chẵn, không lẻ.')];
  return tf(3,'TH','Cho hàm số $'+y+'$.',[i1,i2,i3,i4],'','Hàm số lượng giác');}
function a3_sa(){var a=R(-3,4),b=nz(-5,5),md=R(0,1);
  if(md===0)return sa(3,'TH','Tập giá trị của hàm số $y='+(a===0?'':a)+(b<0?'-':(a===0?'':'+'))+(Math.abs(b)===1?'':Math.abs(b))+'\\cos x$ có bao nhiêu số nguyên?',2*Math.abs(b)+1,'Tập giá trị là $['+(a-Math.abs(b))+';\\,'+(a+Math.abs(b))+']$, có $'+(2*Math.abs(b)+1)+'$ số nguyên.','Tập giá trị');
  var c=R(1,5);return sa(3,'VD','Tìm giá trị lớn nhất của hàm số $y='+a+(c===1?'+':'+'+c)+'\\sin^{2}x$.'.replace('y=0+','y='),a+c,'$0\\le\\sin^{2}x\\le 1$ nên $y\\le '+a+'+'+c+'='+(a+c)+'$, dấu bằng khi $\\sin^{2}x=1$.','Giá trị lớn nhất');}
function a3_es(){var a=R(-3,3),b=nz(-4,4),k=R(2,4),mx=a+Math.abs(b),mn=a-Math.abs(b);var y=(a===0?'':a)+(b<0?'-':(a===0?'':'+'))+(Math.abs(b)===1?'':Math.abs(b))+'\\cos '+k+'x';
  var xm=b>0?'x=\\frac{k2\\pi}{'+k+'}':'x=\\frac{\\pi+k2\\pi}{'+k+'}';
  return ek(es(3,'TH','Cho hàm số $y='+y+'$.\na) Tìm chu kì tuần hoàn và xét tính chẵn, lẻ của hàm số.\nb) Tìm giá trị lớn nhất, giá trị nhỏ nhất của hàm số.',
   'a) Chu kì $T=\\frac{2\\pi}{'+k+'}='+piF(2,k)+'$ ($0{,}25$ điểm).\nTập xác định $\\mathbb{R}$ đối xứng; $y(-x)='+y.replace('\\cos '+k+'x','\\cos(-'+k+'x)')+'='+y+'=y(x)$ vì $\\cos(-'+k+'x)=\\cos '+k+'x$, nên hàm số chẵn ($0{,}25$ điểm).\nb) $-1\\le\\cos '+k+'x\\le 1$ nên $'+mn+'\\le y\\le '+mx+'$ ($0{,}25$ điểm).\nGiá trị lớn nhất là $'+mx+'$ khi $\\cos '+k+'x='+(b>0?1:-1)+'$; giá trị nhỏ nhất là $'+mn+'$ khi $\\cos '+k+'x='+(b>0?-1:1)+'$ ($0{,}25$ điểm).','Hàm số lượng giác'),
   [{l:'Giá trị lớn nhất; giá trị nhỏ nhất',v:[mx,mn],st:3}]);}

// ---- Bài 4: Phương trình lượng giác cơ bản ----
var PV={'\\sin':{6:['\\frac{1}{2}','2\\sin x-1=0'],4:['\\frac{\\sqrt{2}}{2}','2\\sin x-\\sqrt{2}=0'],3:['\\frac{\\sqrt{3}}{2}','2\\sin x-\\sqrt{3}=0']},
 '\\cos':{6:['\\frac{\\sqrt{3}}{2}','2\\cos x-\\sqrt{3}=0'],4:['\\frac{\\sqrt{2}}{2}','2\\cos x-\\sqrt{2}=0'],3:['\\frac{1}{2}','2\\cos x-1=0']},
 '\\tan':{6:['\\frac{\\sqrt{3}}{3}','\\sqrt{3}\\tan x-1=0'],4:['1','\\tan x-1=0'],3:['\\sqrt{3}','\\tan x-\\sqrt{3}=0']}};
function peq(){var f=pick(['\\sin','\\cos','\\tan']),q=pick([6,4,3]),neg=RNG()<0.4,v=PV[f][q][0],eq=PV[f][q][1];
  var a; // nghiệm gốc theo đơn vị pi: [p,q]
  if(f==='\\sin')a=neg?[-1,q]:[1,q];else if(f==='\\cos')a=neg?[q-1,q]:[1,q];else a=neg?[-1,q]:[1,q];
  if(neg){v='-'+v;eq=eq.replace(/-([^=]*)=0$/,'+$1=0');}
  var fams=f==='\\sin'?[[a[0],a[1],2],[a[1]-a[0],a[1],2]]:f==='\\cos'?[[a[0],a[1],2],[-a[0],a[1],2]]:[[a[0],a[1],1]];
  var txt=f==='\\sin'?'x='+piF(a[0],a[1])+'+k2\\pi,\\ x='+piF(a[1]-a[0],a[1])+'+k2\\pi':f==='\\cos'?'x=\\pm'+piF(a[0],a[1])+'+k2\\pi':'x='+piF(a[0],a[1])+'+k\\pi';
  function sols(L,U){var r=[];fams.forEach(function(F){for(var k=-30;k<=30;k++){var x=F[0]/F[1]+k*F[2];if(x>=L-1e-9&&x<=U+1e-9&&!r.some(function(y){return Math.abs(y-x)<1e-9;}))r.push(x);}});return r.sort(function(x,y){return x-y;});}
  return {f:f,v:v,eq:eq,a:a,txt:txt,sols:sols,fams:fams};}
function pf(x){for(var q=1;q<=12;q++){var p=Math.round(x*q);if(Math.abs(p/q-x)<1e-9)return piF(p,q);}return m(x)+'\\pi';}
function a4_mcq(){var P=peq(),w=[];var a=P.a;
  var alt=[P.f==='\\sin'?'x=\\pm'+piF(a[0],a[1])+'+k2\\pi':'x='+piF(a[0],a[1])+'+k2\\pi,\\ x='+piF(a[1]-a[0],a[1])+'+k2\\pi','x='+piF(a[0],a[1])+'+k\\pi','x='+piF(a[0],a[1])+'+k2\\pi','x=\\pm'+piF(a[0],a[1])+'+k\\pi'];
  alt.forEach(function(t){if(t!==P.txt&&w.indexOf(t)<0)w.push(t);});
  return mcq(4,'NB','Nghiệm của phương trình $'+P.f+' x='+P.v+'$ là ($k\\in\\mathbb{Z}$)','$'+P.txt+'$',w.slice(0,3).map(function(t){return '$'+t+'$';}),'$'+P.f+' x='+P.v+'='+P.f+'\\left('+piF(a[0],a[1])+'\\right)\\Leftrightarrow '+P.txt+'$, $k\\in\\mathbb{Z}$.','Phương trình lượng giác cơ bản');}
function a4_tf(){var P=peq(),S2=P.sols(0,2),neg=P.sols(-20,-1e-7),mxn=neg[neg.length-1],N=S2.length;
  var i1=maybe('Phương trình tương đương với $'+P.f+' x='+P.v+'$.','Phương trình tương đương với $'+P.f+' x='+(P.v[0]==='-'?P.v.slice(1):'-'+P.v)+'$.');i1.push('Chuyển vế, chia hai vế cho hệ số của $'+P.f+' x$.');
  var w=P.f==='\\tan'?'x='+piF(P.a[0],P.a[1])+'+k2\\pi':P.f==='\\cos'?'x='+piF(P.a[0],P.a[1])+'+k\\pi':'x=\\pm'+piF(P.a[0],P.a[1])+'+k2\\pi';
  var i2=maybe('Nghiệm của phương trình là $'+P.txt+'$, $k\\in\\mathbb{Z}$.','Nghiệm của phương trình là $'+w+'$, $k\\in\\mathbb{Z}$.');i2.push('$'+P.f+' x='+P.v+'='+P.f+'\\left('+piF(P.a[0],P.a[1])+'\\right)\\Leftrightarrow '+P.txt+'$.');
  var i3=maybe('Phương trình có đúng $'+N+'$ nghiệm thuộc đoạn $[0;\\,2\\pi]$.','Phương trình có đúng $'+(N+1)+'$ nghiệm thuộc đoạn $[0;\\,2\\pi]$.');i3.push('Các nghiệm thuộc $[0;\\,2\\pi]$ là $'+S2.map(pf).join(';\\ ')+'$.');
  var other=neg[neg.length-2];var i4=maybe('Nghiệm âm lớn nhất của phương trình là $x='+pf(mxn)+'$.','Nghiệm âm lớn nhất của phương trình là $x='+pf(other)+'$.');i4.push('Các nghiệm âm lớn nhất lần lượt là $'+pf(mxn)+'$, $'+pf(other)+'$, … nên nghiệm âm lớn nhất là $'+pf(mxn)+'$.');
  return tf(4,'TH','Cho phương trình $'+P.eq+'$.',[i1,i2,i3,i4],'','Phương trình lượng giác cơ bản');}
function a4_sa(){var P=peq(),M=R(2,5),L=RNG()<0.5?0:-1,S=P.sols(L,M);
  return sa(4,'VD','Phương trình $'+P.eq+'$ có bao nhiêu nghiệm thuộc đoạn $['+(L===0?'0':'-\\pi')+';\\,'+M+'\\pi]$?',S.length,
   'Phương trình $\\Leftrightarrow '+P.f+' x='+P.v+'\\Leftrightarrow '+P.txt+'$. Các nghiệm thuộc đoạn đã cho: $'+S.map(pf).join(';\\ ')+'$, có $'+S.length+'$ nghiệm.','Số nghiệm trên một đoạn');}
function a4_es(){var P=peq(),M=R(2,4),S=P.sols(0,M).filter(function(x){return x>1e-9&&x<M-1e-9;});
  return ek(es(4,'VD','Giải phương trình $'+P.eq+'$ và tìm các nghiệm của phương trình thuộc khoảng $(0;\\,'+M+'\\pi)$.',
   'Phương trình $\\Leftrightarrow '+P.f+' x='+P.v+'$ ($0{,}25$ điểm).\n$\\Leftrightarrow '+P.f+' x='+P.f+'\\left('+piF(P.a[0],P.a[1])+'\\right)\\Leftrightarrow '+P.txt+'$, $k\\in\\mathbb{Z}$ ($0{,}25$ điểm).\nXét $0<x<'+M+'\\pi$ với từng họ nghiệm, chọn các giá trị nguyên của $k$ thích hợp ($0{,}25$ điểm).\nCác nghiệm thuộc $(0;\\,'+M+'\\pi)$ là $'+S.map(pf).join(';\\ ')+'$, có $'+S.length+'$ nghiệm ($0{,}25$ điểm).','Phương trình lượng giác cơ bản'),
   [{l:'Số nghiệm thuộc khoảng $(0;\\,'+M+'\\pi)$',v:[S.length],st:3}]);}
// ---- Bài 5: Dãy số ----
function un(a,b,c){return '\\dfrac{'+lin(a,0,b,'n')+'}{n+'+c+'}';}
function a5_mcq(){var a=nz(-4,5),b=nz(-5,6),c=R(1,4),k=R(2,8),ok=frac(a*k+b,k+c),w=[frac(a*k+b,k),frac(a*(k+1)+b,k+1+c),frac(a*k-b,k+c),frac(a+b,1+c)].filter(function(x,i,A){return x!==ok&&A.indexOf(x)===i;});
  return mcq(5,'NB','Cho dãy số $(u_n)$ với $u_n='+un(a,b,c)+'$. Số hạng $u_{'+k+'}$ bằng','$'+ok+'$',w.slice(0,3).map(function(x){return '$'+x+'$';}),'$u_{'+k+'}=\\frac{'+a+'\\cdot'+k+(b<0?'':'+')+b+'}{'+k+'+'+c+'}='+ok+'$.','Số hạng của dãy số');}
function a5_tf(){for(var z=0;z<100;z++){var a=nz(-3,4),b=nz(-6,6),c=R(1,4),D=a*c-b;if(D===0)continue;var k=R(2,9),inc=D>0;
  var i1=maybe('$u_1='+frac(a+b,1+c)+'$.','$u_1='+frac(a+b,c)+'$.');i1.push('$u_1=\\frac{'+a+(b<0?'':'+')+b+'}{1+'+c+'}='+frac(a+b,1+c)+'$.');
  var i2=maybe('Dãy số $(u_n)$ là dãy số '+(inc?'tăng':'giảm')+'.','Dãy số $(u_n)$ là dãy số '+(inc?'giảm':'tăng')+'.');i2.push('$u_{n+1}-u_n=\\frac{'+D+'}{(n+'+(c+1)+')(n+'+c+')}'+(inc?'>0':'<0')+'$ với mọi $n\\ge 1$.');
  var tv=frac(a*k+b,k+c),fv=frac(a*k+b+1,k+c);var i3=maybe('$'+tv+'$ là một số hạng của dãy số.','$u_{'+k+'}='+fv+'$.');i3.push('$u_{'+k+'}=\\frac{'+(a*k+b)+'}{'+(k+c)+'}='+tv+'$.');
  var i4=['$u_n<'+a+'$ với mọi $n\\in\\mathbb{N}^*$.',inc,'$u_n='+a+(b-a*c<0?'-':'+')+'\\frac{'+Math.abs(b-a*c)+'}{n+'+c+'}$ nên $u_n'+(inc?'<':'>')+a+'$ với mọi $n$.'];
  return tf(5,'TH','Cho dãy số $(u_n)$ với $u_n='+un(a,b,c)+'$.',[i1,i2,i3,i4],'','Dãy số tăng, giảm, bị chặn');}E('a5tf');}
function a5_sa(){for(var z=0;z<100;z++){var p=R(-3,5),a=nz(-3,3),b=nz(-5,5),u=[p];for(var i=1;i<5;i++)u.push(a*u[i-1]+b);if(Math.abs(u[4])>9999||u[4]===u[3])continue;
  return sa(5,'TH','Cho dãy số $(u_n)$ xác định bởi $u_1='+p+'$ và $u_{n+1}='+lin(a,0,b,'u_n')+'$ với mọi $n\\ge 1$. Tìm $u_5$.',u[4],
   '$u_2='+u[1]+'$, $u_3='+u[2]+'$, $u_4='+u[3]+'$, $u_5='+u[4]+'$.','Dãy số cho bởi hệ thức truy hồi');}E('a5sa');}
function a5_es(){for(var z=0;z<100;z++){var a=nz(-3,4),b=nz(-6,6),c=R(1,3),D=a*c-b;if(D===0)continue;var inc=D>0,u=[1,2,3].map(function(n){return (a*n+b)/(n+c);});
  return ek(es(5,'TH','Cho dãy số $(u_n)$ với $u_n='+un(a,b,c)+'$.\na) Tính $u_1$, $u_2$, $u_3$.\nb) Xét tính tăng, giảm và tính bị chặn của dãy số.',
   'a) $u_1='+frac(a+b,1+c)+'$, $u_2='+frac(2*a+b,2+c)+'$, $u_3='+frac(3*a+b,3+c)+'$ ($0{,}25$ điểm).\nb) $u_{n+1}-u_n=\\frac{'+lin(a,0,a+b,'n')+'}{n+'+(c+1)+'}-\\frac{'+lin(a,0,b,'n')+'}{n+'+c+'}=\\frac{'+D+'}{(n+'+(c+1)+')(n+'+c+')}$ ($0{,}25$ điểm).\nVì $(n+'+(c+1)+')(n+'+c+')>0$ nên $u_{n+1}-u_n'+(inc?'>':'<')+'0$, dãy số '+(inc?'tăng':'giảm')+' ($0{,}25$ điểm).\n$u_n='+a+(b-a*c<0?'-':'+')+'\\frac{'+Math.abs(b-a*c)+'}{n+'+c+'}$ nên $u_1'+(inc?'\\le':'\\ge')+' u_n'+(inc?'<':'>')+a+'$: dãy số bị chặn ($0{,}25$ điểm).','Dãy số'),
   [{l:'$u_1$; $u_2$; $u_3$',v:u,t:0.006,st:0}]);}E('a5es');}
// ---- Bài 6: Cấp số cộng ----
function a6_mcq(){var u1=R(-10,10),d=nz(-5,6),k=R(8,30),ok=u1+(k-1)*d,w=[u1+k*d,u1+(k-2)*d,u1*(k-1)+d].filter(function(x,i,A){return x!==ok&&A.indexOf(x)===i;});while(w.length<3)w.push(ok+w.length+7);
  return mcq(6,'NB','Cho cấp số cộng $(u_n)$ có $u_1='+u1+'$ và công sai $d='+d+'$. Số hạng $u_{'+k+'}$ bằng','$'+ok+'$',w.slice(0,3).map(function(x){return '$'+x+'$';}),'$u_{'+k+'}=u_1+'+(k-1)+'d='+u1+(d<0?'':'+')+(k-1)*d+'='+ok+'$.','Số hạng tổng quát của cấp số cộng');}
function a6_tf(){var u1=R(-9,9),d=nz(-4,5),k=R(10,25),n=R(10,20),uk=u1+(k-1)*d,S=n*(2*u1+(n-1)*d)/2,m0=R(5,40),v=u1+(m0-1)*d;
  var i1=maybe('$u_n='+lin(d,0,u1-d,'n')+'$.','$u_n='+lin(d,0,u1,'n')+'$.');i1.push('$u_n=u_1+(n-1)d='+u1+(d<0?'':'+')+'('+'n-1)\\cdot'+sg(d)+'='+lin(d,0,u1-d,'n')+'$.');
  var i2=maybe('$u_{'+k+'}='+uk+'$.','$u_{'+k+'}='+(uk+d)+'$.');i2.push('$u_{'+k+'}='+u1+(d<0?'':'+')+(k-1)+'\\cdot'+sg(d)+'='+uk+'$.');
  var i3=maybe('Tổng $'+n+'$ số hạng đầu là $S_{'+n+'}='+S+'$.','Tổng $'+n+'$ số hạng đầu là $S_{'+n+'}='+(S+n*d/2*2)+'$.');i3.push('$S_{'+n+'}=\\frac{'+n+'[2u_1+'+(n-1)+'d]}{2}='+S+'$.');
  var i4=maybe('Số $'+v+'$ là số hạng thứ $'+m0+'$ của cấp số cộng.','Số $'+v+'$ là số hạng thứ $'+(m0+1)+'$ của cấp số cộng.');i4.push('$u_n='+v+'\\Leftrightarrow '+lin(d,0,u1-d,'n')+'='+v+'\\Leftrightarrow n='+m0+'$.');
  return tf(6,'TH','Cho cấp số cộng $(u_n)$ có $u_1='+u1+'$ và công sai $d='+d+'$.',[i1,i2,i3,i4],'','Cấp số cộng');}
function a6_sa(){var a=R(12,25),d=R(1,4),n=R(10,25),S=n*(2*a+(n-1)*d)/2;if(S>9999)E('lon');
  var c=pick([['Một hội trường','hàng ghế','ghế'],['Một sân vận động mini','dãy ghế','chỗ ngồi'],['Một vườn ươm','luống cây','cây giống']]);
  return sa(6,'VD',c[0]+' có $'+n+'$ '+c[1]+'. '+c[1].charAt(0).toUpperCase()+c[1].slice(1)+' thứ nhất có $'+a+'$ '+c[2]+', mỗi '+c[1]+' sau nhiều hơn '+c[1]+' liền trước $'+d+'$ '+c[2]+'. Hỏi tổng cộng có bao nhiêu '+c[2]+'?',S,
   'Số '+c[2]+' ở các '+c[1]+' lập thành cấp số cộng có $u_1='+a+'$, $d='+d+'$. Tổng $S_{'+n+'}=\\frac{'+n+'(2\\cdot'+a+'+'+(n-1)+'\\cdot'+d+')}{2}='+S+'$.','Cấp số cộng trong thực tế');}
function a6_es(){var u1=R(-8,10),d=nz(-4,5),p=R(2,5),q=R(6,10),r=R(3,12),A=2*u1+(p+q-2)*d,B=u1+(r-1)*d,n=R(10,20),S=n*(2*u1+(n-1)*d)/2;if(r===p||r===q||2*(r-1)===p+q-2)E('trung');
  return ek(es(6,'VD','Cho cấp số cộng $(u_n)$ thỏa mãn $u_{'+p+'}+u_{'+q+'}='+A+'$ và $u_{'+r+'}='+B+'$. Tìm số hạng đầu $u_1$, công sai $d$ và tính tổng $S_{'+n+'}$ của $'+n+'$ số hạng đầu.',
   'Ta có $\\begin{cases}2u_1+'+(p+q-2)+'d='+A+'\\\\ u_1+'+(r-1)+'d='+B+'\\end{cases}$ ($0{,}25$ điểm).\nGiải hệ được $u_1='+u1+'$, $d='+d+'$ ($0{,}25$ điểm).\n$S_{'+n+'}=\\frac{'+n+'}{2}[2u_1+'+(n-1)+'d]$ ($0{,}25$ điểm).\n$S_{'+n+'}=\\frac{'+n+'}{2}[2\\cdot'+sg(u1)+'+'+(n-1)+'\\cdot'+sg(d)+']='+S+'$ ($0{,}25$ điểm).','Cấp số cộng'),
   [{l:'$u_1$; $d$',v:[u1,d],st:1},{l:'$S_{'+n+'}$',v:[S],st:3}]);}
// ---- Bài 7: Cấp số nhân ----
function a7_mcq(){var u1=nz(-4,4),q=pick([-3,-2,2,3]),k=R(4,7),ok=u1*Math.pow(q,k-1),w=[u1*Math.pow(q,k),u1*Math.pow(q,k-2),u1*q*(k-1),-ok].filter(function(x,i,A){return x!==ok&&A.indexOf(x)===i;});
  return mcq(7,'NB','Cho cấp số nhân $(u_n)$ có $u_1='+u1+'$ và công bội $q='+q+'$. Số hạng $u_{'+k+'}$ bằng','$'+ok+'$',w.slice(0,3).map(function(x){return '$'+x+'$';}),'$u_{'+k+'}=u_1q^{'+(k-1)+'}='+u1+'\\cdot'+sg(q)+'^{'+(k-1)+'}='+ok+'$.','Số hạng tổng quát của cấp số nhân');}
function a7_tf(){var u1=nz(-3,5),q=pick([-3,-2,2,3]),k=R(4,6),n=R(4,7),uk=u1*Math.pow(q,k-1),S=u1*(Math.pow(q,n)-1)/(q-1),inc=u1>0&&q>1||u1<0&&q>1;
  var i1=maybe('$u_n='+u1+'\\cdot'+sg(q)+'^{n-1}$.','$u_n='+u1+'\\cdot'+sg(q)+'^{n}$.');i1.push('$u_n=u_1q^{n-1}='+u1+'\\cdot'+sg(q)+'^{n-1}$.');
  var i2=maybe('$u_{'+k+'}='+uk+'$.','$u_{'+k+'}='+(uk*q)+'$.');i2.push('$u_{'+k+'}='+u1+'\\cdot'+sg(q)+'^{'+(k-1)+'}='+uk+'$.');
  var i3=maybe('$S_{'+n+'}='+S+'$.','$S_{'+n+'}='+(S+u1)+'$.');i3.push('$S_{'+n+'}=\\frac{u_1(1-q^{'+n+'})}{1-q}=\\frac{'+u1+'(1-'+sg(q)+'^{'+n+'})}{1-'+sg(q)+'}='+S+'$.');
  var mono=q>1?(u1>0?'tăng':'giảm'):'không tăng, không giảm';var cl=RNG()<0.5?'tăng':'giảm';
  var i4=['Cấp số nhân đã cho là dãy số '+cl+'.',mono===cl,q<0?'Công bội âm nên các số hạng đổi dấu liên tiếp, dãy không tăng, không giảm.':'$u_{n+1}-u_n=u_n(q-1)$ cùng dấu với $u_1='+u1+'$ nên dãy '+mono+'.'];
  return tf(7,'TH','Cho cấp số nhân $(u_n)$ có $u_1='+u1+'$ và công bội $q='+q+'$.',[i1,i2,i3,i4],'','Cấp số nhân');}
function a7_sa(){var u1=R(1,5),q=pick([2,3]),n=R(4,q===2?9:6),S=u1*(Math.pow(q,n)-1)/(q-1);if(S>9999)E('lon');
  var c=pick([['Một tin nhắn được chia sẻ: ngày đầu có $'+u1+'$ người nhận, mỗi ngày sau số người nhận mới gấp $'+q+'$ lần ngày trước.','người nhận tin sau $'+n+'$ ngày'],['Một bạn tiết kiệm: tuần đầu bỏ ống $'+u1+'$ nghìn đồng, mỗi tuần sau bỏ gấp $'+q+'$ lần tuần trước.','nghìn đồng tiết kiệm được sau $'+n+'$ tuần']]);
  return sa(7,'VD',c[0]+' Hỏi tổng cộng có bao nhiêu '+c[1]+'?',S,'Các số lập thành cấp số nhân $u_1='+u1+'$, $q='+q+'$. $S_{'+n+'}=\\frac{'+u1+'('+q+'^{'+n+'}-1)}{'+q+'-1}='+S+'$.','Cấp số nhân trong thực tế');}
function a7_es(){var u1=nz(-4,4),q=pick([-3,-2,2,3]),n=R(5,7),A=u1*q,B=u1*Math.pow(q,4),S=u1*(Math.pow(q,n)-1)/(q-1);
  return ek(es(7,'VD','Cho cấp số nhân $(u_n)$ có $u_2='+A+'$ và $u_5='+B+'$. Tìm số hạng đầu $u_1$, công bội $q$ và tính tổng $S_{'+n+'}$.',
   '$u_5=u_2q^{3}\\Rightarrow q^{3}=\\frac{'+B+'}{'+A+'}='+Math.pow(q,3)+'$ ($0{,}25$ điểm).\n$q='+q+'$, $u_1=\\frac{u_2}{q}='+u1+'$ ($0{,}25$ điểm).\n$S_{'+n+'}=\\frac{u_1(1-q^{'+n+'})}{1-q}$ ($0{,}25$ điểm).\n$S_{'+n+'}=\\frac{'+u1+'(1-'+sg(q)+'^{'+n+'})}{1-'+sg(q)+'}='+S+'$ ($0{,}25$ điểm).','Cấp số nhân'),
   [{l:'$u_1$; $q$',v:[u1,q],st:1},{l:'$S_{'+n+'}$',v:[S],st:3}]);}

/* ================== TOÁN 11 · CHƯƠNG III: MẪU SỐ LIỆU GHÉP NHÓM ================== */
var GCTX=[['Thời gian (phút) đi từ nhà đến trường của một nhóm học sinh','Thời gian (phút)',0,5],['Chiều cao (cm) của một nhóm cây giống','Chiều cao (cm)',10,5],['Cân nặng (kg) của học sinh một lớp','Cân nặng (kg)',40,5],['Thời gian (phút) tự học mỗi ngày của học sinh khối 11','Thời gian (phút)',20,10],['Số giờ sử dụng điện thoại trong một tuần của học sinh','Số giờ',0,4]];
function gdata(){for(var z=0;z<200;z++){var c=pick(GCTX),k=5,a=c[2],h=c[3],f=[];for(var i=0;i<k;i++)f.push(R(2,12));var mx=Math.max.apply(null,f);if(f.filter(function(x){return x===mx;}).length>1)continue;
  var n=f.reduce(function(s,x){return s+x;},0),U=[];for(i=0;i<=k;i++)U.push(a+i*h);
  return {c:c,f:f,n:n,U:U,h:h,k:k};}E('gdata');}
function gtab(D){return '$\\begin{array}{|c|'+'c|'.repeat(D.k)+'}\\hline \\text{Nhóm} & '+D.f.map(function(_,i){return '['+D.U[i]+';\\,'+D.U[i+1]+')';}).join(' & ')+'\\\\\\hline \\text{Tần số} & '+D.f.join(' & ')+'\\\\\\hline\\end{array}$';}
function gmean(D){var s=0;D.f.forEach(function(x,i){s+=x*(D.U[i]+D.U[i+1])/2;});return s/D.n;}
function gq(D,p){var t=D.n*p,C=0;for(var i=0;i<D.k;i++){if(C+D.f[i]>=t-1e-9)return {i:i,C:C,v:D.U[i]+(t-C)/D.f[i]*D.h,t:t};C+=D.f[i];}}
function gmo(D){var i=D.f.indexOf(Math.max.apply(null,D.f)),f0=i>0?D.f[i-1]:0,f2=i<D.k-1?D.f[i+1]:0;return {i:i,f0:f0,f2:f2,v:D.U[i]+(D.f[i]-f0)/((D.f[i]-f0)+(D.f[i]-f2))*D.h};}
function gi(D,i){return '['+D.U[i]+';\\,'+D.U[i+1]+')';}
function ap2(x){return Math.abs(x*100-Math.round(x*100))<1e-9?'='+m(r2(x)):'\\approx '+m(r2(x));}
function g8_mcq(){var D=gdata(),j=R(0,D.k-1),md=R(0,1);
  if(md===0){var ok=(D.U[j]+D.U[j+1])/2,w=[D.U[j],D.U[j+1],ok+D.h].filter(function(x){return x!==ok;});
    return mcq(8,'NB',D.c[0]+' được cho bởi bảng sau:\n'+gtab(D)+'\nGiá trị đại diện của nhóm $'+gi(D,j)+'$ là','$'+m(ok)+'$',w.map(function(x){return '$'+m(x)+'$';}),'Giá trị đại diện là trung điểm của nhóm: $\\frac{'+D.U[j]+'+'+D.U[j+1]+'}{2}='+m(ok)+'$.','Giá trị đại diện');}
  var ok2=D.n,w2=[D.n+D.f[0],D.n-D.f[D.k-1],D.k].filter(function(x){return x!==ok2;});
  return mcq(8,'NB',D.c[0]+' được cho bởi bảng sau:\n'+gtab(D)+'\nCỡ mẫu của mẫu số liệu là','$'+ok2+'$',w2.map(function(x){return '$'+x+'$';}),'$n='+D.f.join('+')+'='+D.n+'$.','Cỡ mẫu');}
function g8_tf(){var D=gdata(),j=R(1,D.k-1),mu=gmean(D),mi=D.f.indexOf(Math.max.apply(null,D.f));
  var i1=maybe('Cỡ mẫu là $n='+D.n+'$.','Cỡ mẫu là $n='+(D.n+1)+'$.');i1.push('$n='+D.f.join('+')+'='+D.n+'$.');
  var i2=maybe('Giá trị đại diện của nhóm $'+gi(D,j)+'$ là $'+m((D.U[j]+D.U[j+1])/2)+'$.','Giá trị đại diện của nhóm $'+gi(D,j)+'$ là $'+m(D.U[j+1])+'$.');i2.push('Giá trị đại diện là $\\frac{'+D.U[j]+'+'+D.U[j+1]+'}{2}='+m((D.U[j]+D.U[j+1])/2)+'$.');
  var oth=(mi+1)%D.k;var i3=maybe('Nhóm $'+gi(D,mi)+'$ có tần số lớn nhất.','Nhóm $'+gi(D,oth)+'$ có tần số lớn nhất.');i3.push('Tần số lớn nhất là $'+D.f[mi]+'$ ở nhóm $'+gi(D,mi)+'$.');
  var i4=maybe('Số trung bình của mẫu số liệu (làm tròn đến hàng phần trăm) là $'+m(r2(mu))+'$.','Số trung bình của mẫu số liệu (làm tròn đến hàng phần trăm) là $'+m(r2(mu+D.h/2))+'$.');i4.push('$\\overline{x}=\\frac{'+D.f.map(function(x,i){return x+'\\cdot'+m((D.U[i]+D.U[i+1])/2);}).join('+')+'}{'+D.n+'}'+ap2(mu)+'$.');
  return tf(8,'TH',D.c[0]+' được cho bởi bảng sau:\n'+gtab(D),[i1,i2,i3,i4],'','Mẫu số liệu ghép nhóm');}
function g8_sa(){var D=gdata(),mu=gmean(D);
  return sa(8,'TH',D.c[0]+' được cho bởi bảng sau:\n'+gtab(D)+'\nTính số trung bình của mẫu số liệu (làm tròn kết quả đến hàng phần trăm).',r2(mu),
   '$\\overline{x}=\\frac{'+D.f.map(function(x,i){return x+'\\cdot'+m((D.U[i]+D.U[i+1])/2);}).join('+')+'}{'+D.n+'}'+ap2(mu)+'$.','Số trung bình');}
function g9_mcq(){var D=gdata(),md=R(0,1),Q=md?gmo(D).i:gq(D,0.5).i,w=[];for(var i=0;i<D.k;i++)if(i!==Q)w.push('$'+gi(D,i)+'$');
  return mcq(9,'TH',D.c[0]+' được cho bởi bảng sau:\n'+gtab(D)+'\nNhóm chứa '+(md?'mốt':'trung vị')+' của mẫu số liệu là','$'+gi(D,Q)+'$',shuf(w).slice(0,3),md?'Nhóm có tần số lớn nhất là $'+gi(D,Q)+'$ nên nhóm này chứa mốt.':'Cỡ mẫu $n='+D.n+'$, $\\frac{n}{2}='+m(D.n/2)+'$; tần số tích lũy đến hết nhóm $'+gi(D,Q)+'$ lần đầu đạt $\\ge\\frac{n}{2}$ nên nhóm này chứa trung vị.','Nhóm chứa trung vị, mốt');}
function g9_tf(){var D=gdata(),me=gq(D,0.5),q1=gq(D,0.25),q3=gq(D,0.75),mo=gmo(D);
  var i1=maybe('Trung vị (làm tròn đến hàng phần trăm) là $M_e\\approx '+m(r2(me.v))+'$.','Trung vị (làm tròn đến hàng phần trăm) là $M_e\\approx '+m(r2(me.v+D.h/2))+'$.');i1.push('Nhóm chứa trung vị $'+gi(D,me.i)+'$: $M_e='+D.U[me.i]+'+\\frac{'+m(me.t)+'-'+me.C+'}{'+D.f[me.i]+'}\\cdot'+D.h+ap2(me.v)+'$.');
  var i2=maybe('Tứ phân vị thứ nhất (làm tròn đến hàng phần trăm) là $Q_1\\approx '+m(r2(q1.v))+'$.','Tứ phân vị thứ nhất (làm tròn đến hàng phần trăm) là $Q_1\\approx '+m(r2(q3.v))+'$.');if(r2(q1.v)===r2(q3.v))i2[1]=true;i2.push('$\\frac{n}{4}='+m(q1.t)+'$, nhóm chứa $Q_1$ là $'+gi(D,q1.i)+'$: $Q_1='+D.U[q1.i]+'+\\frac{'+m(q1.t)+'-'+q1.C+'}{'+D.f[q1.i]+'}\\cdot'+D.h+ap2(q1.v)+'$.');
  var i3=maybe('Mốt (làm tròn đến hàng phần trăm) là $M_o\\approx '+m(r2(mo.v))+'$.','Mốt (làm tròn đến hàng phần trăm) là $M_o\\approx '+m(r2(D.U[mo.i]))+'$.');if(r2(mo.v)===r2(D.U[mo.i]))i3[1]=true;i3.push('Nhóm chứa mốt $'+gi(D,mo.i)+'$: $M_o='+D.U[mo.i]+'+\\frac{'+D.f[mo.i]+'-'+mo.f0+'}{('+D.f[mo.i]+'-'+mo.f0+')+('+D.f[mo.i]+'-'+mo.f2+')}\\cdot'+D.h+ap2(mo.v)+'$.');
  var i4=maybe('Tứ phân vị thứ ba thuộc nhóm $'+gi(D,q3.i)+'$.','Tứ phân vị thứ ba thuộc nhóm $'+gi(D,(q3.i+D.k-1)%D.k)+'$.');i4.push('$\\frac{3n}{4}='+m(q3.t)+'$, tần số tích lũy lần đầu đạt $\\ge\\frac{3n}{4}$ ở nhóm $'+gi(D,q3.i)+'$.');
  return tf(9,'VD',D.c[0]+' được cho bởi bảng sau:\n'+gtab(D),[i1,i2,i3,i4],'','Các số đặc trưng đo xu thế trung tâm');}
function g9_sa(){var D=gdata(),md=R(0,2),X=md===0?gq(D,0.5):md===1?gmo(D):gq(D,0.25),nm=['trung vị','mốt','tứ phân vị thứ nhất'][md];
  var sol=md===1?'Nhóm chứa mốt $'+gi(D,X.i)+'$: $M_o='+D.U[X.i]+'+\\frac{'+D.f[X.i]+'-'+X.f0+'}{('+D.f[X.i]+'-'+X.f0+')+('+D.f[X.i]+'-'+X.f2+')}\\cdot'+D.h+ap2(X.v)+'$.':'Nhóm chứa '+nm+' là $'+gi(D,X.i)+'$: giá trị $='+D.U[X.i]+'+\\frac{'+m(X.t)+'-'+X.C+'}{'+D.f[X.i]+'}\\cdot'+D.h+ap2(X.v)+'$.';
  return sa(9,'VD',D.c[0]+' được cho bởi bảng sau:\n'+gtab(D)+'\nTính '+nm+' của mẫu số liệu (làm tròn kết quả đến hàng phần trăm).',r2(X.v),sol,'Các số đặc trưng đo xu thế trung tâm');}
function g9_es(){var D=gdata(),mu=gmean(D),me=gq(D,0.5),mo=gmo(D);
  return ek(es(9,'VD',D.c[0]+' được cho bởi bảng sau:\n'+gtab(D)+'\nTính số trung bình, trung vị và mốt của mẫu số liệu (làm tròn đến hàng phần trăm).',
   'Cỡ mẫu $n='+D.n+'$; $\\overline{x}=\\frac{'+D.f.map(function(x,i){return x+'\\cdot'+m((D.U[i]+D.U[i+1])/2);}).join('+')+'}{'+D.n+'}'+ap2(mu)+'$ ($0{,}25$ điểm).\n$\\frac{n}{2}='+m(me.t)+'$, nhóm chứa trung vị là $'+gi(D,me.i)+'$ ($0{,}25$ điểm).\n$M_e='+D.U[me.i]+'+\\frac{'+m(me.t)+'-'+me.C+'}{'+D.f[me.i]+'}\\cdot'+D.h+ap2(me.v)+'$ ($0{,}25$ điểm).\nNhóm chứa mốt là $'+gi(D,mo.i)+'$: $M_o='+D.U[mo.i]+'+\\frac{'+D.f[mo.i]+'-'+mo.f0+'}{('+D.f[mo.i]+'-'+mo.f0+')+('+D.f[mo.i]+'-'+mo.f2+')}\\cdot'+D.h+ap2(mo.v)+'$ ($0{,}25$ điểm).','Các số đặc trưng đo xu thế trung tâm'),
   [{l:'Số trung bình',v:[mu],t:0.006,st:0},{l:'Trung vị',v:[me.v],t:0.006,st:2},{l:'Mốt',v:[mo.v],t:0.006,st:3}]);}
/* ================== CHƯƠNG IV: QUAN HỆ SONG SONG ================== */
var HP={10:[['Qua ba điểm phân biệt không thẳng hàng có một và chỉ một mặt phẳng.',1,'Đây là một tính chất thừa nhận.'],['Qua ba điểm phân biệt bất kì luôn có duy nhất một mặt phẳng.',0,'Nếu ba điểm thẳng hàng thì có vô số mặt phẳng đi qua.'],['Nếu hai mặt phẳng phân biệt có một điểm chung thì chúng còn có một đường thẳng chung đi qua điểm đó.',1,'Đây là một tính chất thừa nhận.'],['Nếu một đường thẳng có hai điểm phân biệt thuộc một mặt phẳng thì mọi điểm của đường thẳng đều thuộc mặt phẳng đó.',1,'Đây là một tính chất thừa nhận.'],['Một mặt phẳng hoàn toàn được xác định khi biết nó đi qua hai đường thẳng cắt nhau.',1,'Hai đường thẳng cắt nhau xác định một mặt phẳng.'],['Hình chóp tứ giác có tất cả $4$ mặt.',0,'Hình chóp tứ giác có $4$ mặt bên và $1$ mặt đáy, tổng cộng $5$ mặt.'],['Hình tứ diện có $6$ cạnh.',1,'Tứ diện $ABCD$ có các cạnh $AB, AC, AD, BC, BD, CD$.'],['Hai mặt phẳng phân biệt có thể có đúng hai điểm chung.',0,'Nếu có hai điểm chung phân biệt thì chúng có cả một đường thẳng chung.'],['Một đường thẳng và một điểm không thuộc nó xác định một mặt phẳng.',1,'Đây là một cách xác định mặt phẳng.']],
 11:[['Trong không gian, hai đường thẳng không có điểm chung thì song song.',0,'Chúng có thể chéo nhau.'],['Hai đường thẳng song song là hai đường thẳng cùng nằm trong một mặt phẳng và không có điểm chung.',1,'Đây là định nghĩa.'],['Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau.',1,'Đây là một định lí.'],['Qua một điểm nằm ngoài một đường thẳng có vô số đường thẳng song song với đường thẳng đó.',0,'Có duy nhất một đường thẳng song song.'],['Nếu hai mặt phẳng phân biệt lần lượt chứa hai đường thẳng song song thì giao tuyến của chúng (nếu có) song song hoặc trùng với một trong hai đường thẳng đó.',1,'Đây là định lí về giao tuyến của ba mặt phẳng (hệ quả).'],['Hai đường thẳng chéo nhau thì có thể cùng nằm trong một mặt phẳng.',0,'Hai đường thẳng chéo nhau không đồng phẳng.'],['Nếu ba mặt phẳng phân biệt cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến đó hoặc đồng quy hoặc đôi một song song.',1,'Đây là định lí về giao tuyến của ba mặt phẳng.']],
 12:[['Đường thẳng $a$ song song với mặt phẳng $(P)$ nếu $a$ và $(P)$ không có điểm chung.',1,'Đây là định nghĩa.'],['Nếu đường thẳng $a$ không nằm trong $(P)$ và song song với một đường thẳng nằm trong $(P)$ thì $a$ song song với $(P)$.',1,'Đây là điều kiện để đường thẳng song song với mặt phẳng.'],['Nếu $a\\parallel(P)$ thì $a$ song song với mọi đường thẳng nằm trong $(P)$.',0,'$a$ có thể chéo nhau với một số đường thẳng trong $(P)$.'],['Nếu $a\\parallel(P)$ và mặt phẳng $(Q)$ chứa $a$ cắt $(P)$ theo giao tuyến $b$ thì $b\\parallel a$.',1,'Đây là tính chất của đường thẳng song song với mặt phẳng.'],['Nếu hai đường thẳng cùng song song với một mặt phẳng thì chúng song song với nhau.',0,'Chúng có thể cắt nhau hoặc chéo nhau.'],['Cho hai đường thẳng chéo nhau, có duy nhất một mặt phẳng chứa đường thẳng này và song song với đường thẳng kia.',1,'Đây là một định lí.'],['Nếu hai mặt phẳng cắt nhau cùng song song với một đường thẳng thì giao tuyến của chúng song song với đường thẳng đó.',1,'Đây là hệ quả của tính chất đường thẳng song song với mặt phẳng.']],
 13:[['Hai mặt phẳng song song là hai mặt phẳng không có điểm chung.',1,'Đây là định nghĩa.'],['Nếu mặt phẳng $(P)$ chứa hai đường thẳng cắt nhau cùng song song với $(Q)$ thì $(P)\\parallel(Q)$.',1,'Đây là điều kiện để hai mặt phẳng song song.'],['Nếu mặt phẳng $(P)$ chứa hai đường thẳng song song cùng song song với $(Q)$ thì $(P)\\parallel(Q)$.',0,'Cần hai đường thẳng cắt nhau.'],['Nếu $(P)\\parallel(Q)$ thì mọi đường thẳng nằm trong $(P)$ đều song song với $(Q)$.',1,'Vì đường thẳng đó không có điểm chung với $(Q)$.'],['Qua một điểm nằm ngoài một mặt phẳng có vô số mặt phẳng song song với mặt phẳng đó.',0,'Có duy nhất một mặt phẳng song song.'],['Hai mặt phẳng phân biệt cùng song song với mặt phẳng thứ ba thì song song với nhau.',1,'Đây là một hệ quả.'],['Các mặt bên của hình lăng trụ là các hình bình hành.',1,'Đây là tính chất của hình lăng trụ.'],['Hình hộp có $6$ mặt đều là hình chữ nhật.',0,'Các mặt của hình hộp là hình bình hành, chưa chắc là hình chữ nhật.']],
 14:[['Phép chiếu song song biến ba điểm thẳng hàng thành ba điểm thẳng hàng và không làm thay đổi thứ tự của chúng.',1,'Đây là tính chất của phép chiếu song song.'],['Phép chiếu song song biến hai đường thẳng song song thành hai đường thẳng song song hoặc trùng nhau.',1,'Đây là tính chất của phép chiếu song song.'],['Phép chiếu song song luôn giữ nguyên độ dài đoạn thẳng.',0,'Phép chiếu song song chỉ giữ nguyên tỉ số độ dài của hai đoạn thẳng song song hoặc cùng nằm trên một đường thẳng.'],['Hình chiếu song song của trung điểm một đoạn thẳng là trung điểm của hình chiếu đoạn thẳng đó.',1,'Vì phép chiếu song song bảo toàn tỉ số hai đoạn thẳng cùng nằm trên một đường thẳng.'],['Hình chiếu song song của một tam giác đều luôn là một tam giác đều.',0,'Hình chiếu có thể là tam giác bất kì hoặc đoạn thẳng.'],['Hình chiếu song song của một hình bình hành có thể là một hình bình hành.',1,'Phép chiếu song song bảo toàn tính song song.'],['Hình chiếu song song của hai đường thẳng cắt nhau luôn là hai đường thẳng cắt nhau.',0,'Chúng có thể trùng nhau khi mặt phẳng chứa hai đường thẳng song song với phương chiếu.']]};
var HPN={10:'Đường thẳng và mặt phẳng trong không gian',11:'Hai đường thẳng song song',12:'Đường thẳng và mặt phẳng song song',13:'Hai mặt phẳng song song',14:'Phép chiếu song song'};
function hmcq(b){return function(){var P=HP[b],T=shuf(P.filter(function(x){return x[1];})),F=shuf(P.filter(function(x){return !x[1];}));if(F.length<3){F=F.concat(F);}var ok=T[0];var w=F.slice(0,3);
  if(new Set(w.map(function(x){return x[0];})).size<3){return mcq(b,'NB','Khẳng định nào sau đây sai?',F[0][0],T.slice(0,3).map(function(x){return x[0];}),F[0][0]+' là khẳng định sai: '+F[0][2],HPN[b]);}
  return mcq(b,'NB','Khẳng định nào sau đây đúng?',ok[0],w.map(function(x){return x[0];}),ok[2],HPN[b]);};}
function htf(b){return function(){var S=shuf(HP[b]).slice(0,4);return tf(b,'TH','Xét tính đúng sai của các khẳng định sau.',S.map(function(x){return [x[0],!!x[1],x[2]];}),'',HPN[b]);};}
var h10_mcq=hmcq(10),h10_tf=htf(10),h11_mcq=hmcq(11),h11_tf=htf(11),h12_mcq=hmcq(12),h12_tf=htf(12),h13_mcq=hmcq(13),h13_tf=htf(13),h14_mcq=hmcq(14),h14_tf=htf(14);
function h10_gt(){var C=pick([['(SAC)','(SBD)','SO','Hai mặt phẳng có hai điểm chung $S$ và $O=AC\\cap BD$.'],['(SAB)','(SAC)','SA','Hai mặt phẳng có hai điểm chung $S$ và $A$.'],['(SAD)','(SBD)','SD','Hai mặt phẳng có hai điểm chung $S$ và $D$.'],['(SBC)','(SBD)','SB','Hai mặt phẳng có hai điểm chung $S$ và $B$.']]);
  var all=['SO','SA','SB','SC','SD','AC','BD'].filter(function(x){return x!==C[2];});
  return mcq(10,'TH','Cho hình chóp $S.ABCD$ có đáy là hình bình hành tâm $O$. Giao tuyến của hai mặt phẳng $'+C[0]+'$ và $'+C[1]+'$ là đường thẳng','$'+C[2]+'$',shuf(all).slice(0,3).map(function(x){return '$'+x+'$';}),C[3]+' Vậy giao tuyến là $'+C[2]+'$.','Giao tuyến của hai mặt phẳng');}
function h11_sa(){var md=R(0,1),a=R(4,15)*(md?3:2);
  if(md===0)return sa(11,'TH','Cho tứ diện $ABCD$ có $BC='+a+'$. Gọi $M$, $N$ lần lượt là trung điểm của $AB$ và $AC$. Tính độ dài đoạn thẳng $MN$.',a/2,'$MN$ là đường trung bình của tam giác $ABC$ nên $MN\\parallel BC$ và $MN=\\frac{BC}{2}='+m(a/2)+'$.','Đường trung bình');
  return sa(11,'VD','Cho tứ diện $ABCD$ có $BC='+a+'$. Gọi $G_1$, $G_2$ lần lượt là trọng tâm của tam giác $ABD$ và $ACD$. Tính độ dài đoạn thẳng $G_1G_2$.',a/3,'Gọi $M$, $N$ là trung điểm $BD$, $CD$: $\\frac{AG_1}{AM}=\\frac{AG_2}{AN}=\\frac{2}{3}$ nên $G_1G_2\\parallel MN$, $G_1G_2=\\frac{2}{3}MN=\\frac{2}{3}\\cdot\\frac{BC}{2}=\\frac{BC}{3}='+m(a/3)+'$.','Hai đường thẳng song song');}
function h11_es(){var a=R(4,12),b=R(4,12);
  return ek(es(11,'VD','Cho tứ diện $ABCD$ có $AC='+a+'$, $BD='+b+'$. Gọi $M$, $N$, $P$, $Q$ lần lượt là trung điểm của $AB$, $BC$, $CD$, $DA$. Chứng minh $MNPQ$ là hình bình hành và tính chu vi của nó.',
   '$MN$ là đường trung bình của tam giác $ABC$ nên $MN\\parallel AC$, $MN=\\frac{AC}{2}='+m(a/2)+'$ ($0{,}25$ điểm).\nTương tự $QP\\parallel AC$, $QP=\\frac{AC}{2}$ nên $MN\\parallel QP$ và $MN=QP$ ($0{,}25$ điểm).\nVậy $MNPQ$ là hình bình hành, có $NP=\\frac{BD}{2}='+m(b/2)+'$ ($0{,}25$ điểm).\nChu vi $=2(MN+NP)=AC+BD='+(a+b)+'$ ($0{,}25$ điểm).','Hai đường thẳng song song'),
   [{l:'Chu vi hình bình hành $MNPQ$',v:[a+b],st:3}]);}
function h12_sa(){var y=R(6,15),x=R(2,y-2),z=R(4,15),v=z*x/y;
  return sa(12,'VD','Cho tứ diện $ABCD$ có $AB='+y+'$, $BC='+z+'$. Điểm $M$ thuộc cạnh $AB$ với $AM='+x+'$. Mặt phẳng qua $M$ song song với $BC$ cắt $AC$ tại $N$. Tính $MN$'+(Math.abs(v*100-Math.round(v*100))<1e-9?'':' (làm tròn đến hàng phần trăm)')+'.',r2(v),
   'Mặt phẳng $(ABC)$ chứa $BC$ song song với mặt phẳng đã cho nên giao tuyến $MN\\parallel BC$. Theo định lí Thales: $\\frac{MN}{BC}=\\frac{AM}{AB}$, $MN=\\frac{'+x+'\\cdot'+z+'}{'+y+'}'+ap2(v)+'$.','Đường thẳng song song với mặt phẳng');}
function h12_es(){var p=R(1,3),q=R(p+1,5),k=p/q,b=R(4,12),d=R(4,12),P=2*(k*b+(1-k)*d);
  return ek(es(12,'VD','Cho tứ diện $ABCD$ có $BC='+b+'$, $AD='+d+'$. Điểm $M$ thuộc cạnh $AB$ sao cho $AM='+frac(p,q)+'AB$. Mặt phẳng $(\\alpha)$ qua $M$, song song với $BC$ và $AD$, cắt $AC$, $CD$, $BD$ lần lượt tại $N$, $P$, $Q$. Tính chu vi tứ giác $MNPQ$ (làm tròn đến hàng phần trăm).',
   '$(\\alpha)\\parallel BC$ nên $MN\\parallel BC$, $PQ\\parallel BC$; $(\\alpha)\\parallel AD$ nên $NP\\parallel AD$, $MQ\\parallel AD$. Do đó $MNPQ$ là hình bình hành ($0{,}25$ điểm).\n$MN=\\frac{AM}{AB}\\cdot BC='+frac(p,q)+'\\cdot'+b+ap2(k*b)+'$ ($0{,}25$ điểm).\n$MQ=\\frac{BM}{BA}\\cdot AD='+frac(q-p,q)+'\\cdot'+d+ap2((1-k)*d)+'$ ($0{,}25$ điểm).\nChu vi $=2(MN+MQ)'+ap2(P)+'$ ($0{,}25$ điểm).','Đường thẳng song song với mặt phẳng'),
   [{l:'Chu vi tứ giác $MNPQ$',v:[P],t:0.006,st:3}]);}
function h13_sa(){var a=R(2,9),b=R(2,9),c=R(2,9),v=b*c/a;
  return sa(13,'VD','Ba mặt phẳng song song $(P)$, $(Q)$, $(R)$ cắt đường thẳng $d$ lần lượt tại $A$, $B$, $C$ và cắt đường thẳng $d\'$ lần lượt tại $A\'$, $B\'$, $C\'$. Biết $AB='+a+'$, $BC='+b+'$, $A\'B\'='+c+'$. Tính $B\'C\'$'+(Math.abs(v*100-Math.round(v*100))<1e-9?'':' (làm tròn đến hàng phần trăm)')+'.',r2(v),
   'Theo định lí Thales trong không gian: $\\frac{AB}{A\'B\'}=\\frac{BC}{B\'C\'}$ nên $B\'C\'=\\frac{'+b+'\\cdot'+c+'}{'+a+'}'+ap2(v)+'$.','Định lí Thales trong không gian');}
function h14_sa(){var p=R(1,4),q=R(1,4),c=R(4,15)*(p+q),v=c*p/(p+q);
  return sa(14,'TH','Qua phép chiếu song song, đoạn thẳng $AB$ có hình chiếu là $A\'B\'$ với $A\'B\'='+c+'$. Điểm $M$ thuộc đoạn $AB$ sao cho $'+q+'AM='+p+'MB$ có hình chiếu là $M\'$. Tính $A\'M\'$.',v,
   'Phép chiếu song song bảo toàn tỉ số độ dài hai đoạn thẳng cùng nằm trên một đường thẳng: $\\frac{A\'M\'}{A\'B\'}=\\frac{AM}{AB}=\\frac{'+p+'}{'+(p+q)+'}$, nên $A\'M\'='+m(v)+'$.','Phép chiếu song song');}
/* ================== CHƯƠNG V: GIỚI HẠN, HÀM SỐ LIÊN TỤC ================== */
function poly(cs,v){var s='',d=cs.length-1;cs.forEach(function(c,i){var e=d-i;if(!c)return;var t=e===0?String(Math.abs(c)):(Math.abs(c)===1?'':Math.abs(c))+v+(e>1?'^{'+e+'}':'');s+=(c<0?'-':(s?'+':''))+t;});return s||'0';}
function l15_mcq(){var a=nz(-5,6),b=R(-5,5),c=R(-5,5),d=nz(-4,5),e=nz(-6,6),ok=frac(a,d),w=[frac(b,e),'+\\infty','0',frac(a,e)].filter(function(x,i,A){return x!==ok&&A.indexOf(x)===i;});
  function fr(k,p){return k?(k<0?'-':'+')+'\\frac{'+Math.abs(k)+'}{'+p+'}':'';}
  return mcq(15,'TH','$\\lim\\dfrac{'+poly([a,b,c],'n')+'}{'+poly([d,0,e],'n')+'}$ bằng','$'+ok+'$',w.slice(0,3).map(function(x){return '$'+x+'$';}),'Chia cả tử và mẫu cho $n^{2}$: $\\lim\\dfrac{'+a+fr(b,'n')+fr(c,'n^{2}')+'}{'+d+fr(e,'n^{2}')+'}='+ok+'$.','Giới hạn của dãy số');}
var QF=[[1,2],[1,3],[-1,2],[2,3],[1,4],[-1,3],[3,4],[2,5]];
function l15_tf(){var a=nz(-4,5),c=nz(-3,4),b=R(-5,5),dd=R(-5,5),q=pick(QF),u1=nz(-6,6),S=frac(u1*q[1],q[1]-q[0]);
  var i1=maybe('$\\lim\\dfrac{'+poly([a,b],'n')+'}{'+poly([c,dd],'n')+'}='+frac(a,c)+'$.','$\\lim\\dfrac{'+poly([a,b],'n')+'}{'+poly([c,dd],'n')+'}='+(b&&dd?frac(b,dd):frac(a+1,c))+'$.');if(i1[0].indexOf('='+frac(a,c)+'$')>=0)i1[1]=true;i1.push('Chia tử và mẫu cho $n$, được giới hạn $'+frac(a,c)+'$.');
  var i2=maybe('$\\lim\\left('+frac(q[0],q[1])+'\\right)^{n}=0$.','$\\lim\\left('+frac(q[0],q[1])+'\\right)^{n}='+frac(q[0],q[1])+'$.');i2.push('$\\lim q^{n}=0$ khi $|q|<1$.');
  var i3=maybe('$\\lim\\left(n^{2}-'+R(2,9)+'n\\right)=+\\infty$.','$\\lim\\left(n^{2}-'+R(2,9)+'n\\right)=0$.');i3.push('$n^{2}-kn=n^{2}\\left(1-\\frac{k}{n}\\right)$, với $\\lim n^{2}=+\\infty$ và $\\lim\\left(1-\\frac{k}{n}\\right)=1>0$.');
  var i4=maybe('Cấp số nhân lùi vô hạn có $u_1='+u1+'$, $q='+frac(q[0],q[1])+'$ có tổng $S='+S+'$.','Cấp số nhân lùi vô hạn có $u_1='+u1+'$, $q='+frac(q[0],q[1])+'$ có tổng $S='+frac(u1*q[1],q[1]+q[0])+'$.');i4.push('$S=\\frac{u_1}{1-q}=\\frac{'+u1+'}{1-'+(q[0]<0?'\\left('+frac(q[0],q[1])+'\\right)':frac(q[0],q[1]))+'}='+S+'$.');
  return tf(15,'TH','Xét tính đúng sai của các khẳng định sau.',[i1,i2,i3,i4],'','Giới hạn của dãy số');}
function l15_sa(){if(RNG()<0.5){var ab=R(1,98);if(ab%11===0)ab++;var g=gcd(ab,99),p=ab/g,qq=99/g;var s2=(ab<10?'0':'')+ab;
    return sa(15,'VD','Số thập phân vô hạn tuần hoàn $0{,}('+s2+')$ được viết dưới dạng phân số tối giản $\\frac{a}{b}$ với $a,b$ nguyên dương. Tính $a+b$.',p+qq,
     '$0{,}('+s2+')=\\frac{'+ab+'}{100}+\\frac{'+ab+'}{100^{2}}+\\ldots$ là tổng cấp số nhân lùi vô hạn với $u_1=\\frac{'+ab+'}{100}$, $q=\\frac{1}{100}$: $S=\\frac{'+ab+'}{99}='+frac(ab,99)+'$. Vậy $a+b='+(p+qq)+'$.','Tổng cấp số nhân lùi vô hạn');}
  var q=pick(QF),u1=nz(-9,9),v=u1*q[1]/(q[1]-q[0]);
  return sa(15,'TH','Tính tổng của cấp số nhân lùi vô hạn có $u_1='+u1+'$ và công bội $q='+frac(q[0],q[1])+'$'+(Math.abs(v*100-Math.round(v*100))<1e-9?'':' (làm tròn kết quả đến hàng phần trăm)')+'.',r2(v),'$S=\\frac{u_1}{1-q}='+frac(u1*q[1],q[1]-q[0])+ap2(v)+'$.','Tổng cấp số nhân lùi vô hạn');}
function l15_es(){var a=nz(-6,8),c=nz(-5,6),b=R(-6,6),d=nz(-6,6),e=R(-6,6);
  return ek(es(15,'TH','Tính các giới hạn sau:\na) $\\lim\\dfrac{'+poly([a,b,0],'n')+'}{'+poly([c,d,e],'n')+'}$;\nb) $\\lim\\left(\\sqrt{n^{2}'+(a<0?'-':'+')+(Math.abs(a)===1?'':Math.abs(a))+'n}-n\\right)$.',
   'a) Chia cả tử và mẫu cho $n^{2}$ ($0{,}25$ điểm).\nGiới hạn bằng $'+frac(a,c)+'$ ($0{,}25$ điểm).\nb) $\\sqrt{n^{2}'+(a<0?'-':'+')+(Math.abs(a)===1?'':Math.abs(a))+'n}-n=\\dfrac{'+a+'n}{\\sqrt{n^{2}'+(a<0?'-':'+')+(Math.abs(a)===1?'':Math.abs(a))+'n}+n}=\\dfrac{'+a+'}{\\sqrt{1'+(a<0?'-':'+')+'\\frac{'+Math.abs(a)+'}{n}}+1}$ ($0{,}25$ điểm).\nGiới hạn bằng $\\frac{'+a+'}{2}='+frac(a,2)+'$ ($0{,}25$ điểm).','Giới hạn của dãy số'),
   [{l:'a)',v:[a/c],t:0.006,st:1},{l:'b)',v:[a/2],t:0.006,st:3}]);}
function l16_mcq(){var r=nz(-5,5),s=nz(-5,5);if(r===s)s=r+1===0?2:r+1;var p=-(r+s),q=r*s,ok=r-s,w=[r+s,2*r,s-r,p].filter(function(x,i,A){return x!==ok&&A.indexOf(x)===i;});
  return mcq(16,'TH','$\\lim\\limits_{x\\to '+r+'}\\dfrac{'+poly([1,p,q],'x')+'}{x'+(r>0?'-':'+')+Math.abs(r)+'}$ bằng','$'+ok+'$',w.slice(0,3).map(function(x){return '$'+x+'$';}),'$'+poly([1,p,q],'x')+'=(x'+(r>0?'-':'+')+Math.abs(r)+')(x'+(s>0?'-':'+')+Math.abs(s)+')$ nên giới hạn bằng $\\lim\\limits_{x\\to '+r+'}(x'+(s>0?'-':'+')+Math.abs(s)+')='+ok+'$.','Giới hạn dạng $\\frac{0}{0}$');}
function l16_tf(){var r=nz(-4,4),s=nz(-4,4);if(r===s)s=-r;var p=-(r+s),q=r*s,a=nz(-5,5),c=nz(-4,5),b=R(-5,5),d=R(-5,5),x0=R(-3,3),pc=[1,R(-3,3),R(-5,5)],pv=x0*x0+pc[1]*x0+pc[2];
  var i1=maybe('$\\lim\\limits_{x\\to '+r+'}\\dfrac{'+poly([1,p,q],'x')+'}{x'+(r>0?'-':'+')+Math.abs(r)+'}='+(r-s)+'$.','$\\lim\\limits_{x\\to '+r+'}\\dfrac{'+poly([1,p,q],'x')+'}{x'+(r>0?'-':'+')+Math.abs(r)+'}='+(r+s)+'$.');if(r+s===r-s)i1[1]=true;i1.push('Phân tích tử thành $(x-'+sg(r)+')(x-'+sg(s)+')$, rút gọn rồi thay $x='+r+'$: $'+(r-s)+'$.');
  var i2=maybe('$\\lim\\limits_{x\\to+\\infty}\\dfrac{'+poly([a,b],'x')+'}{'+poly([c,d],'x')+'}='+frac(a,c)+'$.','$\\lim\\limits_{x\\to+\\infty}\\dfrac{'+poly([a,b],'x')+'}{'+poly([c,d],'x')+'}='+frac(a,c+1===0?2:c+1)+'$.');if(frac(a,c)===frac(a,c+1===0?2:c+1))i2[1]=true;i2.push('Chia tử và mẫu cho $x$ được giới hạn $'+frac(a,c)+'$.');
  var i3=maybe('$\\lim\\limits_{x\\to '+r+'^{+}}\\dfrac{1}{x'+(r>0?'-':'+')+Math.abs(r)+'}=+\\infty$.','$\\lim\\limits_{x\\to '+r+'^{+}}\\dfrac{1}{x'+(r>0?'-':'+')+Math.abs(r)+'}=-\\infty$.');i3.push('Khi $x\\to '+r+'^{+}$ thì $x-'+sg(r)+'\\to 0$ và $x-'+sg(r)+'>0$.');
  var i4=maybe('$\\lim\\limits_{x\\to '+x0+'}\\left('+poly(pc,'x')+'\\right)='+pv+'$.','$\\lim\\limits_{x\\to '+x0+'}\\left('+poly(pc,'x')+'\\right)='+(pv+1)+'$.');i4.push('Hàm đa thức: giới hạn bằng giá trị tại $x='+x0+'$, bằng $'+pv+'$.');
  return tf(16,'TH','Xét tính đúng sai của các khẳng định sau.',[i1,i2,i3,i4],'','Giới hạn của hàm số');}
function l16_sa(){if(RNG()<0.5){var r=nz(-6,6),p=R(-6,6),s=-p-r,q=r*s;return sa(16,'VD','Tính $\\lim\\limits_{x\\to '+r+'}\\dfrac{'+poly([1,p,q],'x')+'}{x'+(r>0?'-':'+')+Math.abs(r)+'}$.',r-s,'$'+poly([1,p,q],'x')+'=(x-'+sg(r)+')(x-'+sg(s)+')$ nên giới hạn bằng $'+r+'-'+sg(s)+'='+(r-s)+'$.','Giới hạn dạng $\\frac{0}{0}$');}
  var k=R(1,5),a=k*k,v=1/(2*k);return sa(16,'VD','Tính $\\lim\\limits_{x\\to 0}\\dfrac{\\sqrt{x+'+a+'}-'+k+'}{x}$'+(Math.abs(v*100-Math.round(v*100))<1e-9?'':' (làm tròn kết quả đến hàng phần trăm)')+'.',r2(v),'Nhân liên hợp: $\\dfrac{\\sqrt{x+'+a+'}-'+k+'}{x}=\\dfrac{1}{\\sqrt{x+'+a+'}+'+k+'}\\to\\frac{1}{'+(2*k)+'}'+ap2(v)+'$.','Giới hạn dạng $\\frac{0}{0}$');}
function l16_es(){var r=nz(-5,5),s=nz(-5,5);if(r===s)s=r+1===0?2:r+1;var p=-(r+s),q=r*s,a=nz(-5,6),c=nz(-4,5),b=R(-5,5),e=R(-5,5);
  return ek(es(16,'TH','Tính các giới hạn sau:\na) $\\lim\\limits_{x\\to '+r+'}\\dfrac{'+poly([1,p,q],'x')+'}{x'+(r>0?'-':'+')+Math.abs(r)+'}$;\nb) $\\lim\\limits_{x\\to-\\infty}\\dfrac{'+poly([a,0,b],'x')+'}{'+poly([c,1,e],'x')+'}$.',
   'a) $'+poly([1,p,q],'x')+'=(x-'+sg(r)+')(x-'+sg(s)+')$ ($0{,}25$ điểm).\nGiới hạn bằng $\\lim\\limits_{x\\to '+r+'}(x-'+sg(s)+')='+(r-s)+'$ ($0{,}25$ điểm).\nb) Chia cả tử và mẫu cho $x^{2}$ ($0{,}25$ điểm).\nGiới hạn bằng $'+frac(a,c)+'$ ($0{,}25$ điểm).','Giới hạn của hàm số'),
   [{l:'a)',v:[r-s],st:1},{l:'b)',v:[a/c],t:0.006,st:3}]);}
function l17_mcq(){var r=nz(-5,5),ok=2*r,w=[r,-2*r,r*r,0].filter(function(x,i,A){return x!==ok&&A.indexOf(x)===i;});
  return mcq(17,'TH','Cho hàm số $f(x)=\\begin{cases}\\dfrac{x^{2}-'+(r*r)+'}{x'+(r>0?'-':'+')+Math.abs(r)+'} & \\text{khi } x\\ne '+r+'\\\\ m & \\text{khi } x='+r+'\\end{cases}$. Hàm số liên tục tại $x='+r+'$ khi $m$ bằng','$'+ok+'$',w.slice(0,3).map(function(x){return '$'+x+'$';}),'$\\lim\\limits_{x\\to '+r+'}f(x)=\\lim\\limits_{x\\to '+r+'}(x'+(r>0?'+':'-')+Math.abs(r)+')='+(2*r)+'$. Hàm số liên tục tại $x='+r+'$ khi $m='+(2*r)+'$.','Hàm số liên tục tại một điểm');}
function l17_tf(){var r=nz(-4,4),u=R(-3,1),v=u+R(1,3),p=R(-6,6),q=R(-6,6);function f(x){return x*x*x+p*x+q;}var sc=f(u)*f(v)<0;
  var i1=maybe('Hàm số $y='+poly([1,0,p,q],'x')+'$ liên tục trên $\\mathbb{R}$.','Hàm số $y='+poly([1,0,p,q],'x')+'$ không liên tục tại $x=0$.');i1.push('Hàm đa thức liên tục trên $\\mathbb{R}$.');
  var i2=maybe('Hàm số $y=\\dfrac{1}{x'+(r>0?'-':'+')+Math.abs(r)+'}$ liên tục trên các khoảng $(-\\infty;\\,'+r+')$ và $('+r+';\\,+\\infty)$.','Hàm số $y=\\dfrac{1}{x'+(r>0?'-':'+')+Math.abs(r)+'}$ liên tục trên $\\mathbb{R}$.');i2.push('Hàm phân thức liên tục trên từng khoảng của tập xác định $\\mathbb{R}\\setminus\\{'+r+'\\}$.');
  var i3=['Vì $f('+u+')\\cdot f('+v+')'+(sc?'<':'\\ge ')+'0$ với $f(x)='+poly([1,0,p,q],'x')+'$, phương trình $f(x)=0$ có ít nhất một nghiệm thuộc khoảng $('+u+';\\,'+v+')$.',sc,'$f('+u+')='+f(u)+'$, $f('+v+')='+f(v)+'$. '+(sc?'Tích âm và $f$ liên tục trên $['+u+';\\,'+v+']$ nên có nghiệm.':'Tích không âm nên không suy ra được có nghiệm theo cách này.')];
  var i4=maybe('Hàm số $f(x)=\\begin{cases}x+'+Math.abs(r)+' & x\\ge 0\\\\ '+Math.abs(r)+'-x & x<0\\end{cases}$ liên tục tại $x=0$.','Hàm số $f(x)=\\begin{cases}x+'+(Math.abs(r)+1)+' & x\\ge 0\\\\ '+Math.abs(r)+'-x & x<0\\end{cases}$ liên tục tại $x=0$.');i4.push('Giới hạn trái và phải tại $0$ phải bằng $f(0)$.');
  return tf(17,'TH','Xét tính đúng sai của các khẳng định sau.',[i1,i2,i3,i4],'','Hàm số liên tục');}
function l17_sa(){var r=nz(-5,5),p=R(-5,5),s=-p-r,q=r*s,k=nz(-3,3),L=r-s;if(L%k!==0)E('chia');var mm=L/k;
  return sa(17,'VD','Cho hàm số $f(x)=\\begin{cases}\\dfrac{'+poly([1,p,q],'x')+'}{x'+(r>0?'-':'+')+Math.abs(r)+'} & \\text{khi } x\\ne '+r+'\\\\ '+(k===1?'':k===-1?'-':k)+'m & \\text{khi } x='+r+'\\end{cases}$. Tìm $m$ để hàm số liên tục tại $x='+r+'$.',mm,
   '$\\lim\\limits_{x\\to '+r+'}f(x)=\\lim\\limits_{x\\to '+r+'}(x-'+sg(s)+')='+L+'$. Liên tục tại $x='+r+'$ khi $'+k+'m='+L+'\\Leftrightarrow m='+mm+'$.','Hàm số liên tục tại một điểm');}
function l17_es(){for(var z=0;z<200;z++){var r=nz(-4,4),a=R(-4,4),s=-a-r;if(s===r)continue;var u=R(-3,0),v=u+R(1,3),p=R(-6,6),q=R(-6,6);function f(x){return x*x*x+p*x+q;}if(f(u)*f(v)>=0)continue;
  var L=r-s;
  return ek(es(17,'VD','a) Tìm $m$ để hàm số $f(x)=\\begin{cases}\\dfrac{'+poly([1,a,r*s],'x')+'}{x'+(r>0?'-':'+')+Math.abs(r)+'} & \\text{khi } x\\ne '+r+'\\\\ m & \\text{khi } x='+r+'\\end{cases}$ liên tục tại $x='+r+'$.\nb) Chứng minh phương trình $'+poly([1,0,p,q],'x')+'=0$ có ít nhất một nghiệm thuộc khoảng $('+u+';\\,'+v+')$.',
   'a) $\\lim\\limits_{x\\to '+r+'}f(x)=\\lim\\limits_{x\\to '+r+'}(x-'+sg(s)+')='+L+'$ ($0{,}25$ điểm).\nHàm số liên tục tại $x='+r+'$ khi $m='+L+'$ ($0{,}25$ điểm).\nb) $g(x)='+poly([1,0,p,q],'x')+'$ liên tục trên $['+u+';\\,'+v+']$, $g('+u+')='+f(u)+'$, $g('+v+')='+f(v)+'$ ($0{,}25$ điểm).\n$g('+u+')\\cdot g('+v+')<0$ nên phương trình có ít nhất một nghiệm thuộc $('+u+';\\,'+v+')$ ($0{,}25$ điểm).','Hàm số liên tục'),
   [{l:'Giá trị của $m$',v:[L],st:1}]);}E('l17es');}

var W={
 mcq:{1:[a1_rad,a1_dau],2:[a2_cong,a2_bien],3:[a3_chuki,a3_txd],4:[a4_mcq],5:[a5_mcq],6:[a6_mcq],7:[a7_mcq],8:[g8_mcq],9:[g9_mcq],10:[h10_mcq,h10_gt],11:[h11_mcq],12:[h12_mcq],13:[h13_mcq],14:[h14_mcq],15:[l15_mcq],16:[l16_mcq],17:[l17_mcq]},
 tf:{1:[a1_tf],2:[a2_tf],3:[a3_tf],4:[a4_tf],5:[a5_tf],6:[a6_tf],7:[a7_tf],8:[g8_tf],9:[g9_tf],10:[h10_tf],11:[h11_tf],12:[h12_tf],13:[h13_tf],14:[h14_tf],15:[l15_tf],16:[l16_tf],17:[l17_tf]},
 sa:{1:[a1_cung,a1_sa2],2:[a2_sa],3:[a3_sa],4:[a4_sa],5:[a5_sa],6:[a6_sa],7:[a7_sa],8:[g8_sa],9:[g9_sa],11:[h11_sa],12:[h12_sa],13:[h13_sa],14:[h14_sa],15:[l15_sa],16:[l16_sa],17:[l17_sa]},
 es:{1:[a1_es],2:[a2_es],3:[a3_es],4:[a4_es],5:[a5_es],6:[a6_es],7:[a7_es],9:[g9_es],11:[h11_es],12:[h12_es],15:[l15_es],16:[l16_es],17:[l17_es]}
};
// ---- Bổ sung Bài 1, Bài 2 ----
function a1_tf2(){var r=pick([30,45,60,120,135,150,210,225,240,300,315,330]),k=pick([-2,-1,1,2]),d=r+360*k,q=r<90?'I':r<180?'II':r<270?'III':'IV',qw=r<90?'II':r<180?'III':r<270?'IV':'I';
  var i1=maybe('Số đo theo radian của góc là $'+piF(d,180)+'$.','Số đo theo radian của góc là $'+piF(d,360)+'$.');i1.push('$'+d+'^{\\circ}=\\frac{'+d+'\\pi}{180}='+piF(d,180)+'$.');
  var i2=maybe('Mọi góc lượng giác $(Ou,\\,Ov)$ có số đo $'+r+'^{\\circ}+k360^{\\circ}$, $k\\in\\mathbb{Z}$.','Mọi góc lượng giác $(Ou,\\,Ov)$ có số đo $'+r+'^{\\circ}+k180^{\\circ}$, $k\\in\\mathbb{Z}$.');i2.push('Các góc lượng giác cùng tia đầu, tia cuối có số đo sai khác nhau $k360^{\\circ}$; $'+d+'^{\\circ}='+r+'^{\\circ}+('+k+')\\cdot 360^{\\circ}$.');
  var i3=maybe('Số đo dương nhỏ nhất của góc lượng giác $(Ou,\\,Ov)$ là $'+r+'^{\\circ}$.','Số đo dương nhỏ nhất của góc lượng giác $(Ou,\\,Ov)$ là $'+(360-r)+'^{\\circ}$.');i3.push('$'+d+'^{\\circ}-('+k+')\\cdot 360^{\\circ}='+r+'^{\\circ}\\in(0^{\\circ};\\,360^{\\circ})$.');
  var i4=maybe('Điểm biểu diễn góc $'+d+'^{\\circ}$ trên đường tròn lượng giác thuộc góc phần tư thứ '+q+'.','Điểm biểu diễn góc $'+d+'^{\\circ}$ trên đường tròn lượng giác thuộc góc phần tư thứ '+qw+'.');i4.push('Góc $'+d+'^{\\circ}$ có cùng điểm biểu diễn với góc $'+r+'^{\\circ}$, thuộc góc phần tư thứ '+q+'.');
  return tf(1,'TH','Cho góc lượng giác $(Ou,\\,Ov)$ có số đo $'+d+'^{\\circ}$.',[i1,i2,i3,i4],'','Góc lượng giác');}
function a1_tf3(){var Rr=R(20,40),p=R(20,60),t=R(2,5),L=2*Math.PI*Rr*p*t/100;
  var i1=maybe('Trong $1$ phút, bánh xe quay được một góc $'+(2*p)+'\\pi$ rad.','Trong $1$ phút, bánh xe quay được một góc $'+p+'\\pi$ rad.');i1.push('Mỗi vòng ứng với góc $2\\pi$ rad nên $'+p+'$ vòng ứng với $'+(2*p)+'\\pi$ rad.');
  var i2=maybe('Mỗi vòng quay, một điểm trên vành bánh xe đi được quãng đường $'+(2*Rr)+'\\pi$ cm.','Mỗi vòng quay, một điểm trên vành bánh xe đi được quãng đường $'+Rr+'\\pi$ cm.');i2.push('Độ dài đường tròn là $2\\pi R='+(2*Rr)+'\\pi$ cm.');
  var i3=maybe('Trong $1$ giây, bánh xe quay được một góc $'+m(6*p)+'^{\\circ}$.','Trong $1$ giây, bánh xe quay được một góc $'+m(12*p)+'^{\\circ}$.');i3.push('$1$ phút quay $'+p+'\\cdot 360^{\\circ}='+(360*p)+'^{\\circ}$ nên $1$ giây quay $'+m(6*p)+'^{\\circ}$.');
  var i4=maybe('Sau $'+t+'$ phút, một điểm trên vành bánh xe đi được khoảng $'+m(r2(L))+'$ m.','Sau $'+t+'$ phút, một điểm trên vành bánh xe đi được khoảng $'+m(r2(L/2))+'$ m.');i4.push('Quãng đường $='+t+'\\cdot'+p+'\\cdot 2\\pi\\cdot'+Rr+'\\approx '+m(r2(L*100))+'$ cm $\\approx '+m(r2(L))+'$ m.');
  return tf(1,'VD','Một bánh xe có bán kính $'+Rr+'$ cm quay đều, mỗi phút quay được $'+p+'$ vòng.',[i1,i2,i3,i4],'','Độ dài cung, số đo góc');}
function a1_sa3(){var a=R(5,30)/10,d=a*180/Math.PI;return sa(1,'NB','Đổi số đo góc $'+m(a)+'$ rad sang đơn vị độ (làm tròn kết quả đến hàng phần mười).',Math.round(d*10)/10,'$'+m(a)+'$ rad $='+m(a)+'\\cdot\\frac{180^{\\circ}}{\\pi}\\approx '+m(Math.round(d*10)/10)+'^{\\circ}$.','Đơn vị đo góc');}
function a1_sa4(){var r=R(1,359),k=nz(-4,4),d=r+360*k;return sa(1,'TH','Góc lượng giác $(Ou,\\,Ov)$ có số đo $'+d+'^{\\circ}$. Tìm số đo dương nhỏ nhất (đơn vị độ) của các góc lượng giác có cùng tia đầu $Ou$ và tia cuối $Ov$.',r,'Các góc có số đo $'+d+'^{\\circ}+k360^{\\circ}$; với $k='+(-k)+'$ được $'+r+'^{\\circ}$ là số đo dương nhỏ nhất.','Số đo của góc lượng giác');}
function a1_es2(){var t=nz(-4,4),k=t>0?2:pick([1,3]),Q=QD[k],cs=Q[2]/Math.sqrt(1+t*t),sn=t*cs;
  return ek(es(1,'VD','Cho $\\tan\\alpha='+t+'$ với $\\alpha\\in'+Q[0]+'$. Tính $\\cos\\alpha$, $\\sin\\alpha$ và $\\cot\\alpha$ (làm tròn đến hàng phần trăm nếu cần).',
   '$\\frac{1}{\\cos^{2}\\alpha}=1+\\tan^{2}\\alpha='+(1+t*t)+'$ ($0{,}25$ điểm).\n$\\alpha$ thuộc góc phần tư thứ '+Q[3]+' nên $\\cos\\alpha'+(Q[2]>0?'>':'<')+'0$, $\\cos\\alpha='+(Q[2]>0?'':'-')+'\\frac{1}{\\sqrt{'+(1+t*t)+'}}\\approx '+m(r2(cs))+'$ ($0{,}25$ điểm).\n$\\sin\\alpha=\\tan\\alpha\\cdot\\cos\\alpha\\approx '+m(r2(sn))+'$ ($0{,}25$ điểm).\n$\\cot\\alpha=\\frac{1}{\\tan\\alpha}='+frac(1,t)+'$ ($0{,}25$ điểm).','Giá trị lượng giác của góc lượng giác'),
   [{l:'$\\cos\\alpha$',v:[cs],t:0.006,st:1},{l:'$\\sin\\alpha$',v:[sn],t:0.006,st:2},{l:'$\\cot\\alpha$',v:[1/t],t:0.006,st:3}]);}
function a1_es3(){var Rr=R(25,40),p=R(10,40),t=R(2,6),g=2*p*t,L=2*Math.PI*Rr*p*t/100;
  return ek(es(1,'VD','Một bánh xe đạp có bán kính $'+Rr+'$ cm, quay đều mỗi phút $'+p+'$ vòng.\na) Tính góc (theo radian) mà bánh xe quay được sau $'+t+'$ phút.\nb) Tính quãng đường xe đi được sau $'+t+'$ phút (đơn vị mét, làm tròn đến hàng phần trăm).',
   'a) Mỗi vòng ứng với $2\\pi$ rad; sau $'+t+'$ phút bánh xe quay $'+(p*t)+'$ vòng ($0{,}25$ điểm).\nGóc quay được là $'+(p*t)+'\\cdot 2\\pi='+g+'\\pi$ rad ($0{,}25$ điểm).\nb) Quãng đường bằng độ dài cung $l=R\\alpha='+Rr+'\\cdot'+g+'\\pi$ (cm) ($0{,}25$ điểm).\n$l\\approx '+m(r2(L*100))+'$ cm $\\approx '+m(r2(L))+'$ m ($0{,}25$ điểm).','Độ dài cung tròn'),
   [{l:'Quãng đường (m)',v:[L],t:0.006,st:3}]);}
function a2_tf2(){var A=trip(),B=trip(),s1=A.s,c1=A.c,d1=A.d,c2=B.c,s2=B.s,d2=B.d,D=d1*d2;
  var i1=maybe('$\\sin(a+b)='+frac(s1*c2+c1*s2,D)+'$.','$\\sin(a+b)='+frac(s1*c2-c1*s2,D)+'$.');if(s1*c2-c1*s2===s1*c2+c1*s2)i1[1]=true;i1.push('$\\cos a='+frac(c1,d1)+'$, $\\sin b='+frac(s2,d2)+'$; $\\sin(a+b)=\\sin a\\cos b+\\cos a\\sin b='+frac(s1*c2+c1*s2,D)+'$.');
  var i2=maybe('$\\cos(a+b)='+frac(c1*c2-s1*s2,D)+'$.','$\\cos(a+b)='+frac(c1*c2+s1*s2,D)+'$.');i2.push('$\\cos(a+b)=\\cos a\\cos b-\\sin a\\sin b='+frac(c1*c2-s1*s2,D)+'$.');
  var i3=maybe('$\\cos(a-b)='+frac(c1*c2+s1*s2,D)+'$.','$\\cos(a-b)='+frac(c1*c2-s1*s2,D)+'$.');i3.push('$\\cos(a-b)=\\cos a\\cos b+\\sin a\\sin b='+frac(c1*c2+s1*s2,D)+'$.');
  var i4=maybe('$\\tan a='+frac(s1,c1)+'$.','$\\tan a='+frac(c1,s1)+'$.');i4.push('$\\tan a=\\frac{\\sin a}{\\cos a}='+frac(s1,c1)+'$.');
  return tf(2,'TH','Cho $\\sin a='+frac(s1,d1)+'$, $\\cos b='+frac(c2,d2)+'$ với $0<a<\\frac{\\pi}{2}$, $0<b<\\frac{\\pi}{2}$.',[i1,i2,i3,i4],'','Công thức cộng');}
function a2_sa2(){var A=trip(),B=trip(),v=(A.c*B.c+A.s*B.s)/(A.d*B.d);
  return sa(2,'VD','Cho $\\sin a='+frac(A.s,A.d)+'$, $\\sin b='+frac(B.s,B.d)+'$ với $0<a<\\frac{\\pi}{2}$, $0<b<\\frac{\\pi}{2}$. Tính $\\cos(a-b)$ (làm tròn kết quả đến hàng phần trăm).',r2(v),
   '$\\cos a='+frac(A.c,A.d)+'$, $\\cos b='+frac(B.c,B.d)+'$; $\\cos(a-b)=\\cos a\\cos b+\\sin a\\sin b='+frac(A.c*B.c+A.s*B.s,A.d*B.d)+'\\approx '+m(r2(v))+'$.','Công thức cộng');}
function a2_es2(){var X=pick([[1,12,'-\\frac{\\sqrt{3}}{2}',-Math.sqrt(3)/2],[1,8,'-\\frac{\\sqrt{2}}{2}',-Math.SQRT1_2],[1,6,'-\\frac{1}{2}',-0.5],[1,3,'\\frac{1}{2}',0.5],[3,8,'\\frac{\\sqrt{2}}{2}',Math.SQRT1_2],[5,12,'\\frac{\\sqrt{3}}{2}',Math.sqrt(3)/2]]);
  return ek(es(2,'VD','a) Chứng minh rằng $\\sin^{4}x-\\cos^{4}x=-\\cos 2x$ với mọi $x$.\nb) Tính giá trị của biểu thức $P=\\sin^{4}x-\\cos^{4}x$ khi $x='+piF(X[0],X[1])+'$.',
   'a) $\\sin^{4}x-\\cos^{4}x=(\\sin^{2}x-\\cos^{2}x)(\\sin^{2}x+\\cos^{2}x)=\\sin^{2}x-\\cos^{2}x$ ($0{,}25$ điểm).\n$=-(\\cos^{2}x-\\sin^{2}x)=-\\cos 2x$ ($0{,}25$ điểm).\nb) Với $x='+piF(X[0],X[1])+'$ thì $2x='+piF(2*X[0],X[1])+'$ ($0{,}25$ điểm).\n$P=-\\cos'+piF(2*X[0],X[1])+'='+X[2]+'$ ($0{,}25$ điểm).','Công thức nhân đôi'),
   [{l:'$P$',v:[X[3]],t:0.006,st:3}]);}
W.tf[1].push(a1_tf2,a1_tf3);W.sa[1].push(a1_sa3,a1_sa4);W.es[1].push(a1_es2,a1_es3);W.tf[2].push(a2_tf2);W.sa[2].push(a2_sa2);W.es[2].push(a2_es2);

function run(fn){for(var i=0;i<80;i++){try{var q=fn();if(q)return q;}catch(e){if(i===79)throw e;}}throw new Error('gen fail '+fn.name);}
var API={W:W,run:run,setRNG:function(f){RNG=f;}};
if(typeof module!=='undefined')module.exports=API;else window.GEN11=API;
})();
