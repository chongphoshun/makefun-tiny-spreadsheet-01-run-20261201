import fs from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},H={e:'#N/A'},M={e:'#NUM!'},Q={e:'#NAME?'},e=v=>v?.e,U=x=>{throw x},h=(x,a,b)=>x.length<a||x.length>b&&U(V);
let S,J,q,E;
const TK=/"[^"]*"|\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?|\d[\d.]*|\w+/y,
X=(p=0)=>{let x='-+'.includes(S[J])?(S[J++]=='+'?X(8):['b','-',['l',0],X(8)]):r();for(;S[J]=='%';)x=['b','/',x,['l',100]],J++;for(;;){const z=S.substr(J,2),o='<><=>='.includes(z)?z:S[J]||'',j='&+-*/^'.indexOf(o),n=o[1]||'=<>'.includes(o)?1:j<0?0:j+2;if(!o||n<=p)break;J+=o.length;x=['b',o,x,X(n)]}return x},
r=()=>{let x;if(S[J]=='(')return J++,x=X(),J++,x;TK.lastIndex=J;let t=TK.exec(S)[0];J+=t.length;if(t[0]=='"')return['l',t.slice(1,-1)];if(+t[0]==t[0])return['l',+t];let u=t.replace(/\$/g,'');if(/\d/.test(u)){let a=u.split(':').map(s=>[s.charCodeAt(0)&31,+s.slice(1)]),b=a[1]||a[0],g=a[0].concat(b);E.push(g);return['g',g,!a[1]]}if(S[J]!='(')return({TRUE:['l',!0],FALSE:['l',!1]})[t]||['f',t+' ',[]];J++;let y=[];for(;S[J]!=')';y.push(X()),S[J]==','&&J++);J++;return['f',t,y]},
P=s=>(S=s,J=0,E=[],X());
const N=v=>typeof v=='string'?(q=/^\s*([+-]?\d[\d.]*)(%?)\s*$/.exec(v))?q[2]?+q[1]/100:+q[1]:U(V):e(v)?U(v):+v,
T=v=>typeof v=='number'?''+ +v.toPrecision(15):typeof v=='string'?v:v==null?'':e(v)?U(v):v?'TRUE':'FALSE',
B=v=>typeof v!='string'?e(v)?U(v):+v!==0:({TRUE:!0,FALSE:!1})[v]??U(V),
rk=v=>({number:0,string:1})[typeof v]??2,
w=v=>[0,'',!1][rk(v)],
ord=(x,y)=>{x??=w(y);y??=w(x);let d=rk(x)-rk(y);return d||(rk(x)==1?(x=x.toLowerCase(),y=y.toLowerCase(),0):0)||(x>y)-(x<y)},
f=x=>isFinite(x)?x:M;
const W=t=>{let a=[],o=[],s=new Set(),K=f=>{if(s.has(f))return 1;let q=[f],t=new Set;while(q.length){let y=q.pop();for(let[g,h,i,j]of y.d)for(let r=h;r<=j;r++)for(let x=g;x<=i;x++){let z=a[r*32+x];if(z&&z.a){if(z==f)return s.add(f),1;t.has(z)||(t.add(z),q.push(z))}}}return 0},
get=(c,r)=>{let x=a[r*32+c];if(!x)return null;if(!x.a||'v'in x)return x.v;if(K(x))return{e:'#CIRC!'};try{x.v=ev(x.a)}catch(e){x.v=e}return x.v},
Z=x=>N(ev(x))|0,
G=n=>n[0]=='g'?n[1]:null,
A=function*([a,b,c,d],e=c){for(let r=b;r<=d;r++)for(let x=a;x<=e;)yield get(x++,r)},
S=(x,g)=>{let o=[];for(const n of x){let q=G(n);if(q)for(const v of A(q)){e(v)&&U(v);v===+v&&o.push(v)}else o.push(N(ev(n)))}return g(o)},
L=(v,l,t)=>{let f=-1,k=0;for(const x of l){if(x!=null&&!e(x)&&rk(x)==rk(v)){let o=ord(x,v);if(!t&&!o)return k;if(t&&o*t>0)break;if(t)f=k}k++}return f},
side=(x,l)=>{h(x,1,2);let t=T(ev(x[0])),n=x[1]?Z(x[1]):1;n<0&&U(V);return l?t.slice(0,n):n?t.slice(-n):''},
part=(x,k)=>{h(x,1,1);let n=N(ev(x[0]));(n<61||n>2958465)&&U(M);let z=new Date((n-25569)*864e5);return z['getUTC'+['FullYear','Month','Date'][k]]()+(k==1)},
j=x=>{let v=ev(x[0]);e(v)&&U(v);v==null&&U(H);let q=G(x[1]);q||U(V);return[v,q]},
m=f=>x=>S(x,y=>y.length?f(...y):0),
F={SUM:x=>S(x,y=>f(y.reduce((a,b)=>a+b,0))),AVERAGE:x=>S(x,y=>y.length?f(y.reduce((a,b)=>a+b)/y.length):D),MIN:m(Math.min),MAX:m(Math.max),COUNT:x=>{let n=0;for(const y of x){let q=G(y);if(q)for(const v of A(q))v===+v&&n++;else try{const v=ev(y);v!=null&&(N(v),n++)}catch{}}return n},IF:x=>{h(x,2,3);return B(ev(x[0]))?ev(x[1]):x[2]?ev(x[2]):!1},VLOOKUP:x=>{h(x,3,4);const[v,q]=j(x);const c=Z(x[2]),p=x[3]?B(ev(x[3])):!0;c<1&&U(V);c>q[2]-q[0]+1&&U(R);const k=L(v,A(q,q[0]),+p);k<0&&U(H);return get(q[0]+c-1,q[1]+k)},INDEX:x=>{h(x,2,3);const q=G(x[0]);q||U(V);let r=Z(x[1]),c=1;if(x[2])c=Z(x[2]);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}(r<1||c<1)&&U(V);(r>q[3]-q[1]+1||c>q[2]-q[0]+1)&&U(R);return get(q[0]+c-1,q[1]+r-1)},MATCH:x=>{h(x,2,3);const[v,q]=j(x);let t=x[2]?Math.sign(Z(x[2])):1;(q[1]!=q[3]&&q[0]!=q[2])&&U(H);const k=L(v,A(q),t);return k+1||H},CONCAT:x=>x.map(y=>(G(y)?[...A(G(y))]:[ev(y)]).map(T).join('')).join(''),LEFT:x=>side(x,1),RIGHT:x=>side(x,0),LEN:x=>(h(x,1,1),T(ev(x[0])).length),DATE:x=>{h(x,3,3);const[y,m,d]=x.map(Z);(y<1900||y>9999)&&U(M);const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?M:s},YEAR:x=>part(x,0),MONTH:x=>part(x,1),DAY:x=>part(x,2)},
bin=(o,x,y)=>{if(o=='&')return T(x)+T(y);if('=<>'.includes(o[0])){e(x)&&U(x);e(y)&&U(y);const z=ord(x,y);return{'=':z==0,'<>':z!=0,'<':z<0,'>':z>0,'<=':z<=0,'>=':z>=0}[o]}let p=N(x),q=N(y);if(o<'/')return f(o=='+'?p+q:o=='-'?p-q:p*q);if(o=='/')return q?f(p/q):D;if(p==0)return q?q<0?D:0:M;return f(p**q)},
ev=n=>{let k=n[0];return k=='l'?n[1]:k=='g'?n[2]?get(n[1][0],n[1][1]):V:k=='f'?(F[n[1]]||(_=>U(Q)))(n[2]):bin(n[1],ev(n[2]),ev(n[3]))},
fmt=v=>e(v)?v.e:v==null?'0':v===!0?'TRUE':v===!1?'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
for(const l of t.split('\n'))if(l){let[ref,q]=l.split('\t'),c=ref.charCodeAt(0)&31,r=+ref.slice(1),x;if(q[0]=='='){x={a:P(q.slice(1)),d:E};o.push([ref,c,r])}else x={v:q[0]=="'"?q.slice(1):q=='TRUE'?!0:q=='FALSE'?!1:+q==q?+q:q};a[r*32+c]=x}
return o.map(z=>z[0]+'\t'+fmt(get(z[1],z[2]))+'\n').join('')};
fs.readdirSync(I).map(d=>{let p=O+'/'+d;fs.mkdirSync(p,{recursive:!0});fs.writeFileSync(p+'/values.txt',W(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))})
