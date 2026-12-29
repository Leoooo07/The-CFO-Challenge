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
