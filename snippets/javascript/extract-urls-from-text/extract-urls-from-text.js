const extractUrls = (text) => text.match(/https?:\/\/[^\s]+/g) || [];

extractUrls("Visit https://example.com and http://test.com");
// ['https://example.com', 'http://test.com']
