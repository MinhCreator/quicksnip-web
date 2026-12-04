const isValidDate = (date) => date instanceof Date && !isNaN(date.getTime());

isValidDate(new Date("invalid")); // false
