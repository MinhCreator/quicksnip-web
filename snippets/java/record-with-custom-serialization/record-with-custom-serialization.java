import java.io.Serializable;

public record Config(String host, int port) implements Serializable {
    private static final long serialVersionUID = 1L;

    public Config {
        port = port > 0 ? port : 8080;  // normalize in constructor
    }
}
