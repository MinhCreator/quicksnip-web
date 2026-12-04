Optional<String> opt = Optional.of("hello");

opt.ifPresent(System.out::println);
opt.filter(s -> s.length() > 3).map(String::toUpperCase).orElse("DEFAULT");
String result = opt.orElseThrow(() -> new NoSuchElementException());
