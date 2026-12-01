import fs from'fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},H={e:'#N/A'},M={e:'#NUM!'},Q={e:'#NAME?'},C={e:'#CIRC!'},e=v=>v?.e,fl=Math.floor,Y=(x,a,b)=>x.length<a||x.length>b,
N=v=>{if(typeof v!='string'){if(e(v))throw v;return+v}const m=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);if(!m)throw V;return m[5]?+m[1]/100:+m[1]},
T=v=>{if(typeof v=='number')return''+ +v.toPrecision(15);if(typeof v=='string')return v;if(v===null)return'';if(e(v))throw v;return v?'TRUE':'FALSE'},
B=v=>{if(typeof v!='string'){if(e(v))throw v;return +v!==0}return({TRUE:!0,FALSE:!1})[v.toUpperCase()]??(()=>{throw V})()},
rk=v=>({number:0,string:1})[typeof v]??2,
w=v=>({number:0,string:''})[typeof v]??!1,
ord=(x,y)=>{x??=w(y);y??=w(x);const d=rk(x)-rk(y);if(d)return d;if(rk(x)===1)x=x.toLowerCase(),y=y.toLowerCase();return(x>y)-(x<y)};
let S,J;
const TK=/(\d+\.?\d*)|"((?:[^"]|"")*)"|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|(\w+)/y,
X=(m=0)=>{let x=o();for(;;){const q=S.substr(J,2),o='<><=>='.includes(q)?q:S[J]||'',j='&+-*/^'.indexOf(o),p=o.length>1||'=<>'.includes(o)?1:j<0?0:j+2;if(!o||p<=m)break;J+=o.length;x=['b',o,x,X(p)]}return x},
o=()=>{let x=u();while(S[J]==='%')x=['p',x],J++;return x},
u=()=>'-+'.includes(S[J])?['n',S[J++],u()]:r(),
r=()=>{if(S[J]==='('){J++;const x=X();J++;return x}TK.lastIndex=J;const m=TK.exec(S);J+=m[0].length;if(m[1])return['l',+m[1]];if(m[2]!=null)return['l',m[2].replace(/""/g,'"')];if(m[3]){const[p,q=p]=m[3].replace(/\$/g,'').split(':').map(s=>[s.charCodeAt(0)&31,+s.slice(1)]);return['g',[p[0],p[1],q[0],q[1]],p===q]}const w=m[4];if(S[J]!=='(')return({TRUE:['l',!0],FALSE:['l',!1]})[w]||['m',w];J++;const x=[];for(;S[J]!==')';S[J]===','&&J++)x.push(X());J++;return['f',w,x]},
P=s=>(S=s,J=0,X())
const W=text=>{const cells=[],order=[],circ=new Set(),
K=f=>{if(circ.has(f))return 1;const s=new Set(),q=[f];while(q.length){const y=q.pop(),a=[y.ast];while(a.length){const n=a.pop();if(Array.isArray(n))if(n[0]==='g'){const[g,h,i,j]=n[1];for(let v=h;v<=j;v++)for(let u=g;u<=i;u++){const z=cells[v*32+u];if(z&&z.ast){if(z===f)return circ.add(f);if(!s.has(z))s.add(z),q.push(z)}}}else a.push(...n)}}return 0},
get=(c,r)=>{const x=cells[r*32+c];if(!x)return null;if(!x.ast||'v' in x)return x.v;if(K(x))return C;try{x.v=ev(x.ast)}catch(e){x.v=e}return x.v},
Z=x=>Math.trunc(N(ev(x))),
G=n=>n[0]==='g'?n[1]:null,
A=([a,b,c,d],e=c)=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=e;)o.push(get(x++,r));return o},
S=(x,g)=>{const o=[];for(const n of x){const q=G(n);if(q)for(const v of A(q)){if(e(v))throw v;typeof v=='number'&&o.push(v)}else o.push(N(ev(n)))}return g(o)},
L=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(x==null||e(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k;continue}if(o*t<=0)f=k;else break}return f},
f=x=>isFinite(x)?x:M,
side=(x,l)=>{if(Y(x,1,2))throw V;const t=T(ev(x[0])),n=x[1]?Z(x[1]):1;if(n<0)throw V;return l?t.slice(0,n):n?t.slice(-n):''},
part=(x,k)=>{if(Y(x,1,1))throw V;const n=fl(N(ev(x[0])));if(n<61||n>2958465)throw M;const z=new Date((n-25569)*864e5);return[z.getUTCFullYear(),z.getUTCMonth()+1,z.getUTCDate()][k]},
F={SUM:x=>S(x,y=>f(y.reduce((s,v)=>s+v,0))),AVERAGE:x=>S(x,y=>y.length?f(y.reduce((s,v)=>s+v,0)/y.length):D),MIN:x=>S(x,y=>y.length?Math.min(...y):0),MAX:x=>S(x,y=>y.length?Math.max(...y):0),COUNT:x=>{let n=0;for(const y of x){const q=G(y);if(q)for(const v of A(q))typeof v=='number'&&n++;else try{const v=ev(y);v!==null&&(N(v),n++)}catch{}}return n},IF:x=>{if(Y(x,2,3))throw V;const c=B(ev(x[0]));return c?ev(x[1]):x[2]?ev(x[2]):!1},VLOOKUP:x=>{if(Y(x,3,4))throw V;const v=ev(x[0]);if(e(v))throw v;if(v===null)throw H;const q=G(x[1]);if(!q)throw V;const c=Z(x[2]),p=x[3]?B(ev(x[3])):!0;if(c<1)throw V;if(c>q[2]-q[0]+1)throw R;const k=L(v,A(q,q[0]),+p);if(k<0)throw H;return get(q[0]+c-1,q[1]+k)},INDEX:x=>{if(Y(x,2,3))throw V;const q=G(x[0]);if(!q)throw V;let r=Z(x[1]),c=1;if(x[2])c=Z(x[2]);else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)throw V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw R;return get(q[0]+c-1,q[1]+r-1)},MATCH:x=>{if(Y(x,2,3))throw V;const v=ev(x[0]);if(e(v))throw v;if(v===null)throw H;const q=G(x[1]);if(!q)throw V;let t=1;if(x[2])t=Math.sign(Z(x[2]));if(q[1]!==q[3]&&q[0]!==q[2])throw H;const k=L(v,A(q),t);return k<0?H:k+1},CONCAT:x=>x.map(y=>{const q=G(y);return(q?A(q):[ev(y)]).map(T).join('')}).join(''),LEFT:x=>side(x,1),RIGHT:x=>side(x,0),LEN:x=>{if(Y(x,1,1))throw V;return T(ev(x[0])).length},DATE:x=>{if(Y(x,3,3))throw V;const[y,m,d]=x.map(Z);if(y<1900||y>9999)throw M;const o=y*12+m-1,u=fl(o/12),s=Date.UTC(u,o-u*12,1)/864e5+25568+d;return s<61||s>2958465?M:s},YEAR:x=>part(x,0),MONTH:x=>part(x,1),DAY:x=>part(x,2)},
bin=(o,x,y)=>{if(o==='&')return T(x)+T(y);if('=<>'.includes(o[0])){if(e(x))throw x;if(e(y))throw y;const z=ord(x,y);return{'=':z===0,'<>':z!==0,'<':z<0,'>':z>0,'<=':z<=0,'>=':z>=0}[o]}const p=N(x),q=N(y);if(o<'/')return f(o==='+'?p+q:o==='-'?p-q:p*q);if(o==='/')return q?f(p/q):D;if(p===0)return q?q<0?D:0:M;const z=p**q;return f(z)},
ev=n=>{const k=n[0];if(k==='l')return n[1];if(k==='g')return n[2]?get(n[1][0],n[1][1]):V;if(k==='m')throw Q;if(k==='n'){const v=ev(n[2]);return n[1]==='+'?v:-N(v)}if(k==='p')return N(ev(n[1]))/100;if(k==='f')return(F[n[1]]||(_=>{throw Q}))(n[2]);return bin(n[1],ev(n[2]),ev(n[3]))},
fmt=v=>e(v)?v.e:v===null?'0':v===!0?'TRUE':v===!1?'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)&31,r=+ref.slice(1),x={};if(s[0]==='='){x.ast=P(s.slice(1));order.push([ref,c,r])}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:+s==s?+s:s;cells[r*32+c]=x}
return order.map(z=>z[0]+'\t'+fmt(get(z[1],z[2]))+'\n').join('')};
fs.readdirSync(I).map(d=>{const p=O+'/'+d;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',W(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))})
