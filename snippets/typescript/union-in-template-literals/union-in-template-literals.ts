type Method = "GET" | "POST" | "PUT" | "DELETE";
type Path = `/api/${string}`;
type APIEndpoint = `${Method} ${Path}`;

const endpoint: APIEndpoint = "GET /api/users"; // OK
