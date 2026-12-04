const Permission = {
  Read: "read",
  Write: "write",
  Execute: "execute",
  Admin: "admin",
} as const;

type Permission = (typeof Permission)[keyof typeof Permission];
// 'read' | 'write' | 'execute' | 'admin'

function checkPermission(p: Permission) {
  if (p === Permission.Admin) return true;
  return false;
}
