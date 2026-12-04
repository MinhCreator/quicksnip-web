public class UserProfile {
    private final String firstName;   // required
    private final String lastName;    // required
    private final int age;            // optional
    private final String phone;       // optional
    private final String address;     // optional

    private UserProfile(Builder builder) {
        this.firstName = builder.firstName;
        this.lastName = builder.lastName;
        this.age = builder.age;
        this.phone = builder.phone;
        this.address = builder.address;
    }

    // Getters...

    public static class Builder {
        private final String firstName;   // required
        private final String lastName;    // required
        private int age = 0;
        private String phone = "";
        private String address = "";

        public Builder(String firstName, String lastName) {
            this.firstName = firstName;
            this.lastName = lastName;
        }

        public Builder age(int age) { this.age = age; return this; }
        public Builder phone(String phone) { this.phone = phone; return this; }
        public Builder address(String address) { this.address = address; return this; }

        public UserProfile build() {
            return new UserProfile(this);
        }
    }
}

// Usage
UserProfile user = new UserProfile.Builder("John", "Doe")
    .age(30)
    .phone("123-456-7890")
    .address("123 Main St")
    .build();
