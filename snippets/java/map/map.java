Map<String, Integer> map = new HashMap<>();
Map<String, Integer> linkedMap = new LinkedHashMap<>();    // insertion order
Map<String, Integer> treeMap = new TreeMap<>();            // sorted by key

Map<String, Integer> immutable = Map.of("a", 1, "b", 2);  // Java 9+

// Operations
map.put("key", 42);
map.putIfAbsent("key", 0);
map.get("key");
map.getOrDefault("key", 0);
map.containsKey("key");
map.containsValue(42);
map.remove("key");
map.replace("key", 42, 43);

// Iteration
map.forEach((k, v) -> System.out.println(k + "=" + v));
for (Map.Entry<String, Integer> entry : map.entrySet()) {
    String key = entry.getKey();
    Integer val = entry.getValue();
}

// Compute
map.compute("key", (k, v) -> v == null ? 1 : v + 1);
map.computeIfAbsent("key", k -> computeExpensive(k));
map.computeIfPresent("key", (k, v) -> v + 1);
map.merge("key", 1, Integer::sum);

// Immutable copy
Map<String, Integer> snapshot = Map.copyOf(original);
