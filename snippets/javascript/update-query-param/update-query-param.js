const setParam = (key, value, url = window.location.href) => {
  const u = new URL(url);
  u.searchParams.set(key, value);
  return u.toString();
};

setParam("page", "2");
