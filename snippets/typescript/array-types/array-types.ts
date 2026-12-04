const nums1: number[] = [1, 2, 3];
const nums2: Array<number> = [1, 2, 3];
const readonlyNums: ReadonlyArray<number> = [1, 2, 3];

// Non-empty array
type NonEmptyArray<T> = [T, ...T[]];
const nonEmpty: NonEmptyArray<string> = ["a", "b"]; // OK
// const empty: NonEmptyArray<string> = []; // Error
