const redirect = (url, replace = false) => {
  if (replace) window.location.replace(url);
  else window.location.href = url;
};
