import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=x=>({e:x}),e=v=>v&&typeof v=='object'&&typeof v.e=='string',fl=Math.floor;
const TOK=/(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(src){const ts=[];let m,i=0;for(TOK.lastIndex=0;m=TOK.exec(src);)ts.push(m);
const op=v=>ts[i]?.[5]===v,bin=(n,o)=>()=>{let x=n();while(o.includes(ts[i]?.[5]))x=['b',ts[i++][5],x,n()];return x;};
const prim=()=>{const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]){const[p,q=p]=t[3].replace(/\$/g,'').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);return['g',{c1:p[0],r1:p[1],c2:q[0],r2:q[1]},p===q];}
if(t[4]){const w=t[4],x=[];if(!op('('))return({TRUE:['l',true],FALSE:['l',false]})[w]||['m',w];for(i++;!op(')');op(',')&&i++)x.push(cmp());i++;return['f',w,x];}
const x=cmp();i++;return x;};
const un=()=>(op('-')||op('+')?['n',ts[i++][5],un()]:prim());
const pct=()=>{let x=un();for(;op('%');i++)x=['p',x];return x;};
const cmp=bin(bin(bin(bin(bin(pct,'^'),'*/'),'+-'),'&'),'<><=>=');
return cmp();}
function workbook(text){const cells=new Map(),order=[],circ=new Set();
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={};
if(s[0]==='='){x.ast=parse(s.slice(1));order.push([ref,c,r]);}
else x.v=s[0]==="'"?s.slice(1):({TRUE:true,FALSE:false})[s]??(+s==s?+s:s);
cells.set(r*32+c,x);}
const K=f=>{if(circ.has(f))return 1;const s=new Set(),q=[f];
while(q.length){const y=q.pop(),a=[y.ast];
while(a.length){const n=a.pop();if(!Array.isArray(n))continue;
if(n[0]==='g'){const r=n[1];
for(let v=r.r1;v<=r.r2;v++)for(let u=r.c1;u<=r.c2;u++){const z=cells.get(v*32+u);
if(z&&z.ast){if(z===f)return circ.add(f),1;if(!s.has(z)){s.add(z);q.push(z);}}}}
else for(const x of n)a.push(x);}}
return 0;};
const get=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.ast||'v' in x)return x.v;if(K(x))return E('#CIRC!');
x.v=ev(x.ast);return x.v;};
const N=v=>{if(typeof v!='string')return e(v)?v:v===null?0:+v;
const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:E('#VALUE!');};
const T=v=>{if(typeof v!='number')return typeof v=='string'?v:v===null?'':e(v)?v:v?'TRUE':'FALSE';return String(+v.toPrecision(15));};
const B=v=>{if(typeof v!='string')return e(v)?v:+v!==0;
const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:E('#VALUE!');};
const rk=v=>({number:0,string:1})[typeof v]??2;
const w=v=>({number:0,string:''})[typeof v]??false;
const ord=(x,y)=>{x=x??w(y);y=y??w(x);
const p=rk(x),q=rk(y);if(p!==q)return p<q?-1:1;
if(p===1)x=x.toLowerCase(),y=y.toLowerCase();
return x<y?-1:x>y?1:0;};
const Z=x=>{const v=N(ev(x));return e(v)?v:Math.trunc(v);},G=n=>n[0]==='g'?n[1]:null;
const A=(q,c)=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let x=q.c1;x<=(c??q.c2);x++)o.push(get(x,r));return o;};
const S=x=>{const o=[];for(const n of x){const q=G(n);
if(q){for(const v of A(q)){if(e(v))return v;typeof v=='number'&&o.push(v);}}
else{const v=N(ev(n));if(e(v))return v;o.push(v);}}return o;};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];
if(x==null||e(x)||rk(x)!==rk(v))continue;const o=ord(x,v);
if(t===0){if(o===0)return k;}else if(o*t<=0)f=k;else break;}return f;};
const f=x=>isFinite(x)?x:E('#NUM!');
const U=(x,g)=>{const y=S(x);return e(y)?y:g(y);};
const side=(x,l)=>{if(x.length<1||x.length>2)return E('#VALUE!');
const t=T(ev(x[0]));if(e(t))return t;const n=x.length===2?Z(x[1]):1;if(e(n))return n;
if(n<0)return E('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n);};
const part=(x,k)=>{if(x.length!==1)return E('#VALUE!');
let n=N(ev(x[0]));if(e(n))return n;n=fl(n);
if(!(n>=61&&n<=2958465))return E('#NUM!');
const z=new Date((n-25569)*864e5).toISOString();return[+z.slice(0,4),+z.slice(5,7),+z.slice(8,10)][k];};
const F={
SUM:x=>U(x,y=>f(y.reduce((s,v)=>s+v,0))),
AVERAGE:x=>U(x,y=>y.length?f(y.reduce((s,v)=>s+v,0)/y.length):E('#DIV/0!')),
MIN:x=>U(x,y=>y.length?Math.min(...y):0),
MAX:x=>U(x,y=>y.length?Math.max(...y):0),
COUNT:x=>{let n=0;for(const y of x){const q=G(y);if(q){for(const v of A(q))if(typeof v=='number')n++;}else{
const v=ev(y);if(typeof v!='string'&&v!==null&&!e(v))n++;else if(typeof v=='string'&&!e(N(v)))n++;}}return n;},
IF:x=>{if(x.length<2||x.length>3)return E('#VALUE!');const c=B(ev(x[0]));if(e(c))return c;return c?ev(x[1]):x.length===3?ev(x[2]):false;},
VLOOKUP:x=>{if(x.length<3||x.length>4)return E('#VALUE!');
const v=ev(x[0]);if(e(v))return v;if(v===null)return E('#N/A');
const q=G(x[1]);if(!q)return E('#VALUE!');
const c=Z(x[2]);if(e(c))return c;const p=x.length===4?B(ev(x[3])):true;if(e(p))return p;
if(c<1)return E('#VALUE!');if(c>q.c2-q.c1+1)return E('#REF!');
const k=L(v,A(q,q.c1),p?1:0);
if(k<0)return E('#N/A');return get(q.c1+c-1,q.r1+k);},
INDEX:x=>{if(x.length<2||x.length>3)return E('#VALUE!');
const q=G(x[0]);if(!q)return E('#VALUE!');
let r=Z(x[1]);if(e(r))return r;let c=1;
if(x.length===3){c=Z(x[2]);if(e(c))return c;}else if(q.r1===q.r2&&q.c2>q.c1){c=r;r=1;}
if(r<1||c<1)return E('#VALUE!');if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return E('#REF!');
return get(q.c1+c-1,q.r1+r-1);},
MATCH:x=>{if(x.length<2||x.length>3)return E('#VALUE!');
const v=ev(x[0]);if(e(v))return v;if(v===null)return E('#N/A');
const q=G(x[1]);if(!q)return E('#VALUE!');
let t=1;if(x.length===3){t=Z(x[2]);if(e(t))return t;t=Math.sign(t);}
if(q.r1!==q.r2&&q.c1!==q.c2)return E('#N/A');
const k=L(v,A(q),t);return k<0?E('#N/A'):k+1;},
CONCAT:x=>{let s='';for(const y of x){const q=G(y);for(const v of q?A(q):[ev(y)]){const t=T(v);if(e(t))return t;s+=t;}}return s;},
LEFT:x=>side(x,1),RIGHT:x=>side(x,0),
LEN:x=>{if(x.length!==1)return E('#VALUE!');const t=T(ev(x[0]));return e(t)?t:t.length;},
DATE:x=>{if(x.length!==3)return E('#VALUE!');
const y=Z(x[0]);if(e(y))return y;const m=Z(x[1]);if(e(m))return m;const d=Z(x[2]);if(e(d))return d;
if(y<1900||y>9999)return E('#NUM!');
const o=y*12+(m-1),u=fl(o/12),s=Date.UTC(u,o-u*12,1)/864e5+25568+d;
if(!(s>=61&&s<=2958465))return E('#NUM!');return s;},
YEAR:x=>part(x,0),MONTH:x=>part(x,1),DAY:x=>part(x,2)};
function bin(o,x,y){if(o==='&'){const s=T(x),t=T(y);return e(s)?s:e(t)?t:s+t;}
if('=<>'.includes(o[0])){if(e(x))return x;if(e(y))return y;
const z=ord(x,y);return{'=':z===0,'<>':z!==0,'<':z<0,'>':z>0,'<=':z<=0,'>=':z>=0}[o];}
const p=N(x);if(e(p))return p;const q=N(y);if(e(q))return q;
if(o<'/')return f(o==='+'?p+q:o==='-'?p-q:p*q);
if(o==='/')return q===0?E('#DIV/0!'):f(p/q);
if(p===0)return q===0?E('#NUM!'):q<0?E('#DIV/0!'):0;
const z=p**q;return z!==z?E('#NUM!'):f(z);}
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[2]?get(n[1].c1,n[1].r1):E('#VALUE!');
if(k==='m')return E('#NAME?');
if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return e(x)?x:-x;}
if(k==='p'){const x=N(ev(n[1]));return e(x)?x:x/100;}
if(k==='f')return(F[n[1]]||(()=>E('#NAME?')))(n[2]);
return bin(n[1],ev(n[2]),ev(n[3]));}
const fmt=v=>e(v)?v.e:v===null?'0':v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):String(v);
return order.map(([a,b,c])=>a+'\t'+fmt(get(b,c))+'\n').join('');}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',workbook(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
