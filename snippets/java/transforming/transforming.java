Optional<Integer> length = optional.map(String::length);
Optional<String> upper = optional.flatMap(s -> Optional.of(s.toUpperCase()));
Optional<String> filtered = optional.filter(s -> s.length() > 3);
