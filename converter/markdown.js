var parseHeadline = function (str) {
  var headlineRegExp = /^(\#{1,6})([^\#\n]+)$/m;
  var stra = [];
  while ((stra = headlineRegExp.exec(str)) !== null) {
    count = stra[1].length;
    str = str.replace(
      stra[0],
      "<h" + count + ">" + stra[2] + "</h" + count + ">" + "\n",
    );
  }
  return str;
};

var parseItalic = function (str) {
  var italicRegExp = /(\*|_)(.*?)\1/;
  var stra = [];
  while ((stra = italicRegExp.exec(str)) !== null) {
    str = str.replace(stra[0], "<i>" + stra[2] + "</i>");
  }
  return str;
};

var parseBold = function (str) {
  var boldRegExp = /(\*\*)(.*?)\1/;
  var stra = [];
  while ((stra = boldRegExp.exec(str)) !== null) {
    str = str.replace(stra[0], "<b>" + stra[2] + "</b>");
  }
  return str;
};

var parseStrong = function (str) {
  var strongRegExp = /(~~)(.*?)\1/;
  var stra = [];
  while ((stra = strongRegExp.exec(str)) !== null) {
    str = str.replace(stra[0], "<strong>" + stra[2] + "</strong>");
  }
  return str;
};

var parseHorizontaleLine = function (str) {
  var horizontalRegExp = /^(?:([\*\-_] ?)+)\1\1$/gm;
  var stra = [];
  while ((stra = horizontalRegExp.exec(str)) !== null) {
    str = str.replace(stra[0], "\n<hr/>\n");
  }
  return str;
};

var parseLink = function (str) {
  var linkRegExp = /\[([^\[]+)\]\(([^\)]+)\)/;
  var stra = [];
  while ((stra = linkRegExp.exec(str)) !== null) {
    str = str.replace(
      stra[0],
      "<a " + 'href="' + stra[2] + '">' + stra[1] + "</a>",
    );
  }
  return str;
};

var parseNewLine = function (str) {
  var newLineRegExp = /(\n)/;
  var stra = [];
  while ((stra = newLineRegExp.exec(str)) !== null) {
    str = str.replace(stra[0], "<br/>");
  }
  return str;
};

var parseCode = function (str) {
  var codeRegExp = /`{1}(\w+)`{1}/;
  var stra = [];
  while ((stra = codeRegExp.exec(str)) !== null) {
    str = str.replace(stra[0], "<pre>" + stra[1] + "</pre>");
  }
  return str;
};

var parseBlockQuote = function (str) {
  var quoteRegExp = /\:\"(.*?)\"\:/;
  var stra = [];
  while ((stra = quoteRegExp.exec(str)) !== null) {
    str = str.replace(stra[0], "<blockquote>" + stra[1] + "</blockquote>");
  }
  return str;
};

var parseDel = function (str) {
  var delRegExp = /\{(.*?)\}/;
  var stra = [];
  while ((stra = delRegExp.exec(str)) !== null) {
    str = str.replace(stra[0], "<del>" + stra[1] + "</del>");
  }
  return str;
};

var markdown = {
  parse: function (str, strict) {
    "use strict";
    str = parseNewLine(str);
    str = parseHeadline(str);
    str = parseBold(str);
    str = parseItalic(str);
    str = parseStrong(str);
    str = parseHorizontaleLine(str);
    str = parseLink(str);
    str = parseCode(str);
    str = parseBlockQuote(str);
    str = parseDel(str);
    return str;
  },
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
