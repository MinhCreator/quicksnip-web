class Validator<T> {
  private rules: Map<keyof T, ((value: unknown) => string | null)[]> =
    new Map();

  rule<K extends keyof T>(
    field: K,
    validator: (value: T[K]) => string | null,
  ): this {
    if (!this.rules.has(field)) this.rules.set(field, []);
    this.rules.get(field)!.push(validator as (value: unknown) => string | null);
    return this;
  }

  validate(data: T): {
    valid: boolean;
    errors: Partial<Record<keyof T, string[]>>;
  } {
    const errors: Partial<Record<keyof T, string[]>> = {};
    for (const [field, validators] of this.rules) {
      const fieldErrors = validators
        .map((v) => v(data[field]))
        .filter((e): e is string => e !== null);
      if (fieldErrors.length > 0) errors[field] = fieldErrors;
    }
    return { valid: Object.keys(errors).length === 0, errors };
  }
}

interface UserInput {
  name: string;
  email: string;
}

const validator = new Validator<UserInput>()
  .rule("name", (v) => (v.length < 2 ? "Too short" : null))
  .rule("email", (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : "Invalid email",
  );

const result = validator.validate({ name: "A", email: "bad" });
