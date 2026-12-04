const removeParam = (key, url = window.location.href) => {
  const u = new URL(url);
  u.searchParams.delete(key);
  return u.toString();
};
