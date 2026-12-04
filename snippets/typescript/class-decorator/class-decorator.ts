function sealed(constructor: Function) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
}

@sealed
class ApiService {
  constructor(public baseUrl: string) {}
}
