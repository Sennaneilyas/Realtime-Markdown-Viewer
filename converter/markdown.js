const parseHeadline = function(str) {
  const headlineRegExp = /^(\#{1,6})\s*(.+)$/gm;
  return str.replace(headlineRegExp, (match, hashes, content) => {
    const level = hashes.length;
    return `<h${level}>${content.trim()}</h${level}>`;
  });
};

const parseHorizontaleLine = function(str) {
  const horizontalRegExp = /^(?:[\*\-]\s*){3,}$/gm;
  return str.replace(horizontalRegExp, '\n<hr/>\n');
};

const markdown = {
  parse: function (str) {
    let result = parseHeadline(str);
    result = parseHorizontaleLine(result);
    return result;
  }
};

module.exports = markdown;