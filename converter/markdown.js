const parseHeadline = (str) => {
  return str.replace(/^(\#{1,6})\s*(.*)$/gm, (match, hashes, content) => {
    const level = hashes.length;
    return `<h${level}>${content.trim()}</h${level}>`;
  });
};

const parseBlockquotes = (str) => {
  return str.replace(/^>\s+(.*)$/gm, "<blockquote>$1</blockquote>");
};

const parseHorizontalLine = (str) => {
  return str.replace(/^(?:[\*\-]\s*){3,}$/gm, "\n<hr/>\n");
};

const parseUnorderedLists = (str) => {
  let html = str.replace(/^[\*\-\+]\s+(.*)$/gm, "<li>$1</li>");
  return html.replace(/((?:<li>.*<\/li>\n?)+)/g, "<ul>\n$1</ul>\n");
};

const parseOrderedLists = (str) => {
  let html = str.replace(/^\d+\.\s+(.*)$/gm, "<li>$1</li>");
  return html.replace(/((?:<li>.*<\/li>\n?)+)/g, (match) => {
    return match.includes("<ul>") ? match : `<ol>\n${match}</ol>\n`;
  });
};

const parseBold = (str) =>
  str.replace(/(\*\*|__)(.*?)\1/g, "<strong>$2</strong>");
const parseItalic = (str) => str.replace(/(\*|_)(.*?)\1/g, "<em>$2</em>");
const parseLinks = (str) =>
  str.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
const parseCode = (str) => str.replace(/`([^`]+)`/g, "<code>$1</code>");

const parseParagraphs = (str) => {
  return str
    .split(/\n\s*\n/g)
    .map((block) => {
      const trimmed = block.trim();
      if (trimmed.length > 0 && !trimmed.startsWith("<")) {
        return `<p>${trimmed}</p>`;
      }
      return trimmed;
    })
    .join("\n\n");
};

const markdown = {
  parse: function (str) {
    let result = str;

    result = parseHeadline(result);
    result = parseBlockquotes(result);
    result = parseHorizontalLine(result);
    result = parseUnorderedLists(result);
    result = parseOrderedLists(result);

    result = parseParagraphs(result);

    result = parseBold(result);
    result = parseItalic(result);
    result = parseLinks(result);
    result = parseCode(result);

    return result;
  },
};

// for test
if (typeof module !== "undefined" && module.exports) {
  module.exports = markdown;
} else {
  window.markdown = markdown;
}
