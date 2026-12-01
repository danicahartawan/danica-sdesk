(function (root) {
  function distributeItems(items, columnCount) {
    var count = Math.max(1, Math.floor(columnCount));
    var columns = Array.from({ length: count }, function () { return []; });

    items.forEach(function (item, index) {
      columns[index % count].push(item);
    });

    return columns;
  }

  function getColumnCount(category, viewportWidth) {
    if (category === 'play') {
      if (viewportWidth >= 1200) return 4;
      if (viewportWidth >= 768) return 2;
      return 1;
    }

    return viewportWidth > 560 ? 2 : 1;
  }

  function getAccessibleLabels(items) {
    return items.map(function (item) { return item.caption; });
  }

  function splitTypewriterMessage(message, name) {
    var nameStart = message.indexOf(name);

    if (nameStart === -1) {
      return { prefix: message, name: '', suffix: '' };
    }

    return {
      prefix: message.slice(0, nameStart),
      name: name,
      suffix: message.slice(nameStart + name.length)
    };
  }

  root.PortfolioLayout = {
    distributeItems: distributeItems,
    getAccessibleLabels: getAccessibleLabels,
    getColumnCount: getColumnCount,
    splitTypewriterMessage: splitTypewriterMessage
  };
})(globalThis);
