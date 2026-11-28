const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const root = process.cwd();
const resolve = Module._resolveFilename;
Module._resolveFilename = function (name, ...args) { return resolve.call(this, name.startsWith('@/') ? path.join(root, name.slice(2)) : name, ...args); };
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true } }).outputText, filename);
const originalLoad = Module._load;
Module._load = function(name, ...args) { return name === 'server-only' ? {} : originalLoad.call(this, name, ...args); }; 
const math = require('../lib/predict/math.ts');
const {validateStudy,validateBenchmarks} = require('../lib/predict/validation.ts');
const {samplePanel,eligiblePersonas} = require('../lib/predict/personas.ts');
const {ANCHORS} = require('../lib/predict/types.ts');
const {calibrate} = require('../lib/predict/benchmark.ts');
const {clusterReactions} = require('../lib/predict/clusters.ts');
const input = {name:'Test concept',category:'Snacks & beverages',channel:'Quick commerce',concepts:[{id:'a',name:'A',price:49,packSize:35,unit:'g',description:'A test concept'}],tiers:['Tier 1','Tier 2'],nccs:['A','B','C'],age:'all',sampleSize:5,mode:'demo',mapping:'paper',temperature:1,anchors:[...ANCHORS]};
math.probabilities([1,2,3,4,5],'paper',1).forEach((p,i)=>assert.ok(Math.abs(p-[0,.1,.2,.3,.4][i])<1e-12));
assert.deepEqual(math.probabilities([.1,.1,.1,.1,.1],'paper',1),[.2,.2,.2,.2,.2]);
for(const mapping of ['paper','softmax'])for(const t of [.01,.07,1,5]){
  const p=math.probabilities([-.9,-.3,.1,.4,.9],mapping,t);assert.ok(p.every(v=>Number.isFinite(v)&&v>=0));assert.ok(Math.abs(p.reduce((a,b)=>a+b,0)-1)<1e-10);
}
assert.throws(()=>math.probabilities([1,2,3,4,5],'paper',0));
assert.equal(math.cosine([1,0],[0,1]),0);assert.throws(()=>math.cosine([0,0],[1,1]));
assert.equal(math.ksSimilarity([1,2,3,4,5],[.2,.2,.2,.2,.2]),1);
assert.equal(math.ksSimilarity([1,1],[0,0,0,0,1]),0);
assert.equal(math.pearson([1,2],[1,2]),null);assert.equal(math.pearson([1,1,1],[1,2,3]),null);
assert.ok(Math.abs(math.pearson([1,2,3],[2,4,6])-1)<1e-12);
assert.equal(eligiblePersonas(input).length,20);assert.equal(eligiblePersonas({...input,tiers:['Tier 3']}).length,0);
assert.equal(samplePanel({...input,sampleSize:300}).length,300);
assert.throws(()=>validateStudy({...input,tiers:['Tier 3']}));assert.throws(()=>validateStudy({...input,sampleSize:301}));
assert.throws(()=>validateStudy({...input,concepts:[{...input.concepts[0],image:'https://example.com/private.png'}]}));
assert.throws(()=>validateBenchmarks([{conceptId:'a',ratings:[]}],['a']));
assert.throws(()=>validateBenchmarks([{conceptId:'a',ratings:[4.5]}],['a']));

async function main(){
  // All storage and provider integration tests run in an isolated temporary directory.
  process.chdir(fs.mkdtempSync(path.join(os.tmpdir(),'vyoma-predict-tests-')));
  const accounts=require(path.join(root,'lib/workspace-store.ts'));
  const buyer=await accounts.registerUser('credit-test@example.test','Credit test','test-only-password');assert.ok(buyer);assert.equal(accounts.studyCredits(buyer.id),0);
  assert.throws(()=>accounts.withStudyCredit(buyer.id,'paid-a',()=>true),/NO_STUDY_CREDITS/);
  const grant=()=>require('node:child_process').spawnSync(process.execPath,[path.join(root,'scripts/grant-predict-credits.cjs'),'--email',buyer.email,'--credits','1','--reference','test-invoice-1'],{encoding:'utf8'});
  assert.equal(grant().status,0);assert.equal(grant().status,0);assert.equal(accounts.studyCredits(buyer.id),1);
  assert.throws(()=>accounts.withStudyCredit(buyer.id,'paid-a',()=>{throw Error('Run already active')}),/already active/);assert.equal(accounts.studyCredits(buyer.id),1);
  assert.equal(accounts.withStudyCredit(buyer.id,'paid-a',()=>42),42);assert.equal(accounts.studyCredits(buyer.id),0);
  assert.equal(accounts.withStudyCredit(buyer.id,'paid-a',()=>43),43);assert.equal(accounts.studyCredits(buyer.id),0);assert.ok(accounts.studyCreditCovered(buyer.id,'paid-a'));assert.throws(()=>accounts.withStudyCredit(buyer.id,'paid-b',()=>true),/NO_STUDY_CREDITS/);
  const store = require(path.join(root,'lib/predict/store.ts'));
  const {executeStudy} = require(path.join(root,'lib/predict/engine.ts'));
  const saved=store.saveStudy('owner-a',validateStudy({...input,concepts:[input.concepts[0],{...input.concepts[0],id:'b',name:'B'}]}));
  assert.equal(store.study('owner-b',saved.id),undefined);
  store.startStudy('owner-a',saved.id);assert.throws(()=>store.startStudy('owner-a',saved.id));
  await executeStudy('owner-a',saved.id);
  const demo=store.study('owner-a',saved.id);assert.equal(demo.status,'completed');assert.equal(demo.result.reactions.length,10);assert.equal(demo.result.calibrated,false);
  assert.ok(demo.result.clusters.every(c=>c.method==='demo probability grouping'));
  const {generateTeardown,teardownKey}=require(path.join(root,'lib/predict/teardown.ts'));
  const teardown=await generateTeardown(demo,'a');
  assert.equal(teardown.source,'demo');assert.equal(teardown.top_drivers.length,3);
  for(const quote of teardown.verbatim_quotes){const row=demo.result.reactions.find(r=>r.id===quote.responseId);assert.ok(row);assert.ok(row.text.startsWith(quote.excerpt?quote.text.slice(0,-1):quote.text));assert.equal(quote.city,row.persona.city);}
  const cacheKey=teardownKey(demo,'a');assert.deepEqual(store.claimTeardown('owner-a',demo.id,cacheKey),{claimed:true});assert.deepEqual(store.claimTeardown('owner-a',demo.id,cacheKey),{pending:true});store.saveTeardown('owner-a',cacheKey,teardown);assert.deepEqual(store.claimTeardown('owner-a',demo.id,cacheKey).summary,teardown);assert.equal(store.claimTeardown('owner-b',demo.id,cacheKey).summary,undefined);
  await assert.rejects(()=>generateTeardown(demo,'missing'));
  const benchmark=[{conceptId:'a',ratings:[1,2,3,4,5]},{conceptId:'b',ratings:[3,4,4,5,4]}];
  const exported=path.join(process.cwd(),'study.json'), humanFile=path.join(process.cwd(),'human.json');fs.writeFileSync(exported,JSON.stringify(demo));fs.writeFileSync(humanFile,JSON.stringify(benchmark));
  const python=require('node:child_process').spawnSync('python',[path.join(root,'backend/predict/calibrate_ssr.py'),'--study',exported,'--human',humanFile,'--train','a'],{encoding:'utf8'});assert.equal(python.status,0,python.stderr);const pyReport=JSON.parse(python.stdout);assert.equal(pyReport.heldOut.rows.length,1);
  assert.throws(()=>calibrate(demo,benchmark,['a','b']));
  const calibrated=calibrate(demo,benchmark,['a']);assert.ok(Math.abs(pyReport.temperature-calibrated.temperature)<1e-10);assert.equal(calibrated.training.rows.length,1);assert.equal(calibrated.heldOut.rows.length,1);assert.equal(calibrated.heldOut.correlation,null);
  process.env.PREDICT_LIVE_ENABLED='true';process.env.OPENAI_API_KEY='test-only-not-a-key';process.env.PREDICT_CONCURRENCY='2';
  const originalFetch=global.fetch;let active=0,peak=0,reactions=0,embeddingCalls=0;
  global.fetch=async(url,options)=>{
    assert.ok(url.startsWith('https://api.openai.com/v1/'));
    const body=JSON.parse(options.body);active++;peak=Math.max(peak,active);await new Promise(r=>setTimeout(r,2));active--;
    if(url.endsWith('/embeddings')){embeddingCalls++;return Response.json({data:body.input.map((_,index)=>({index,embedding:body.input.length===5?[1-index*.2,index*.2]:[0,1]}))});}
    assert.equal(body.store,false);assert.equal(body.response_format.type,'json_object');reactions++;
    return Response.json({choices:[{message:{content:JSON.stringify({reaction:'I would consider this pack but would compare its value with my usual purchase.',drivers:['Convenience'],objections:['Price & value']})}}]});
  };
  try{
    const live=store.saveStudy('owner-a',validateStudy({...input,mode:'live'}));store.startStudy('owner-a',live.id);await executeStudy('owner-a',live.id);
    const result=store.study('owner-a',live.id);assert.equal(result.status,'completed');assert.equal(reactions,5);assert.equal(embeddingCalls,6);assert.ok(peak<=2);assert.equal(result.result.reactions[0].probabilities[4],Math.max(...result.result.reactions[0].probabilities));assert.ok(result.result.clusters.every(c=>c.method==='embedding cosine k-means'));
    const summaryPayload={headline_verdict:'Test the value proposition before committing to this pack.',top_drivers:['Convenience','Fits the routine','Clear format'],top_objections:['Price comparison','Current brand preference','Uncertain value'],quote_ids:result.result.reactions.slice(0,3).map(r=>r.id),actionable_recommendation:'Compare a smaller pack at the same unit price with real shoppers.'};
    let summaryCalls=0;global.fetch=async()=>{summaryCalls++;return Response.json({choices:[{message:{content:JSON.stringify(summaryPayload)}}]});};
    const liveSummary=await generateTeardown(result,'a');assert.equal(summaryCalls,1);assert.equal(liveSummary.source,'model');assert.equal(liveSummary.verbatim_quotes[0].text,result.result.reactions[0].text);
    summaryPayload.quote_ids[0]='fabricated-person';await assert.rejects(()=>generateTeardown(result,'a'),/valid recorded reactions/);
    global.fetch=async()=>Response.json({error:'Provider unavailable'},{status:401});
    const failed=store.saveStudy('owner-a',validateStudy({...input,mode:'live'}));store.startStudy('owner-a',failed.id);await executeStudy('owner-a',failed.id);assert.equal(store.study('owner-a',failed.id).status,'failed');assert.equal(store.study('owner-a',failed.id).result,undefined);
  }finally{global.fetch=originalFetch;process.chdir(root);}
  console.log('PASS: SSR mappings, KS CDFs, Pearson edge cases, panel coverage, validation, held-out calibration, owner isolation, duplicate-run protection, demo, mocked live generation/embedding/concurrency, clustering, and provider failure without demo fallback.');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
