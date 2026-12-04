public record Email(String address, String displayName) {
    public Email(String address) {
        this(address, address.split("@")[0]);
    }

    // Static factory
    public static Email of(String address) {
        return new Email(address);
    }
}
