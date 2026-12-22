// Only the offline importer reads WordPress. Production reads reviewed Git data.
const sanitize = require('sanitize-html');
const site = 'https://www.thecollingwoodpress.com';
const media = 'collingwoodblogs.hambonepublishers.com';
const trusted = new Set(['www.thecollingwoodpress.com','thecollingwoodpress.com',
  'www.ftc.gov','reportfraud.ftc.gov','ic3.gov','www.ibpa.org','sfwa.org',
  'kdp.amazon.com','help.ingramspark.com','www.acx.com','www.ingramspark.com',
  'www.bls.gov','www.arts.gov','www.law.cornell.edu','www.the-efa.org',
  'www.publishersweekly.com','www.audiopub.org','www.bowker.com','bisg.org',
  'www.bisg.org','www.pewresearch.org','publishers.org','go.authorsguild.org',
  'www.niemanlab.org','publishingperspectives.com','www.thriftbooks.com','yougov.com',
  'reedsy.com','www.shelf-awareness.com','www.forbes.com','janefriedman.com','www.wiley.com',
  'www.cnbc.com','advertising.amazon.com','www.goodreads.com','csulb.libguides.com',
  'www.uclaextension.edu','press.barnesandnoble.com','www.netgalley.com','insights.netgalley.com',
  'www.penguinrandomhouse.com','export.scholastic.com','www.harpercollins.com',
  'www.simonandschuster.com','www.marvel.com','imagecomics.com','www.darkhorse.com',
  'vaultcomics.com','idwpublishing.com','www.amazon.com','amazon.com','en.wikipedia.org',
  'www.ibpa-online.org','collaborate.princeton.edu','www.nature.com','spiegel.medill.northwestern.edu',
  'publishersweekly.com']);
const spam = /\b(casinos?|gambling|poker|bingo|sportsbook|jackpot|free[\s-]+spins?|slot[\s-]+(players?|games?|machines?)|sports[\s-]+betting|viagra|payday[\s-]+loans?)\b|cá cược|nhà cái|đặt cược/iu;
function safeURL(raw, image=false) {
  if (!raw || !/^(https?:\/\/|\/(?!\/)|#)/i.test(raw) || /[\s\\\u0000-\u001f]/.test(raw)) return '';
  try {
    const u = new URL(raw,site);
    if (u.port || u.username || u.password || spam.test(decodeURIComponent(u.href))) return '';
    if (image) return u.protocol==='https:' && u.hostname===media &&
      /^\/wp-content\/uploads\/[\w./%-]+\.(png|jpe?g|webp|gif|avif)$/i.test(u.pathname)
      ? u.origin + u.pathname : '';
    if (!trusted.has(u.hostname)) return '';
    u.protocol = 'https:';
    return raw.startsWith('#') ? raw : u.href;
  } catch { return ''; }
}
function cleanHTML(html, dropped = new Set()) {
  return sanitize(html, {
    allowedTags: ['p','h2','h3','h4','h5','h6','ul','ol','li','strong','b','i','em',
      'u','s','br','hr','a','blockquote','img','figure','figcaption','table','thead',
      'tbody','tfoot','tr','th','td','caption','sup','sub','code','pre','div','span'],
    allowedAttributes: {a:['href','rel'], img:['src','alt','loading'], td:['colspan','rowspan'],th:['colspan','rowspan']},
    allowedSchemes:['https'], allowProtocolRelative:false,
    transformTags: {
      a(tagName,attrs) {
        const href=safeURL(attrs.href);
        if (!href && attrs.href) dropped.add(attrs.href);
        return href ? {tagName,attribs:{href,rel:'noopener noreferrer'}} : {tagName:'span',attribs:{}};
      },
      img(tagName,attrs) {
        const src=safeURL(attrs.src,true);
        return {tagName,attribs:{src,alt:attrs.alt||'',loading:'lazy'}};
      },
    },
    exclusiveFilter: frame=>frame.tag==='img' && !frame.attribs.src,
  });
}
function prepare(p, dropped) {
  if (!Number.isSafeInteger(p.id) || p.id<1 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug) ||
      p.slug.length>180 || p.categories?.length!==1 || p.categories[0]!==1 ||
      ![p.date,p.modified].every(d=>typeof d==='string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d$/.test(d) && Number.isFinite(Date.parse(d))) ||
      typeof p.slug!=='string' || !p.title?.rendered || !p.content?.rendered || p.content.rendered.length>250000)
    throw Error('Invalid post, category or date');
  const plain = s=>sanitize(s,{allowedTags:[],allowedAttributes:{}});
  const title = plain(p.title.rendered);
  const excerpt = plain(p.excerpt.rendered);
  const body = cleanHTML(p.content.rendered,dropped);
  const words = (title+' '+plain(body)).normalize('NFKC');
  if (spam.test([p.slug,words,excerpt,p.content.rendered].join(' ')) ||
      !/book|publish|author|literar|writer|writ[ie]|manuscript|editing|memoir|novel/i.test(words) ||
      (words.match(/[a-z]/gi)||[]).length < (words.match(/\p{L}/gu)||[]).length*0.85)
    throw Error('Topic or language needs review');
  const image = safeURL(p._embedded?.['wp:featuredmedia']?.[0]?.source_url,true);
  return {id:p.id,slug:p.slug,date:p.date,modified:p.modified,title:{rendered:title},
    excerpt:{rendered:excerpt}, content:{rendered:body},
    _embedded:{'wp:featuredmedia':image?[{source_url:image}]:[]}};
}
module.exports={prepare,cleanHTML,safeURL};
