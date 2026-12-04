interface HTMLElement {
  addClickListener(
    this: HTMLElement,
    handler: (this: HTMLElement, e: MouseEvent) => void,
  ): void;
}

function logger(this: { name: string }, message: string) {
  console.log(`[${this.name}] ${message}`);
}

const ctx = { name: "App" };
const bound = logger.bind(ctx);
bound("started"); // '[App] started'
