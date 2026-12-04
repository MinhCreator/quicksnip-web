const toISOLocal = (date) => {
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
};

toISOLocal(new Date()); // '2026-05-25T14:30'
