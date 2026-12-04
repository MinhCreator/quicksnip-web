const Permission = {
  Read: "read",
  Write: "write",
  Execute: "execute",
} as const satisfies Record<string, string>;

type Permission = (typeof Permission)[keyof typeof Permission];
// 'read' | 'write' | 'execute'
