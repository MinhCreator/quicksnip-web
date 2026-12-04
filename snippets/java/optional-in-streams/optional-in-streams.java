// flatMap Optional to Stream
List<String> result = optionals.stream()
    .flatMap(Optional::stream)
    .collect(Collectors.toList());
