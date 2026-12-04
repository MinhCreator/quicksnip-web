public enum Status {
    ACTIVE,
    INACTIVE,
    PENDING,
    DELETED
}

Status s = Status.ACTIVE;
String name = s.name();             // "ACTIVE"
int ordinal = s.ordinal();          // 0
Status fromName = Status.valueOf("ACTIVE");
Status[] all = Status.values();
