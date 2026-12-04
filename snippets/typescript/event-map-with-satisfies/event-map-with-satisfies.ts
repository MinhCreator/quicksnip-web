const events = {
  click: { x: 0, y: 0 },
  keydown: { key: "Enter" },
  focus: { target: "input" },
} as const satisfies Record<string, Record<string, unknown>>;

type EventMap = typeof events;
type EventName = keyof EventMap;
type EventPayload<N extends EventName> = EventMap[N];
