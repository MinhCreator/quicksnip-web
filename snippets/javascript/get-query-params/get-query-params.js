const getParams = (url = window.location.href) => {
  const { searchParams } = new URL(url);
  return Object.fromEntries(searchParams.entries());
};

getParams("https://example.com?page=1&q=test");
// { page: '1', q: 'test' }
