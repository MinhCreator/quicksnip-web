type Option<T> = Some<T> | None;

interface Some<T> {
  tag: "some";
  value: T;
}

interface None {
  tag: "none";
}

function some<T>(value: T): Option<T> {
  return { tag: "some", value };
}

const none: Option<never> = { tag: "none" };

function isSome<T>(option: Option<T>): option is Some<T> {
  return option.tag === "some";
}

function isNone<T>(option: Option<T>): option is None {
  return option.tag === "none";
}
