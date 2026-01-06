const parseHeadline = function(str) {
  const headlineRegExp = /^(\#{1,6})(.*)$/gm;
  return str.replace(headlineRegExp, (match, hashes, content) => {
    const level = hashes.length;
    return `<h${level}>${content}</h${level}>`;
  });
};

const parseBold = function(str) {
  const boldRegExp = /(\*\*|__)(.*?)\1/g;
  return str.replace(boldRegExp, '<strong>$2</strong>');
};

const parseItalic = function(str) {
  const italicRegExp = /(\*|_)(.*?)\1/g;
  return str.replace(italicRegExp, '<em>$2</em>');
};

const parseHorizontaleLine = function(str) {
  const horizontalRegExp = /^(?:[\*\-]\s*){3,}$/gm;
  return str.replace(horizontalRegExp, '\n<hr/>\n');
};

const markdown = {
  parse: function (str) {
    let result = parseHeadline(str);
    result = parseBold(result);
    result = parseItalic(result);
    result = parseHorizontaleLine(result);
    return result;
  }
};

module.exports = markdown;