function bound(
  _target: unknown,
  _propertyKey: string,
  descriptor: PropertyDescriptor,
): PropertyDescriptor {
  return {
    get() {
      const bound = descriptor.value.bind(this);
      Object.defineProperty(this, _propertyKey, { value: bound });
      return bound;
    },
  };
}

class Button {
  @bound
  handleClick(e: MouseEvent) {
    console.log(this); // always the Button instance
  }
}
