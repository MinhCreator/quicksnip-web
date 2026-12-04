const stripHtml = (str) => str.replace(/<[^>]*>/g, "");

stripHtml("<p>Hello <b>world</b></p>"); // 'Hello world'
