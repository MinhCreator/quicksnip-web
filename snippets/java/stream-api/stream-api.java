List<String> result = items.stream()
    .filter(item -> item.isActive())
    .map(Item::getName)
    .sorted()
    .distinct()
    .limit(10)
    .skip(5)
    .collect(Collectors.toList());

// Map operations
List<Integer> lengths = items.stream()
    .map(String::length)
    .toList();                                          // Java 16+

// FlatMap
List<String> words = sentences.stream()
    .flatMap(s -> Arrays.stream(s.split("\\s+")))
    .collect(Collectors.toList());

// Reduction
int sum = numbers.stream().reduce(0, Integer::sum);
int sum2 = numbers.stream().mapToInt(Integer::intValue).sum();

// Grouping
Map<String, List<Person>> byCity = people.stream()
    .collect(Collectors.groupingBy(Person::city));

Map<String, Long> countByCity = people.stream()
    .collect(Collectors.groupingBy(Person::city, Collectors.counting()));

Map<String, Optional<Person>> oldestByCity = people.stream()
    .collect(Collectors.groupingBy(Person::city,
        Collectors.maxBy(Comparator.comparingInt(Person::age))));

// Partitioning
Map<Boolean, List<Person>> adults = people.stream()
    .collect(Collectors.partitioningBy(p -> p.age() >= 18));

// Joining
String csv = names.stream().collect(Collectors.joining(", "));

// Finding
Optional<String> first = list.stream().filter(s -> s.startsWith("a")).findFirst();
Optional<String> any = list.parallelStream().filter(s -> s.startsWith("a")).findAny();

// Matching
boolean allMatch = list.stream().allMatch(s -> s.length() > 0);
boolean anyMatch = list.stream().anyMatch(s -> s.contains("a"));
boolean noneMatch = list.stream().noneMatch(String::isEmpty);

// Statistics
IntSummaryStatistics stats = numbers.stream()
    .mapToInt(Integer::intValue)
    .summaryStatistics();
stats.getMin();
stats.getMax();
stats.getAverage();
stats.getSum();
stats.getCount();
