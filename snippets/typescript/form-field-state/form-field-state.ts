type FieldState<T> =
  | { status: "pristine"; value: T }
  | { status: "dirty"; value: T }
  | { status: "touched"; value: T }
  | { status: "validating"; value: T }
  | { status: "valid"; value: T }
  | { status: "invalid"; value: T; error: string };

class FormField<T> {
  private state: FieldState<T>;

  constructor(initial: T) {
    this.state = { status: "pristine", value: initial };
  }

  get value() {
    return this.state.value;
  }
  get isValid() {
    return this.state.status === "valid";
  }
  get error() {
    return this.state.status === "invalid" ? this.state.error : null;
  }
}
