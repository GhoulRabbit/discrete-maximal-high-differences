// Node.js, no dependencies. All assertions use integer arithmetic.
// Polynomial, cutoff and finite-period calculations in paper.tex.
// The analytic arguments in the paper are not formalized by these checks.
'use strict';
const assert = require('node:assert/strict');
const abs = x => x < 0n ? -x : x;
const N=100000n;
const powers=[19n,17n,32n,13n,28n,14n,12n];
const degrees=[1n,1n,1n,1n,2n,2n,3n];
const anchors=[-146000n,-132025n,-114078n,-80586n,-40773n,30274n,
               71875n,113875n,154847n,174089n,192652n];
const product=V => V.reduce((a,b)=>a*b,1n);
const evalProduct=V => product(V.map((y,j)=>y**powers[j]));
assert.equal(powers.reduce((s,e,j)=>s+e*degrees[j],0n),201n);
assert(evalProduct([4n,3n,2n,3n,2n,5n,15n])<2n**225n);
function factors(m) {
  return [m-2n*N,m+N,m,m-N,m*m-2n*N*N,m*m-m*N-N*N,
          m**3n-m*m*N-2n*m*N*N+N**3n];
}
let prev=null;
for(const m of anchors) {
  const V=factors(m);
  assert(300n*abs(evalProduct(V)) < N**201n);
  const D=[N,N,N,N,2n*m*N,(2n*m-N)*N,(3n*m*m-2n*m*N-2n*N*N)*N];
  const q=product(V);
  const s=V.reduce((y,v,i)=>y+powers[i]*D[i]*(q/v),0n);
  if(prev===null) assert(s*q<0n);
  else {
    assert(10n*abs(s)<abs(q));
    assert(product(prev)*q<0n); // a distinct root between successive anchors
  }
  prev=V;
}
assert(product(prev)*product(factors(199999n))>0n);
assert(4n**3n*250n<27n**3n);
assert((15n*115n*215n)**6n*250n<100n**18n);
// sqrt(2)<1.41422 and r/sigma>1.0064 in both cases.
assert(141422n**2n>2n*100000n**2n);
assert(345900n*10000n**2n>341422n*10064n**2n);
assert(214900n*10000n**2n>200000n*10064n**2n);
assert(10064n**32768n > 2n**295n*10000n**32768n);
assert(10064n*32768n**2n > 10000n*32769n**2n);
console.log("Exact integer checks passed for both polynomials and the order cutoff.");
// LCM of lengths 1,...,15. Averages below are integer multiples of 1/L.
const L=360360;
const W="11100100", X="00011011", H="1100";
const alt=v=>v.reduce((s,x,i)=>s+(i%2?-x:x),0);
const translate=(s,t)=>s.length===t.length&&(t+t).includes(s);
function periodic(w,op) {
  const q=w.length, a=Array.from(w,Number);
  return a.map((_,i)=>{
    let best=0;
    for(let l=0;l<q;l++) for(let r=0;r<q;r++){
      if((op==='C'&&l!==r)||(op==='L'&&r!==0))continue;
      let sum=0;
      for(let j=-l;j<=r;j++)sum+=a[(i+j+q)%q];
      assert.equal(L%(l+r+1),0);
      best=Math.max(best,(L/(l+r+1))*sum);
    }
    return best;
  });
}
const table=[
 [W,"U",[12,12,12,9,8,12,8,9],12,1,48],
 [X,"U",[130,120,130,195,195,156,195,195],195,1,60],
 [W,"C",[45,45,45,27,25,45,25,27],45,1,90],
 [X,"C",[325,360,325,585,585,468,585,585],585,89,2340],
 [H,"L",[6,6,4,3],6,1,24]
];
for (const [w,op,V,den] of table) {
  assert.deepEqual(periodic(w,op).map(x=>x*den),V.map(x=>x*L));
}
let total=0;
for(const q of [4,6,8]){
  let count=0;
  for(let word=0;word<2**q;word++){
    const w=word.toString(2).padStart(q,"0");
    if(alt(Array.from(w,Number))) continue;
    count++;
    for(const op of q===4?["L"]:["U","C"]){
      const v=periodic(w,op);
      const row=table.find(([u,o])=>o===op&&translate(w,u));
      const levels=Array.from(new Set(v)).sort((a,b)=>a-b);
      const betas=levels.map(t=>Math.abs(alt(v.map(x=>Math.max(t,x)))));
      const best=Math.max(...betas);
      if(!row)assert.equal(best,0);
      else {
        assert.equal(best*row[5],row[4]*L*q);
        if(translate(w,{U:W,C:X,L:H}[op])){
          assert.equal(betas[0],best);
          for(const b of betas.slice(1))assert(1000*(best-b)>=L*q);
        }
      }
      total++;
    }
  }
  assert.equal(count,{4:6,6:20,8:70}[q]);
}
console.log("Exact periodic averages and all clipping knots passed for "+total+" balanced word/operator pairs.");

