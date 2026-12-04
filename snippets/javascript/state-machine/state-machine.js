class StateMachine {
  constructor(initial, transitions) {
    this.state = initial;
    this.transitions = transitions; // { from: { event: to } }
    this.handlers = new Map();
  }

  on(event, fn) {
    if (!this.handlers.has(event)) this.handlers.set(event, []);
    this.handlers.get(event).push(fn);
  }

  transition(event) {
    const currentTransitions = this.transitions[this.state];
    const nextState = currentTransitions?.[event];
    if (!nextState)
      throw new Error(`Invalid transition: ${this.state} -> ${event}`);
    this.state = nextState;
    this.handlers.get(event)?.forEach((fn) => fn(this.state));
  }
}

const machine = new StateMachine("idle", {
  idle: { START: "running" },
  running: { STOP: "idle", PAUSE: "paused" },
  paused: { RESUME: "running", STOP: "idle" },
});

machine.on("START", () => console.log("Started"));
machine.transition("START"); // 'Started', state = 'running'
