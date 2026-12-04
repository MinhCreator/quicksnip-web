const toQueryString = (params) => new URLSearchParams(params).toString();

toQueryString({ search: "test", page: 1 });
// 'search=test&page=1'
