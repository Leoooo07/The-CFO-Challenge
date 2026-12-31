const {test}=require('node:test')
const assert=require('node:assert/strict')
const source=require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('function draw()')[0]
const {calc,cases}=require('node:vm').runInNewContext(source+';({calc,cases})',{document:{getElementById:()=>null}})
const ok=[2,1,4,3,1,4]
test('correct releases and funding alternatives',()=>{
  assert.equal(calc(ok,0).paid,500000)
  assert.deepEqual([0,1,2].map(p=>calc(ok,p).cash),[100000,296000,391000])
  assert.deepEqual([0,1,2].map(p=>calc(ok,p).score),[70,100,80])
})
test('blanket approvals and blanket holds lose points',()=>{
  assert.equal(calc(Array(6).fill(1),0).cash,-355000)
  assert.equal(calc(Array(6).fill(2),1).score,30)
})
test('only one perfect board report across 12,288 possible rounds',()=>{
  let wins=0
  for(let i=0;i<4096;i++){
    const a=cases.map((_,j)=>1+((i>>(2*j))&3))
    for(let p=0;p<3;p++){
      const {score}=calc(a,p)
      assert.ok(score>=0 && score<=100)
      if(score===100)wins++
    }
  }
  assert.equal(wins,1)
})

// Keep expected evidence independent from the game data.
const investigation=require('node:fs').readFileSync(__dirname+'/investigation.html','utf8').split('<script>')[1].split('let mode=')[0]
const {grade,records,expected}=require('node:vm').runInNewContext(investigation+';({grade,records,expected})')
const findings=[
  ['AP-41',300000,3],['V-17',240000,5],['D-19',180000,1],
  ['E-09',60000,6],['S-30',150000,2],['G-68',270000,4]
].map(([ref,amt,act])=>({ref,amt,act}))
test('one discrepancy per file, six independent findings',()=>{
  records.forEach((r,i)=>{
    assert.equal(r.rows.filter(y=>y[2]!==y[3]).length,1)
    assert.equal(expected(r),findings[i].amt)
  })
  assert.equal(grade(findings).total,1200000)
  assert.equal(grade(findings).score,100)
  assert.equal(grade(Array(6).fill(null)).score,0)
})
test('offsetting mistakes cannot earn the reconciliation bonus',()=>{
  const a=structuredClone(findings)
  a[0].amt-=1000
  a[1].amt+=1000
  assert.equal(grade(a).total,1200000)
  assert.equal(grade(a).score,80)
})
test('wrong evidence and unsupported write-offs reduce score',()=>{
  for(const [i] of findings.entries()){
    const a=structuredClone(findings)
    a[i].act=7
    assert.equal(grade(a).score,85)
    a[i].ref='wrong'
    assert.equal(grade(a).score,80)
  }
})

test('board stress switches at the exact cash cushions without changing score',()=>{
 const {stress}=require('node:vm').runInNewContext(source+';({stress})',{document:{getElementById:()=>null}})
 for(const [i,limit] of [[1,96000],[2,191000]]){
   assert.equal(stress(ok,limit)[i].buffer,0)
   assert.equal(stress(ok,limit+1)[i].buffer,-1)
 }
 assert.equal(calc(ok,1).score,100)
})
