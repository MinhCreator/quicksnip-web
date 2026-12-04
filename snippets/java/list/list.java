import java.util.*;

// Creation
List<String> list = new ArrayList<>();                 // mutable
List<String> immutable = List.of("a", "b", "c");       // Java 9+
List<String> copy = List.copyOf(source);               // Java 10+

// Operations
list.add("item");
list.addAll(otherList);
list.remove("item");
list.remove(0);
list.get(0);
list.set(0, "newValue");
list.contains("item");
list.indexOf("item");
list.isEmpty();
list.size();

// Iteration
for (String s : list) { /* ... */ }
list.forEach(System.out::println);
list.stream().filter(s -> s.startsWith("a")).collect(Collectors.toList());

// Sorting
list.sort(Comparator.naturalOrder());
list.sort(Comparator.reverseOrder());
list.sort(Comparator.comparing(String::length));

// Sublist
List<String> sub = list.subList(0, 2);

// Remove if
list.removeIf(s -> s == null);
