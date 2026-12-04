const fetchWithProgress = (url, onProgress) =>
  new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", url);
    xhr.responseType = "blob";

    xhr.addEventListener("progress", (event) => {
      if (event.lengthComputable) {
        onProgress(event.loaded / event.total);
      }
    });

    xhr.addEventListener("load", () => resolve(xhr.response));
    xhr.addEventListener("error", () => reject(new Error("Request failed")));
    xhr.send();
  });

await fetchWithProgress("/api/large-file", (pct) =>
  console.log(`${Math.round(pct * 100)}%`),
);
