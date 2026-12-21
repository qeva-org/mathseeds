const fs = require('fs'), assert = require('assert/strict');
const E = {}, location = {hash:''}, window = {};
const history = {replaceState(a,b,c){location.hash=c}};
const document = {getElementById:k=>E[k]??={value:''}};
const script = fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const index = fs.readFileSync('INDEX.md','utf8');
eval(script + `
function check(hash, count) {
  location.hash='#'+hash;
  read();
  const expected = count+' of '+data.length+' seeds';
  assert.equal($('count').textContent, expected, hash);
  const cards = $('cards').innerHTML;
  save();
  read();
  assert.equal($('count').textContent, expected, hash);
  assert.equal($('cards').innerHTML, cards, hash);
}
const active = data.filter(x=>!x.answer).length;
check('', active);
check('status=all', data.length);
check('status=answered', data.length-active);
check('status=invalid', active);
const [front, archive] = index.split('## Answered');
assert.ok(archive);
for(const x of data) {
  const path = 'seeds/'+x.id.slice(2,5)+'/'+x.id+'.md';
  assert.ok((x.answer ? archive : front).includes('('+path+')'), path);
  assert.ok(!(x.answer ? front : archive).includes('('+path+')'), path);
  const src = fs.readFileSync(path,'utf8');
  assert.equal(Boolean(x.answer),src.includes('## Answer\\n'));
  check('q='+x.id, 1);
  const reader=$('reader');
  let opened=false;
  reader.showModal=()=>{opened=true};
  reader.close=()=>{opened=false};
  $('cards').onclick({target:{closest:()=>({dataset:{id:x.id}})}});
  assert.ok(opened);
  assert.ok(reader.innerHTML.includes('href="'+repo+x.id.slice(2,5)+'/'+x.id+'.md"'));
  assert.ok(reader.innerHTML.includes(esc(x.answer || x.step)));
  assert.equal(reader.innerHTML.includes('Proof &amp; citation') || reader.innerHTML.includes('Proof & citation'), Boolean(x.answer));
  $('close').onclick();
  assert.ok(!opened);
  check('status=active&q='+x.id, x.answer ? 0 : 1);
  check('status=answered&q='+x.id, x.answer ? 1 : 0);
}
// Keep the original 12-seed fixture stable as the collection grows.
const extra = data.splice(12);
assert.equal(data.length,12);
for(const [hash,count] of [['',12],['exclude=Deletion',6],['tags=Prime+parameter',0],['exclude=Prime+parameter',12],['lhs=n&op=≥&rhs=3',3],['rhs=n&op=>',1],['tags=Symmetric+domain',1],['lo=4&hi=4',1],['tags=Balance&tags=Deletion',3],['op=<&rhs=3',2],['op=<&rhs=3&extra=n|>|0',1]]) {
  check('status=all&'+hash,count);
}
data.push(...extra);
console.log('11 founding filter cases and status, index, ID and URL checks for '+data.length+' seeds passed');
`);
