const deepClone = (obj) => structuredClone(obj);

// Fallback for older environments
const deepCloneFallback = (obj) => JSON.parse(JSON.stringify(obj));
