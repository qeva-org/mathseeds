const fs=require('fs'), assert=require('assert');
const E={},location={hash:''},window={},history={replaceState(a,b,c){location.hash=c}},document={getElementById:k=>E[k]??={value:''}};
eval(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+`
for(const [hash,count] of [['',12],['exclude=Deletion',6],['tags=Prime+parameter',0],['exclude=Prime+parameter',12],['lhs=n&op=≥&rhs=3',3],['rhs=n&op=>',1],['tags=Symmetric+domain',1],['lo=4&hi=4',1],['tags=Balance&tags=Deletion',3],['op=<&rhs=3',2],['op=<&rhs=3&extra=n|>|0',1]]){
 location.hash='#'+hash;read();assert.equal($('count').textContent,count+' of 12 seeds',hash);save();read();assert.equal($('count').textContent,count+' of 12 seeds')
}
console.log('11 filters and URL roundtrips passed')`)
