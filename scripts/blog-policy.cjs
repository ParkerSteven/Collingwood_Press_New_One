// Only the offline importer reads WordPress. Production reads reviewed Git data.
const sanitize = require('sanitize-html');

const site = 'https://www.thecollingwoodpress.com';
const media = 'collingwoodblogs.hambonepublishers.com';

const BLOG_LIMITS = Object.freeze({
  MAX_SLUG_LENGTH: 250,
  MAX_CONTENT_LENGTH: 300_000,
  MAX_API_RESPONSE_BYTES: 3_000_000,
  API_TIMEOUT_MS: 30_000,
  REVALIDATE_SECONDS: 60,
  POSTS_PER_PAGE: 12,
  MAX_COLLECTION_PAGES: 10,
});

const APPROVED_CATEGORY_IDS = Object.freeze(new Set([
  1,  // Uncategorized
  13, // Book Publishing
  14, // Book Marketing
  15, // Book Editing
  16, // Ghostwriting
  17, // Audiobook Production
  18, // Book Design & Formatting
  19, // Publishing Industry Insights
  20, // Author Branding
  21, // Writing Tips
  22, // Seasonal Reads
]));

const ALLOWED_TAGS = Object.freeze([
  'p', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'strong', 'b', 'i', 'em',
  'u', 's', 'br', 'hr', 'a', 'blockquote', 'img', 'figure', 'figcaption', 'table', 'thead',
  'tbody', 'tfoot', 'tr', 'th', 'td', 'caption', 'sup', 'sub', 'code', 'pre', 'div', 'span',
  'details', 'summary', 'button',
]);

const ALLOWED_ATTRIBUTES = Object.freeze({
  a: ['href', 'rel'],
  img: ['src', 'alt', 'loading'],
  td: ['colspan', 'rowspan'],
  th: ['colspan', 'rowspan', 'scope'],
  details: ['open', 'aria-label', 'aria-labelledby'],
  summary: ['aria-expanded', 'aria-controls', 'aria-label', 'role'],
  button: ['type', 'aria-expanded', 'aria-controls', 'aria-label', 'disabled'],
});

const trusted = new Set([
  'www.thecollingwoodpress.com', 'thecollingwoodpress.com',
  'www.ftc.gov', 'reportfraud.ftc.gov', 'ic3.gov', 'www.ibpa.org', 'sfwa.org',
  'kdp.amazon.com', 'help.ingramspark.com', 'www.acx.com', 'www.ingramspark.com',
  'www.bls.gov', 'www.arts.gov', 'www.law.cornell.edu', 'www.the-efa.org',
  'www.publishersweekly.com', 'www.audiopub.org', 'www.bowker.com', 'bisg.org',
  'www.bisg.org', 'www.pewresearch.org', 'publishers.org', 'go.authorsguild.org',
  'www.niemanlab.org', 'publishingperspectives.com', 'www.thriftbooks.com', 'yougov.com',
  'reedsy.com', 'www.shelf-awareness.com', 'www.forbes.com', 'janefriedman.com', 'www.wiley.com',
  'www.cnbc.com', 'advertising.amazon.com', 'www.goodreads.com', 'csulb.libguides.com',
  'www.uclaextension.edu', 'press.barnesandnoble.com', 'www.netgalley.com', 'insights.netgalley.com',
  'www.penguinrandomhouse.com', 'export.scholastic.com', 'www.harpercollins.com',
  'www.simonandschuster.com', 'www.marvel.com', 'imagecomics.com', 'www.darkhorse.com',
  'vaultcomics.com', 'idwpublishing.com', 'www.amazon.com', 'amazon.com', 'en.wikipedia.org',
  'www.ibpa-online.org', 'collaborate.princeton.edu', 'www.nature.com', 'spiegel.medill.northwestern.edu',
  'publishersweekly.com',
]);

const spam = /\b(casinos?|gambling|poker|bingo|sportsbook|jackpot|free[\s-]+spins?|slot[\s-]+(players?|games?|machines?)|sports[\s-]+betting|viagra|payday[\s-]+loans?)\b|cá cược|nhà cái|đặt cược/iu;

const plainText = (value) =>
  typeof value === 'string'
    ? sanitize(value, { allowedTags: [], allowedAttributes: {} })
    : '';

const trimmedPlainText = (value) => plainText(value).trim();

function sanitizeAriaAttrs(attrs) {
  const safe = {};
  if (typeof attrs['aria-label'] === 'string' && attrs['aria-label'].trim()) {
    safe['aria-label'] = trimmedPlainText(attrs['aria-label']).slice(0, 250);
  }
  if (typeof attrs['aria-labelledby'] === 'string' && /^[a-zA-Z0-9_:\-\s]+$/.test(attrs['aria-labelledby'].trim())) {
    safe['aria-labelledby'] = attrs['aria-labelledby'].trim();
  }
  if (attrs['aria-expanded'] === 'true' || attrs['aria-expanded'] === 'false') {
    safe['aria-expanded'] = attrs['aria-expanded'];
  }
  if (typeof attrs['aria-controls'] === 'string' && /^[a-zA-Z0-9_-]+$/.test(attrs['aria-controls'].trim())) {
    safe['aria-controls'] = attrs['aria-controls'].trim();
  }
  return safe;
}

function safeURL(raw, image = false) {
  if (!raw || !/^(https?:\/\/|\/(?!\/)|#)/i.test(raw) || /[\s\\\u0000-\u001f]/.test(raw)) return '';
  try {
    const u = new URL(raw, site);
    if (u.port || u.username || u.password || spam.test(decodeURIComponent(u.href))) return '';
    if (image) {
      return u.protocol === 'https:' && u.hostname === media &&
        /^\/wp-content\/uploads\/[\w./%-]+\.(png|jpe?g|webp|gif|avif)$/i.test(u.pathname)
        ? u.origin + u.pathname : '';
    }
    if (!trusted.has(u.hostname)) return '';
    u.protocol = 'https:';
    return raw.startsWith('#') ? raw : u.href;
  } catch { return ''; }
}

function safeMediaOrAvatarURL(raw, allowGravatar = false) {
  if (!raw || typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  // Upgrade http:// strictly on the known WordPress media host (Yoast sometimes emits http://)
  const upgraded = trimmed.replace(
    new RegExp(`^http://${media.replace(/\./g, '\\.')}(?=/)`, 'i'),
    `https://${media}`
  );
  const mediaUrl = safeURL(upgraded, true);
  if (mediaUrl) return mediaUrl;
  if (!allowGravatar) return '';
  try {
    const u = new URL(upgraded);
    if (u.protocol === 'https:' && u.hostname === 'secure.gravatar.com' &&
        !u.port && !u.username && !u.password &&
        /^\/avatar\/[a-f0-9]+$/i.test(u.pathname)) {
      return u.origin + u.pathname + u.search;
    }
  } catch { /* ignore */ }
  return '';
}

/**
 * Converts common WordPress JavaScript-dependent FAQ/accordion structures
 * into safe native <details>/<summary> HTML before full sanitization.
 */
function convertAccordionsToDetails(html) {
  if (typeof html !== 'string' || !html) return '';
  let result = html;

  // 1. Yoast SEO FAQ block items
  result = result.replace(
    /<div\b[^>]*class=["'][^"']*\bschema-faq-section\b[^"']*["'][^>]*>\s*<strong\b[^>]*class=["'][^"']*\bschema-faq-question\b[^"']*["'][^>]*>([\s\S]*?)<\/strong>\s*<p\b[^>]*class=["'][^"']*\bschema-faq-answer\b[^"']*["'][^>]*>([\s\S]*?)<\/p>\s*<\/div>/gi,
    (_m, question, answer) => `<details><summary>${question.trim()}</summary><div><p>${answer.trim()}</p></div></details>`
  );

  // 2. Generic FAQ/accordion items using a question/button header followed by an answer/panel div
  result = result.replace(
    /<div\b[^>]*class=["'][^"']*\b(?:accordion-item|faq-item)\b[^"']*["'][^>]*>\s*<(button|h[3-6]|div)\b[^>]*>([\s\S]*?)<\/\1>\s*<div\b[^>]*class=["'][^"']*\b(?:accordion-content|accordion-body|accordion-panel|faq-answer|answer)\b[^"']*["'][^>]*>([\s\S]*?)<\/div>\s*<\/div>/gi,
    (_m, _tag, question, answer) => `<details><summary>${question.trim()}</summary><div>${answer.trim()}</div></details>`
  );

  // 3. Button with aria-controls immediately followed by the controlled panel element
  result = result.replace(
    /<button\b[^>]*\baria-controls=["']([a-zA-Z0-9_-]+)["'][^>]*>([\s\S]*?)<\/button>\s*<div\b[^>]*\bid=["']\1["'][^>]*>([\s\S]*?)<\/div>/gi,
    (_m, _id, question, answer) => `<details><summary>${question.trim()}</summary><div>${answer.trim()}</div></details>`
  );

  return transformFaqSections(result).html;
}

function cleanHTML(html, dropped = new Set()) {
  const normalized = convertAccordionsToDetails(html);
  return sanitize(normalized, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: ALLOWED_ATTRIBUTES,
    allowedSchemes: ['https'],
    allowProtocolRelative: false,
    transformTags: {
      a(tagName, attrs) {
        const href = safeURL(attrs.href);
        if (!href && attrs.href) dropped.add(attrs.href);
        return href ? { tagName, attribs: { href, rel: 'noopener noreferrer' } } : { tagName: 'span', attribs: {} };
      },
      img(tagName, attrs) {
        const src = safeURL(attrs.src, true);
        return { tagName, attribs: { src, alt: attrs.alt || '', loading: 'lazy' } };
      },
      th(tagName, attrs) {
        const attribs = {};
        if (attrs.colspan && /^\d+$/.test(attrs.colspan)) attribs.colspan = attrs.colspan;
        if (attrs.rowspan && /^\d+$/.test(attrs.rowspan)) attribs.rowspan = attrs.rowspan;
        if (['row', 'col', 'rowgroup', 'colgroup'].includes(attrs.scope)) attribs.scope = attrs.scope;
        return { tagName, attribs };
      },
      details(tagName, attrs) {
        const attribs = sanitizeAriaAttrs(attrs);
        if (Object.prototype.hasOwnProperty.call(attrs, 'open') && attrs.open !== 'false') {
          attribs.open = 'open';
        }
        return { tagName, attribs };
      },
      summary(tagName, attrs) {
        const attribs = sanitizeAriaAttrs(attrs);
        if (attrs.role === 'button') attribs.role = 'button';
        return { tagName, attribs };
      },
      button(tagName, attrs) {
        const attribs = {
          ...sanitizeAriaAttrs(attrs),
          type: 'button',
        };
        if (Object.prototype.hasOwnProperty.call(attrs, 'disabled') && attrs.disabled !== 'false') {
          attribs.disabled = 'disabled';
        }
        return { tagName, attribs };
      },
    },
    exclusiveFilter: frame => frame.tag === 'img' && !frame.attribs.src,
  });
}

function normalizeForMatch(text) {
  return plainText(text)
    .toLowerCase()
    .replace(/[\u2018\u2019']/g, "'")
    .replace(/[\u201c\u201d"]/g, '"')
    .replace(/&#(?:8217|x2019);/gi, "'")
    .replace(/^\s*\d+[.)]\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function transformFaqSections(html) {
  const headingRegex = /<h([2-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi;
  const headings = [];
  let match;
  while ((match = headingRegex.exec(html)) !== null) {
    headings.push({
      level: Number(match[1]),
      inner: match[2],
      text: normalizeForMatch(match[2]),
      start: match.index,
      end: headingRegex.lastIndex,
    });
  }

  const replacements = [];
  const faqs = [];
  const seen = new Set();
  for (let sectionIndex = 0; sectionIndex < headings.length; sectionIndex++) {
    const section = headings[sectionIndex];
    if (!/^(?:faqs?|frequently asked questions)$/.test(section.text)) continue;

    let sectionEndIndex = sectionIndex + 1;
    while (
      sectionEndIndex < headings.length &&
      headings[sectionEndIndex].level > section.level
    ) {
      sectionEndIndex++;
    }

    for (let questionIndex = sectionIndex + 1; questionIndex < sectionEndIndex; questionIndex++) {
      const questionHeading = headings[questionIndex];
      if (questionHeading.level !== section.level + 1) continue;

      let answerEndIndex = questionIndex + 1;
      while (
        answerEndIndex < sectionEndIndex &&
        headings[answerEndIndex].level > questionHeading.level
      ) {
        answerEndIndex++;
      }

      const answerEnd = answerEndIndex < headings.length
        ? headings[answerEndIndex].start
        : html.length;
      const answerHtml = html.slice(questionHeading.end, answerEnd);
      const question = trimmedPlainText(questionHeading.inner);
      const answer = trimmedPlainText(answerHtml);
      const normalizedQuestion = normalizeForMatch(question);
      if (
        !question ||
        !answer ||
        !normalizedQuestion ||
        seen.has(normalizedQuestion) ||
        spam.test(`${question} ${answer}`)
      ) {
        continue;
      }

      seen.add(normalizedQuestion);
      faqs.push({ question, answer });
      replacements.push({
        start: questionHeading.start,
        end: answerEnd,
        value: `<details><summary>${questionHeading.inner}</summary><div>${answerHtml}</div></details>`,
      });
    }
    sectionIndex = sectionEndIndex - 1;
  }

  let transformed = html;
  for (const replacement of replacements.reverse()) {
    transformed =
      transformed.slice(0, replacement.start) +
      replacement.value +
      transformed.slice(replacement.end);
  }
  return { html: transformed, faqs };
}

function normalizeFaqItems(value) {
  const candidates = Array.isArray(value)
    ? value
    : value && typeof value === 'object'
      ? [value]
      : [];
  return candidates
    .map((item) => ({
      question: trimmedPlainText(item?.question ?? item?.faq_question ?? item?.title),
      answer: trimmedPlainText(item?.answer ?? item?.faq_answer ?? item?.content),
    }))
    .filter((item) => item.question && item.answer && !spam.test(`${item.question} ${item.answer}`));
}

function getFaqFieldItems(post) {
  return [
    post?.faq,
    post?.faqs,
    post?.acf?.faq,
    post?.acf?.faqs,
    post?.meta?.faq,
    post?.meta?.faqs,
  ].flatMap(normalizeFaqItems);
}

function extractYoastBlockFaqs(rawHtml, cleanBodyHtml) {
  if (typeof rawHtml !== 'string' || !/schema-faq-section/i.test(rawHtml)) return [];
  const visibleText = normalizeForMatch(cleanBodyHtml);
  const blockRegex =
    /<div\b[^>]*class=["'][^"']*\bschema-faq-section\b[^"']*["'][^>]*>\s*<strong\b[^>]*class=["'][^"']*\bschema-faq-question\b[^"']*["'][^>]*>([\s\S]*?)<\/strong>\s*<p\b[^>]*class=["'][^"']*\bschema-faq-answer\b[^"']*["'][^>]*>([\s\S]*?)<\/p>\s*<\/div>/gi;
  const faqs = [];
  let match;
  while ((match = blockRegex.exec(rawHtml)) !== null) {
    const question = trimmedPlainText(match[1]);
    const answer = trimmedPlainText(match[2]);
    if (!question || !answer || spam.test(question + ' ' + answer)) continue;
    if (!visibleText.includes(normalizeForMatch(question))) continue;
    faqs.push({ question, answer });
  }
  return faqs;
}

/**
 * Extracts verified FAQPage Q&A pairs from inline JSON-LD scripts or Yoast FAQ
 * blocks inside WordPress content ONLY when the question text is visibly present
 * in the sanitized article HTML. Never returns raw script tags or fabricated entries.
 */
function extractVerifiedFaqs(rawHtml, cleanBodyHtml) {
  if (typeof rawHtml !== 'string') return [];
  const visibleText = normalizeForMatch(cleanBodyHtml);
  const seen = new Set();
  const faqs = [];

  if (/application\/ld\+json/i.test(rawHtml)) {
    const scriptRegex = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
    let match;

    while ((match = scriptRegex.exec(rawHtml)) !== null) {
      let parsed;
      try {
        parsed = JSON.parse(match[1].trim());
      } catch {
        continue;
      }

      const candidates = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed?.['@graph'])
          ? parsed['@graph']
          : [parsed];

      for (const node of candidates) {
        if (node?.['@type'] !== 'FAQPage' || !Array.isArray(node.mainEntity)) continue;
        for (const item of node.mainEntity) {
          if (item?.['@type'] !== 'Question') continue;
          const question = trimmedPlainText(item.name);
          const answer = trimmedPlainText(item.acceptedAnswer?.text);
          if (!question || !answer) continue;
          if (spam.test(question + ' ' + answer)) continue;
          const normQ = normalizeForMatch(question);
          if (!normQ || seen.has(normQ)) continue;
          // Only emit FAQ structured data if the question is actually visible on the page.
          if (!visibleText.includes(normQ)) continue;
          seen.add(normQ);
          faqs.push({ question, answer });
        }
      }
    }
  }

  // Also extract Yoast Gutenberg FAQ blocks when present.
  for (const item of extractYoastBlockFaqs(rawHtml, cleanBodyHtml)) {
    const normQ = normalizeForMatch(item.question);
    if (!normQ || seen.has(normQ)) continue;
    seen.add(normQ);
    faqs.push(item);
  }

  return faqs;
}

function sanitizeYoast(yoast) {
  if (!yoast || typeof yoast !== 'object') return undefined;
  const result = {};
  for (const key of ['title', 'description', 'og_title', 'og_description', 'twitter_title', 'twitter_description', 'author']) {
    if (typeof yoast[key] === 'string') {
      const cleaned = trimmedPlainText(yoast[key]);
      if (cleaned) result[key] = cleaned;
    }
  }
  if (Array.isArray(yoast.og_image) && yoast.og_image.length > 0) {
    const safeImages = yoast.og_image
      .map((img) => {
        const url = safeMediaOrAvatarURL(img?.url, false);
        if (!url) return null;
        const entry = { url };
        if (Number.isSafeInteger(img.width) && img.width > 0) entry.width = img.width;
        if (Number.isSafeInteger(img.height) && img.height > 0) entry.height = img.height;
        if (typeof img.type === 'string' && /^image\/(png|jpeg|webp|gif|avif)$/.test(img.type)) {
          entry.type = img.type;
        }
        return entry;
      })
      .filter(Boolean);
    if (safeImages.length > 0) result.og_image = safeImages;
  }
  // Intentionally omit robots (WP subdomain emits noindex), og_url, og_site_name, and raw schema.
  return Object.keys(result).length > 0 ? result : undefined;
}

function sanitizeTerms(rawTerms) {
  if (!Array.isArray(rawTerms)) return undefined;
  const groups = rawTerms.map((group) => {
    if (!Array.isArray(group)) return [];
    return group
      .map((term) => {
        if (!term || typeof term !== 'object') return null;
        const name = trimmedPlainText(term.name);
        const slug = typeof term.slug === 'string' && /^[a-z0-9-]+$/.test(term.slug) ? term.slug : '';
        if (!name || !slug) return null;
        if (term.taxonomy === 'category' && Number.isSafeInteger(term.id) && !APPROVED_CATEGORY_IDS.has(term.id)) {
          return null;
        }
        const entry = {};
        if (Number.isSafeInteger(term.id) && term.id > 0) entry.id = term.id;
        entry.name = name;
        entry.slug = slug;
        if (term.taxonomy === 'category' || term.taxonomy === 'post_tag') {
          entry.taxonomy = term.taxonomy;
        }
        return entry;
      })
      .filter(Boolean);
  });
  return groups.some((g) => g.length > 0) ? groups : undefined;
}

function sanitizeAuthor(embeddedAuthor, yoastAuthorName) {
  const first = Array.isArray(embeddedAuthor) ? embeddedAuthor[0] : undefined;
  const name = trimmedPlainText(first?.name) || trimmedPlainText(yoastAuthorName);
  if (!name) return undefined;
  const author = {};
  if (Number.isSafeInteger(first?.id) && first.id > 0) author.id = first.id;
  author.name = name;
  const description = trimmedPlainText(first?.description);
  if (description) author.description = description;
  if (first?.avatar_urls && typeof first.avatar_urls === 'object') {
    const avatars = {};
    for (const [size, rawUrl] of Object.entries(first.avatar_urls)) {
      if (!/^\d{1,3}$/.test(size)) continue;
      const safe = safeMediaOrAvatarURL(rawUrl, true);
      if (safe) avatars[size] = safe;
    }
    if (Object.keys(avatars).length > 0) author.avatar_urls = avatars;
  }
  return [author];
}

function isValidSlug(slug) {
  return typeof slug === 'string' &&
    slug.length > 0 &&
    slug.length <= BLOG_LIMITS.MAX_SLUG_LENGTH &&
    /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug);
}

function prepare(p, dropped) {
  if (p && p.status !== undefined && p.status !== 'publish') {
    throw Error(`Post status rejected: ${String(p.status)}`);
  }

  const hasValidCategories = Array.isArray(p?.categories) &&
    p.categories.length >= 1 &&
    p.categories.every((id) => Number.isSafeInteger(id) && APPROVED_CATEGORY_IDS.has(id));

  if (!p || !Number.isSafeInteger(p.id) || p.id < 1 || !isValidSlug(p.slug) ||
      !hasValidCategories ||
      ![p.date, p.modified].every(d => typeof d === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d$/.test(d) && Number.isFinite(Date.parse(d))) ||
      !p.title?.rendered || !p.content?.rendered) {
    throw Error('Invalid post, category or date');
  }
  if (p.content.rendered.length > BLOG_LIMITS.MAX_CONTENT_LENGTH) {
    throw Error(`Post content exceeds maximum length of ${BLOG_LIMITS.MAX_CONTENT_LENGTH} characters`);
  }

  const title = plainText(p.title.rendered);
  const excerpt = plainText(p.excerpt?.rendered || '');
  const contentFaqs = transformFaqSections(p.content.rendered).faqs;
  const body = cleanHTML(p.content.rendered, dropped);
  const words = (title + ' ' + plainText(body)).normalize('NFKC');
  if (spam.test([p.slug, words, excerpt, p.content.rendered].join(' ')) ||
      !/book|publish|author|literar|writer|writ[ie]|manuscript|editing|memoir|novel/i.test(words) ||
      (words.match(/[a-z]/gi) || []).length < (words.match(/\p{L}/gu) || []).length * 0.85) {
    throw Error('Topic or language needs review');
  }

  const featuredMedia = p._embedded?.['wp:featuredmedia']?.[0];
  const image = safeURL(featuredMedia?.source_url, true);
  const altText = trimmedPlainText(featuredMedia?.alt_text);
  const mediaEntry = image
    ? (altText ? { source_url: image, alt_text: altText } : { source_url: image })
    : null;

  const embedded = { 'wp:featuredmedia': mediaEntry ? [mediaEntry] : [] };
  const yoast = sanitizeYoast(p.yoast_head_json);
  const author = sanitizeAuthor(p._embedded?.author, yoast?.author);
  if (author) embedded.author = author;
  const terms = sanitizeTerms(p._embedded?.['wp:term']);
  if (terms) embedded['wp:term'] = terms;

  const prepared = {
    id: p.id,
    slug: p.slug,
    date: p.date,
    modified: p.modified,
    title: { rendered: title },
    excerpt: { rendered: excerpt },
    content: { rendered: body },
    _embedded: embedded,
  };

  if (yoast) prepared.yoast_head_json = yoast;
  const faqs = [
    ...contentFaqs,
    ...extractVerifiedFaqs(p.content.rendered, body),
    ...getFaqFieldItems(p),
  ];
  const uniqueFaqs = [];
  const seenFaqQuestions = new Set();
  for (const item of faqs) {
    const normalizedQuestion = normalizeForMatch(item.question);
    if (!normalizedQuestion || seenFaqQuestions.has(normalizedQuestion)) continue;
    seenFaqQuestions.add(normalizedQuestion);
    uniqueFaqs.push(item);
  }
  if (uniqueFaqs.length > 0) prepared.faq = uniqueFaqs;

  return prepared;
}

module.exports = {
  BLOG_LIMITS,
  APPROVED_CATEGORY_IDS,
  ALLOWED_TAGS,
  ALLOWED_ATTRIBUTES,
  isValidSlug,
  prepare,
  cleanHTML,
  convertAccordionsToDetails,
  extractVerifiedFaqs,
  extractYoastBlockFaqs,
  safeURL,
};
