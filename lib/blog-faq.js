const NAMED_ENTITIES = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&apos;': "'",
  '&nbsp;': ' ',
  '&rsquo;': "'",
  '&lsquo;': "'",
  '&ldquo;': '"',
  '&rdquo;': '"',
  '&ndash;': '-',
  '&mdash;': '-',
  '&hellip;': '...',
};

function decodeBasicEntities(text = '') {
  if (typeof text !== 'string') return '';
  return text.replace(
    /&#x([0-9a-fA-F]+);|&#([0-9]+);|&[a-zA-Z]+;/g,
    (entity, hexCode, decimalCode) => {
      if (hexCode) {
        const cp = Number.parseInt(hexCode, 16);
        return Number.isNaN(cp) ? entity : String.fromCodePoint(cp);
      }
      if (decimalCode) {
        const cp = Number.parseInt(decimalCode, 10);
        return Number.isNaN(cp) ? entity : String.fromCodePoint(cp);
      }
      return Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, entity)
        ? NAMED_ENTITIES[entity]
        : entity;
    }
  );
}

function normalizeFaqMatchText(text = '') {
  if (typeof text !== 'string') return '';
  return decodeBasicEntities(text.replace(/<[^>]*>/g, ' '))
    .toLowerCase()
    .replace(/[\u2018\u2019']/g, "'")
    .replace(/[\u201c\u201d"]/g, '"')
    .replace(/^\d+[.)]\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Formats standalone TL;DR heading + paragraph into an inline callout.
 * Never removes, splits, or truncates headings, conclusions, paragraphs, tables, or FAQs.
 */
function formatBlogHtml(html = '') {
  if (typeof html !== 'string') return '';
  const tldrRegex =
    /<(h[1-6]|p)\b[^>]*>\s*(?:<(?:strong|b|span)\b[^>]*>\s*)*TL\s*[,;:]?\s*DR\s*:?\s*(?:<\/(?:strong|b|span)>\s*)*<\/\1>\s*(<p\b[^>]*>[\s\S]*?<\/p>)/i;

  return html.replace(tldrRegex, (_match, _tag, paragraph) => {
    const description = paragraph
      .replace(/^<p\b[^>]*>/i, '')
      .replace(/<\/p>\s*$/i, '')
      .trim();

    return `<p class="blog-tldr-inline"><strong>TL;DR: </strong>${description}</p>`;
  });
}

/**
 * Reconciles optional `post.faq` entries against `articleHtml` to prevent
 * duplicate FAQ sections while ensuring missing FAQ entries still render.
 */
function reconcileBlogFaqs(faqArray, articleHtml = '') {
  const safeList = Array.isArray(faqArray) ? faqArray : [];
  if (safeList.length === 0) {
    return { inHtmlFaqs: [], fallbackFaqs: [], schemaFaqs: [] };
  }

  const normalizedBody = normalizeFaqMatchText(articleHtml);
  const seen = new Set();
  const inHtmlFaqs = [];
  const fallbackFaqs = [];

  for (const item of safeList) {
    const question = typeof item?.question === 'string' ? item.question.trim() : '';
    const answer = typeof item?.answer === 'string' ? item.answer.trim() : '';
    if (!question || !answer) continue;

    const normQ = normalizeFaqMatchText(question);
    if (!normQ || seen.has(normQ)) continue;
    seen.add(normQ);

    const cleanItem = { question, answer };
    if (normalizedBody.includes(normQ)) {
      inHtmlFaqs.push(cleanItem);
    } else {
      fallbackFaqs.push(cleanItem);
    }
  }

  return {
    inHtmlFaqs,
    fallbackFaqs,
    schemaFaqs: [...inHtmlFaqs, ...fallbackFaqs],
  };
}

module.exports = {
  decodeBasicEntities,
  normalizeFaqMatchText,
  formatBlogHtml,
  reconcileBlogFaqs,
};
