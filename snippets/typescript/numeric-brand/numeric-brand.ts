type Seconds = Brand<number, "Seconds">;
type Milliseconds = Brand<number, "Milliseconds">;

function toMs(seconds: Seconds): Milliseconds {
  return (seconds * 1000) as Milliseconds;
}

const timeout: Seconds = 5 as Seconds;
const ms: Milliseconds = toMs(timeout);
