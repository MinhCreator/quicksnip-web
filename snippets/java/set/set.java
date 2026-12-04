Set<String> set = new HashSet<>();                         // unordered
Set<String> linked = new LinkedHashSet<>();                // insertion order
Set<String> tree = new TreeSet<>();                        // sorted

Set<String> immutable = Set.of("a", "b", "c");             // Java 9+

set.add("item");
set.remove("item");
set.contains("item");
set.addAll(otherCollection);

// Operations
Set<String> union = new HashSet<>(a);
union.addAll(b);

Set<String> intersection = new HashSet<>(a);
intersection.retainAll(b);

Set<String> difference = new HashSet<>(a);
difference.removeAll(b);
