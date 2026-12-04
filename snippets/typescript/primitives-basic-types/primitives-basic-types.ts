// Primitives
let name: string = "Alice";
let age: number = 30;
let isActive: boolean = true;
let id: symbol = Symbol("id");
let big: bigint = 100n;

// Nullish
let nullable: string | null = null;
let undef: number | undefined = undefined;

// Any / unknown / never / void
let flexible: any = "can be anything";
let safe: unknown = JSON.parse('{"a":1}');
function throwError(): never {
  throw new Error();
}
function log(msg: string): void {
  console.log(msg);
}
