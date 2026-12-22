const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {prepare,cleanHTML,safeURL}=require('./blog-policy.cjs');
const sample={id:10,slug:'writing-books',date:'2026-01-01T00:00:00',modified:'2026-01-01T00:00:00',
  title:{rendered:'Writing books'},excerpt:{rendered:'Book publishing'},categories:[1],
  content:{rendered:'<p>Book publishing guide</p>'}};
test('reject off-topic content, unknown categories and malformed paths',()=>{
  for (const change of [{slug:'uk-casino'},{categories:[99]},{slug:'../x'},
    {content:{rendered:'<p>Sports betting</p>'}},{title:{rendered:'Bingo'}}])
    assert.throws(()=>prepare({...sample,...change}));
});
test('strip active markup, hidden styling and unapproved destinations',()=>{
  const html=cleanHTML('<script>spam</script><iframe src="https://example.org"></iframe><a href="https://example.org" style="display:none">Text</a><p onclick="x">OK</p>');
  assert.equal(html,'<span>Text</span><p>OK</p>');
  for (const url of ['//example.org','https://www.thecollingwoodpress.com.example.org','javascript:void(0)'])
    assert.equal(safeURL(url),'');
  assert.equal(safeURL('/blogs/'),'https://www.thecollingwoodpress.com/blogs/');
});
test('all published files match the sanitized schema and have unique IDs',()=>{
  const ids=new Set();
  for (const file of fs.readdirSync('content/blog').filter(f=>f.endsWith('.json'))) {
    const post=JSON.parse(fs.readFileSync('content/blog/'+file));
    assert.equal(post.slug+'.json',file);
    assert.ok(!ids.has(post.id),file);
    ids.add(post.id);
    assert.ok(JSON.stringify(prepare({...post,categories:[1]}))===JSON.stringify(post),file);
  }
  assert.ok(ids.size);
});
test('no CMS fallbacks in public blog routes',()=>{
  for(const file of ['app/(site)/blogs/page.tsx','app/(site)/blogs/[slug]/page.tsx',
    'app/(site)/blog/[slug]/page.tsx','app/sitemap.ts'])
    assert.doesNotMatch(fs.readFileSync(file,'utf8'),/wp-json|rest_route|\bfetch\s*\(/i);
});
