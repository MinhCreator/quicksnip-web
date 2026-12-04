async function* paginate(url, pageSize = 100) {
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    const response = await fetch(`${url}?page=${page}&limit=${pageSize}`);
    const data = await response.json();
    yield data.items;
    hasMore = data.nextPage !== null;
    page++;
  }
}

for await (const batch of paginate("/api/items")) {
  console.log(batch);
}
