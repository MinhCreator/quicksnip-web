class ServiceFactory {
  static registry = new Map();

  static register(name, cls) {
    this.registry.set(name, cls);
  }

  static create(name, ...args) {
    const Cls = this.registry.get(name);
    if (!Cls) throw new Error(`Service ${name} not found`);
    return new Cls(...args);
  }
}

class EmailService {
  send(msg) {
    console.log("Email:", msg);
  }
}

ServiceFactory.register("email", EmailService);
const svc = ServiceFactory.create("email");
svc.send("Hello");
