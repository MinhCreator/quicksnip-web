public class User {
    private final String email;
    private final String displayName;

    private User(String email, String displayName) {
        this.email = email;
        this.displayName = displayName;
    }

    // Static factory methods
    public static User withEmail(String email) {
        return new User(email, email.split("@")[0]);
    }

    public static User fromOAuth(String provider, String token) {
        // Fetch from OAuth provider
        return new User(fetchEmail(provider, token), "OAuth User");
    }

    public static User anonymous() {
        return new User("anonymous@example.com", "Anonymous");
    }
}

User user = User.withEmail("alice@example.com");
