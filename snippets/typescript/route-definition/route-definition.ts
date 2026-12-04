const routes = {
  home: "/",
  users: "/users",
  userDetail: "/users/[id]",
  settings: "/settings",
} as const satisfies Record<string, `/${string}`>;

type Route = (typeof routes)[keyof typeof routes];
// '/' | '/users' | '/users/[id]' | '/settings'
