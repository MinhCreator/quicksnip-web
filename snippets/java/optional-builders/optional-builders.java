public class UserRepository {
    public Optional<User> findById(String id) {
        User user = db.query(id);
        return Optional.ofNullable(user);
    }
}

// Usage
User user = repository.findById("123")
    .orElseThrow(() -> new NotFoundException("User not found"));
