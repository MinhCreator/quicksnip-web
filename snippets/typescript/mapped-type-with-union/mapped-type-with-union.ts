type EventHandlers<T extends string> = {
  [K in T as `on${Capitalize<K>}`]: (payload: { type: K }) => void;
};

type ClickEvents = "click" | "doubleclick" | "contextmenu";
type ClickHandlers = EventHandlers<ClickEvents>;
// { onClick: (p: { type: 'click' }) => void; ... }
