type IsString<T> = T extends string ? "yes" : "no";
type A = IsString<"hello">; // 'yes'
type B = IsString<42>; // 'no'
