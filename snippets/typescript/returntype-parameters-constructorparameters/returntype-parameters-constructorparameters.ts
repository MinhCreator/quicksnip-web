function createUser(name: string, age: number): Person {
  return { name, age, email: "" };
}

type CreateUserParams = Parameters<typeof createUser>;
type CreateUserReturn = ReturnType<typeof createUser>;

class MyClass {
  constructor(a: string, b: number) {}
}
type MyClassParams = ConstructorParameters<typeof MyClass>;
type MyClassInstance = InstanceType<typeof MyClass>;
