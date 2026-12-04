const formatDate = (date, locale = "en-US", options = {}) => {
  const defaults = {
    year: "numeric",
    month: "short",
    day: "numeric",
  };
  return new Intl.DateTimeFormat(locale, { ...defaults, ...options }).format(
    date,
  );
};

formatDate(new Date()); // 'May 25, 2026'
