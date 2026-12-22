// Fetch one explicit candidate. No credentials, publishing, bulk imports or automatic replacement.
const fs = require('node:fs');
const { prepare } = require('./blog-policy.cjs');
async function stage(slug) {
  if (process.env.BLOG_IMPORT_DISABLED === '1') throw Error('Blog import paused');
  if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length>180)
    throw Error('Usage: npm run blog:stage -- article-slug');
  const endpoint=new URL('https://collingwoodblogs.hambonepublishers.com/wp-json/wp/v2/posts');
  endpoint.search=new URLSearchParams({slug,status:'publish',_embed:'wp:featuredmedia',
    _fields:'id,slug,title,content,excerpt,date,modified,categories,_links,_embedded'}).toString();
  const response=await fetch(endpoint,{redirect:'error',signal:AbortSignal.timeout(15000)});
  if (!response.ok || !response.headers.get('content-type')?.includes('application/json'))
    throw Error('CMS response rejected: '+response.status);
  let size=0;
  const chunks=[];
  for await (const chunk of response.body) {
    size+=chunk.length;
    if (size>1500000) throw Error('Post response too large');
    chunks.push(chunk);
  }
  const posts=JSON.parse(Buffer.concat(chunks).toString());
  if (!Array.isArray(posts)||posts.length!==1||posts[0].slug!==slug) throw Error('No unique published match');
  const dropped=new Set();
  const candidate=prepare(posts[0],dropped);
  const dest='content/blog/'+slug+'.json';
  const saved=JSON.stringify(candidate,null,2)+'\n';
  if (fs.existsSync(dest)) {
    const current=fs.readFileSync(dest,'utf8');
    if (current===saved) return console.log('No changes.');
    if (JSON.parse(current).id!==candidate.id) throw Error('Unexpected post ID for existing slug');
    console.warn('Changed existing article. Inspect the full diff before approval.');
  } else if (Math.abs(Date.parse(candidate.date+'Z')-Date.now())>7*86400000) {
    console.warn('Date outside the last week. Check for backdating before approval.');
  }
  console.log('Unapproved links removed:',dropped.size);
  fs.mkdirSync('.blog-review',{recursive:true});
  fs.writeFileSync('.blog-review/'+slug+'.json',saved);
  console.log('Staged only. Review .blog-review/'+slug+'.json before copying into content/blog in a PR.');
}
stage(process.argv[2]).catch(error=>{console.error(error.message);process.exitCode=1});
