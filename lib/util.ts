
const decodeHtmlEntity = (
    entity: string,
    hexCode?: string,
    decimalCode?: string
): string => {
    if (hexCode) {
        const codePoint = Number.parseInt(hexCode, 16);
        return Number.isNaN(codePoint)
            ? entity
            : String.fromCodePoint(codePoint);
    }

    if (decimalCode) {
        const codePoint = Number.parseInt(decimalCode, 10);
        return Number.isNaN(codePoint)
            ? entity
            : String.fromCodePoint(codePoint);
    }

    return NAMED_HTML_ENTITIES[entity] ?? entity;
};

const NAMED_HTML_ENTITIES: Record<string, string> = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&nbsp;': '\u00A0',
};


export const decodeHTMLEntities = (text = '') => {
    if (typeof text !== 'string') {
        return text ?? '';
    }

    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
        const textarea = document.createElement('textarea');
        textarea.innerHTML = text;
        return textarea.value;
    }

    return text.replace(/&#x([0-9a-fA-F]+);|&#([0-9]+);|&[a-zA-Z]+;/g, decodeHtmlEntity);
};

export const formatBlogDate = (dateString: string): string => {
    const datePart = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateString);
    if (!datePart) {
        return dateString;
    }

    const [, year, month, day] = datePart;
    const parsed = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
    if (
        parsed.getUTCFullYear() !== Number(year) ||
        parsed.getUTCMonth() !== Number(month) - 1 ||
        parsed.getUTCDate() !== Number(day)
    ) {
        return dateString;
    }

    return parsed.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
    });
};