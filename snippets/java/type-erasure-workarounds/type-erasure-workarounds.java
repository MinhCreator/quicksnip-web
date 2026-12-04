// Generic array creation (compile error)
// T[] array = new T[10]; // Error

// Workaround
@SuppressWarnings("unchecked")
public static <T> T[] toArray(List<T> list, IntFunction<T[]> generator) {
    return list.toArray(generator.apply(0));
}

// Class token
public static <T> T fromJson(String json, Class<T> clazz) {
    return objectMapper.readValue(json, clazz);
}

// Usage
User user = fromJson("{\"name\":\"Alice\"}", User.class);
