@Deprecated(since = "2.0", forRemoval = true)
public void oldMethod() {}

@SuppressWarnings("unchecked")
List<String> list = (List<String>) rawList;

@Override
public String toString() { return "MyObject"; }

@SafeVarargs
public static <T> List<T> asList(T... args) {
    return Arrays.asList(args);
}

// FunctionalInterface
@FunctionalInterface
interface Calculator {
    int calculate(int a, int b);
}
