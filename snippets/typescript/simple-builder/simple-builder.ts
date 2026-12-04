class QueryBuilder {
  private table: string = "";
  private conditions: string[] = [];
  private orderField: string = "";
  private orderDir: "ASC" | "DESC" = "ASC";
  private limitCount: number = 0;

  from(table: string): this {
    this.table = table;
    return this;
  }

  where(condition: string): this {
    this.conditions.push(condition);
    return this;
  }

  orderBy(field: string, dir: "ASC" | "DESC" = "ASC"): this {
    this.orderField = field;
    this.orderDir = dir;
    return this;
  }

  limit(n: number): this {
    this.limitCount = n;
    return this;
  }

  build(): string {
    let sql = `SELECT * FROM ${this.table}`;
    if (this.conditions.length > 0) {
      sql += ` WHERE ${this.conditions.join(" AND ")}`;
    }
    if (this.orderField) {
      sql += ` ORDER BY ${this.orderField} ${this.orderDir}`;
    }
    if (this.limitCount > 0) {
      sql += ` LIMIT ${this.limitCount}`;
    }
    return sql;
  }
}

const sql = new QueryBuilder()
  .from("users")
  .where("age > 18")
  .where("active = true")
  .orderBy("name", "ASC")
  .limit(10)
  .build();
