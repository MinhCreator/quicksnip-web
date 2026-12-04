const unescapeHtml = (str) =>
  str.replace(
    /&amp;|&lt;|&gt;|&quot;|&#39;/g,
    (ch) =>
      ({ "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" })[
        ch
      ],
  );
