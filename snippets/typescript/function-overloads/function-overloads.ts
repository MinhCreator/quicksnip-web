function parse(input: string): JSON;
function parse(input: string[]): JSON[];
function parse(input: string | string[]): JSON | JSON[] {
  if (Array.isArray(input)) {
    return input.map((item) => JSON.parse(item));
  }
  return JSON.parse(input);
}

const obj = parse('{"a":1}'); // JSON
const arr = parse(['{"a":1}', '{"b":2}']); // JSON[]
