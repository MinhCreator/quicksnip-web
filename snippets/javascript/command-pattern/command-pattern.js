class Command {
  constructor(execute, undo) {
    this.executeFn = execute;
    this.undoFn = undo;
  }

  execute() {
    this.executeFn();
  }
  undo() {
    this.undoFn?.();
  }
}

class CommandHistory {
  constructor() {
    this.history = [];
  }

  execute(command) {
    command.execute();
    this.history.push(command);
  }

  undo() {
    const command = this.history.pop();
    if (command) command.undo();
  }
}
