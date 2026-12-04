class URLBuilder {
  private base: string;
  private pathSegments: string[] = [];
  private queryParams: Record<string, string> = {};
  private hashValue: string = "";

  constructor(base: string) {
    this.base = base.replace(/\/+$/, "");
  }

  path(...segments: string[]): this {
    this.pathSegments.push(...segments.map((s) => encodeURIComponent(s)));
    return this;
  }

  param(key: string, value: string): this {
    this.queryParams[key] = value;
    return this;
  }

  params(params: Record<string, string>): this {
    Object.assign(this.queryParams, params);
    return this;
  }

  hash(h: string): this {
    this.hashValue = h;
    return this;
  }

  build(): string {
    let url = this.base;
    if (this.pathSegments.length > 0) {
      url += "/" + this.pathSegments.join("/");
    }
    const qs = new URLSearchParams(this.queryParams).toString();
    if (qs) url += "?" + qs;
    if (this.hashValue) url += "#" + this.hashValue;
    return url;
  }
}

const url = new URLBuilder("https://api.example.com")
  .path("v1", "users")
  .param("page", "1")
  .param("sort", "name")
  .hash("section")
  .build();
// 'https://api.example.com/v1/users?page=1&sort=name#section'
