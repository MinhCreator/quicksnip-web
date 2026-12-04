public enum HttpStatus {
    OK(200, "OK"),
    CREATED(201, "Created"),
    BAD_REQUEST(400, "Bad Request"),
    NOT_FOUND(404, "Not Found"),
    INTERNAL_SERVER_ERROR(500, "Internal Server Error");

    private final int code;
    private final String reasonPhrase;

    HttpStatus(int code, String reasonPhrase) {
        this.code = code;
        this.reasonPhrase = reasonPhrase;
    }

    public int getCode() { return code; }
    public String getReasonPhrase() { return reasonPhrase; }

    public boolean isSuccess() {
        return code >= 200 && code < 300;
    }

    public static HttpStatus fromCode(int code) {
        return Arrays.stream(values())
            .filter(s -> s.code == code)
            .findFirst()
            .orElseThrow(() -> new IllegalArgumentException("Unknown code: " + code));
    }
}

HttpStatus status = HttpStatus.NOT_FOUND;
System.out.println(status.getCode());         // 404
System.out.println(status.isSuccess());       // false
