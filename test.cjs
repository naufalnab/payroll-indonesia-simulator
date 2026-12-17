const {readFileSync}=require('node:fs');
const {runInNewContext}=require('node:vm');
const assert=require('node:assert/strict');
const src=readFileSync(require('node:path').join(__dirname,'index.html'),'utf8').match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
runInNewContext(src+`
let count=0;
const a=calc(8500000,.0089);assert.equal(a.net,8003530);assert.equal(a.cost,9425650);assert.equal(a.tax,156470);count++;
const b=calc(8000000,.0089);assert.equal(b.net,7553772);assert.equal(b.tax,126228);count++;
const c=calc(8000000,.0089,'grossup');assert.equal(c.allowance,128150);assert.equal(c.net,7680000);count++;
const d=solve(8000000,.0089);assert.equal(d.net,8000000);assert.equal(d.g,8496252);count++;
for(const risk of [.0024,.0054,.0089,.0127,.0174]){
 for(let g=6000000;g<=10000000;g+=100000)for(const m of ['gross','grossup','nett']){
  const r=calc(g,risk,m);assert.equal(r.net+r.ee+r.tax+r.er,r.cost);
  if(m!=='gross')assert.equal(r.allowance,r.tax);count++;
 }
 for(let target=6000000;target<=9000000;target+=100000){
  const r=solve(target,risk);assert.ok(r.net>=target&&r.net<=target+5);assert.equal(calc(r.g,risk).net,r.net);count++;
 }
}
console.log(count+' scenarios passed');
`,{assert,console});
