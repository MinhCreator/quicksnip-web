type EventName = `on${Capitalize<string>}`;
type Event = `user:${string}`;
type Route = `/${string}`;

const route: Route = "/api/users"; // OK
// const bad: Route = 'api/users'; // Error (no leading /)
