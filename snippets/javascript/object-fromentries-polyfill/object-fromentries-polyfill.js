if (!Object.fromEntries) {
  Object.fromEntries = (entries) =>
    [...entries].reduce((obj, [key, value]) => {
      obj[key] = value;
      return obj;
    }, {});
}
