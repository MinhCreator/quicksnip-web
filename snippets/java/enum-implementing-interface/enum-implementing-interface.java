public interface ErrorCode {
    int getCode();
    String getMessage();
}

public enum AppError implements ErrorCode {
    NOT_FOUND(1001, "Resource not found"),
    VALIDATION(1002, "Validation failed"),
    UNAUTHORIZED(1003, "Unauthorized access");

    private final int code;
    private final String message;

    AppError(int code, String message) {
        this.code = code;
        this.message = message;
    }

    @Override public int getCode() { return code; }
    @Override public String getMessage() { return message; }
}
