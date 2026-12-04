public class Query {
    private String select;
    private String from;
    private String where;
    private String orderBy;
    private int limit;

    public Query select(String select) { this.select = select; return this; }
    public Query from(String from) { this.from = from; return this; }
    public Query where(String where) { this.where = where; return this; }
    public Query orderBy(String orderBy) { this.orderBy = orderBy; return this; }
    public Query limit(int limit) { this.limit = limit; return this; }

    public String build() {
        StringBuilder sql = new StringBuilder("SELECT ");
        sql.append(select).append(" FROM ").append(from);
        if (where != null) sql.append(" WHERE ").append(where);
        if (orderBy != null) sql.append(" ORDER BY ").append(orderBy);
        if (limit > 0) sql.append(" LIMIT ").append(limit);
        return sql.toString();
    }
}

String sql = new Query()
    .select("*")
    .from("users")
    .where("age > 18")
    .orderBy("name")
    .limit(10)
    .build();
