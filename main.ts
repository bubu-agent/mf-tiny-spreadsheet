import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const NT=/^([+-]?(?:\d+\.?\d*|\.\d+))(%?)$/;
const er=c=>({e:c}),isE=v=>v&&v.e!==undefined,fin=x=>isFinite(x)?x:er('#NUM!'),ck=(a,l,h)=>a.length<l||a.length>h;
function ps(src){const ts=[...src.matchAll(TOK)];let i=0;
const op=v=>ts[i]?.[5]===v,bn=(n,o)=>()=>{let a=n();while(o.includes(ts[i]?.[5]))a=[5,ts[i++][5],a,n()];return a};
const pr=()=>{const t=ts[i++];
if(t[1])return[0,+t[1]];
if(t[2])return[0,t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const m=t[3].match(/\$?([A-Z])\$?(\d+)(?::\$?([A-Z])\$?(\d+))?/),a=m[1].charCodeAt(0)-64,b=+m[2],c=m[3]?m[3].charCodeAt(0)-64:a,d=m[4]?+m[4]:b;return[1,Math.min(a,c),Math.min(b,d),Math.max(a,c),Math.max(b,d)]}
if(t[4]){const w=t[4].toUpperCase();
if(op('(')){i++;const a=[];while(!op(')')){a.push(cm());if(op(','))i++}i++;return[6,w,a]}
if(w==='TRUE'||w==='FALSE')return[0,w==='TRUE'];return[2,w]}
const e2=cm();i++;return e2};
const un=()=>{let a=op('-')?[3,ts[i++][5],un()]:op('+')?(i++,un()):pr();for(;op('%');i++)a=[4,0,a];return a};
let cm=un;for(const o of['^','*/','+-','&','<><=>='])cm=bn(cm,o);return cm()}
let C,M;
const vl=(c,r)=>{const x=C[r*32+c];if(!x||!x.f)return x?x.v:null;if(x.v===undefined){x.v=er('#CIRC!');x.v=ev(x.ast);x.v??=0}return x.v};
const tN=v=>typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?v?1:0:(M=NT.exec(v.trim()))?+M[1]/(M[2]?100:1):er('#VALUE!');
const tT=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const tB=v=>typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??er('#VALUE!');
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,bl=t=>typeof t=='number'?0:typeof t=='string'?'':false;
const or=(a,b)=>{if(a===null)a=bl(b);if(b===null)b=bl(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const lk=(v,l,t)=>{let f=-1,k=0;for(const x of l){const j=k++;if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=or(x,v);if(t===0){if(o===0)return j}else if(t===1?o<=0:o>=0)f=j;else break}return f};
const co=q=>{if(q[0]!==1)return[ev(q)];const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(vl(c,r));return o};
const nm=a=>{const o=[];for(const n of a){const vs=co(n),c=vs.find(v=>v&&v.e==='#CIRC!');if(c)return c;for(const v of vs){if(isE(v))return v;if(n[0]!==1){const u=tN(v);if(isE(u))return u;o.push(u)}else if(typeof v=='number')o.push(v)}}return o};
const gi=a=>{const v=tN(ev(a));return isE(v)?v:v|0};
const pt=(a,k)=>{if(ck(a,1,1))return er('#VALUE!');let n=tN(ev(a[0]));if(isE(n))return n;if((n|=0)<61||n>2958465)return er('#NUM!');return new Date((n-25569)*864e5)['getUTC'+['FullYear','Month','Date'][k]]()+(k===1)};
const sd=(a,l)=>{if(ck(a,1,2))return er('#VALUE!');const t=tT(ev(a[0]));if(isE(t))return t;const n=a.length===2?gi(a[1]):1;if(isE(n))return n;if(n<0)return er('#VALUE!');return l?t.slice(0,n):n?t.slice(-n):''};
const ag=(a,k)=>{const x=nm(a);if(isE(x))return x;let r=k<2?0:x.length?x[0]:0;for(const v of x)r=k<2?r+v:k===2?v<r?v:r:v>r?v:r;return k===0?fin(r):k===1?x.length?fin(r/x.length):er('#DIV/0!'):r};
const F={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a)for(const v of co(x)){if(x[0]===1){if(typeof v=='number')n++}else if(v!==null&&!isE(tN(v)))n++}return n},
IF:a=>{if(ck(a,2,3))return er('#VALUE!');const c=tB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(ck(a,3,4))return er('#VALUE!');const v=ev(a[0]);if(isE(v))return v;if(v===null)return er('#N/A');const q=a[1];if(q[0]!==1)return er('#VALUE!');const c=gi(a[2]);if(isE(c))return c;const p=a.length===4?tB(ev(a[3])):true;if(isE(p))return p;if(c<1)return er('#VALUE!');if(c>q[3]-q[1]+1)return er('#REF!');const k=lk(v,co([1,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?er('#N/A'):vl(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(ck(a,2,3))return er('#VALUE!');const q=a[0];if(q[0]!==1)return er('#VALUE!');let r=gi(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=gi(a[2]);if(isE(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return er('#VALUE!');if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return er('#REF!');return vl(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(ck(a,2,3))return er('#VALUE!');const v=ev(a[0]);if(isE(v))return v;if(v===null)return er('#N/A');const q=a[1];if(q[0]!==1)return er('#VALUE!');let t=a.length===3?gi(a[2]):1;if(isE(t))return t;t=Math.sign(t);if(q[2]!==q[4]&&q[1]!==q[3])return er('#N/A');const k=lk(v,co(q),t);return k<0?er('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a)for(const v of co(x)){const t=tT(v);if(isE(t))return t;s+=t}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ck(a,1,1))return er('#VALUE!');const t=tT(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(ck(a,3,3))return er('#VALUE!');const p=a.map(gi),[y,m,d]=p;const e=p.find(isE);if(e)return e;if(y<1900||y>9999)return er('#NUM!');const s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)return er('#NUM!');return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k<2)return k?n[3]+n[4]===n[1]+n[2]?vl(n[1],n[2]):er('#VALUE!'):n[1];
if(k===2)return er('#NAME?');
if(k===3||k===4){const v=ev(n[2]);const x=tN(v);return isE(x)?x:k===3?-x:x/100}
if(k===6)return(F[n[1]]||(_=>er('#NAME?')))(n[2]);
return bi(n[1],ev(n[2]),ev(n[3]))}
function bi(o,a,b){
if(o==='&'){const s=tT(a),t=tT(b);return isE(s)?s:isE(t)?t:s+t}
if('<=>'.includes(o[0])){if(isE(a))return a;if(isE(b))return b;const c=or(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
const x=tN(a),y=tN(b);if(isE(x))return x;if(isE(y))return y;
if(o==='/')return y===0?er('#DIV/0!'):fin(x/y);
if(o==='^'){const p=x**y;return x===0&&y===0?er('#NUM!'):x===0&&y<0?er('#DIV/0!'):fin(p)}
return fin(o=='+'?x+y:o=='-'?x-y:x*y)}
const fm=v=>isE(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
function wb(t){C=[];const Q=[];
for(const l of t.split('\n')){if(!l)continue;const[R,s]=l.split('\t'),c=R.charCodeAt(0)-64,r=+R.slice(1),x={c,r,R,f:s[0]==='='};x.f?(x.ast=ps(s.slice(1)),Q.push(x)):x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:s&&+s==s?+s:s;C[r*32+c]=x}
return Q.map(x=>x.R+'\t'+fm(vl(x.c,x.r))+'\n').join('')}
for(const d of f.readdirSync(I)){const p=O+'/'+d;f.mkdirSync(p,{recursive:true});f.writeFileSync(p+'/values.txt',wb(f.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
