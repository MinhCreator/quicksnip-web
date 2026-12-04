const get = async (url, params = {}, options = {}) => {
  const query = new URLSearchParams(params).toString();
  const fullUrl = query ? `${url}?${query}` : url;
  const response = await fetch(fullUrl, {
    method: "GET",
    headers: { Accept: "application/json", ...options.headers },
    ...options,
  });
  if (!response.ok) throw new Error(`GET ${url} failed: ${response.status}`);
  return response.json();
};
