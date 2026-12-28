"""Ghép ngược bản tách (index.html + d/) thành index đầy đủ như trước khi tách – để rà soát, so với bản Artifact.
Dùng: python3 ghep.py <thư mục trang> <tệp ra>"""
import re,sys,json,os
D,OUT=sys.argv[1],sys.argv[2]
s=open(os.path.join(D,'index.html'),encoding='utf8').read()
rd=lambda n: open(os.path.join(D,'d',n),encoding='utf8').read()
s=re.sub(r'<link rel="stylesheet" href="d/katex\.css\?v=\w+">',lambda m:'<style>'+rd('katex.css')+'</style>',s)
for n in ['katex.js','gen10.js','mt10.js','gen11.js','mh.js']:
    s=re.sub(r'<script src="d/'+re.escape(n)+r'\?v=\w+"></script>',lambda m:'<script>'+rd(n)+'</script>',s)
i=s.index('<script>window.LOP=');j=s.index('</script>',i);rest=s[i+8:j]
k=s.index('<script>/* Ngân hàng câu hỏi tách theo khối');k2=s.index('</script>',k)+9
bank=rd('bank10.js')[:-1]+';'+rd('bank11.js')[:-1]+';'+rd('bank12.js')[:-1]+';'+rest
s=s[:i]+'<script>'+bank+'</script>'+s[k2:]
sp=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'split.py'),encoding='utf8').read()
P=eval(sp[sp.index('P=[')+2:sp.index(']\nfor a,b in P')+1])
for a,b in P:
    assert s.count(b)==1,b[:60]; s=s.replace(b,a)
lz=s.index('\n/* ---------- nạp ngân hàng câu hỏi theo khối');e=s.index("\nteacherInit();\ntry{if(HOT&&HOT.snapshot)")
s=s[:lz]+s[e:]
open(OUT,'w',encoding='utf8').write(s);print('ok',len(s))
