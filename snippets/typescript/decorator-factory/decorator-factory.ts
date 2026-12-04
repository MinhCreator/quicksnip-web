function throttle(delay: number) {
  return function (
    _target: unknown,
    _propertyKey: string,
    descriptor: PropertyDescriptor,
  ): PropertyDescriptor {
    const original = descriptor.value;
    let lastCall = 0;

    descriptor.value = function (...args: unknown[]) {
      const now = Date.now();
      if (now - lastCall >= delay) {
        lastCall = now;
        return original.apply(this, args);
      }
    };
    return descriptor;
  };
}

class SearchService {
  @throttle(300)
  search(query: string) {
    console.log("Searching:", query);
  }
}
