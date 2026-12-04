// For
for (int i = 0; i < 10; i++) {
    System.out.println(i);
}

// Enhanced for
for (String name : names) {
    System.out.println(name);
}

// While
while (scanner.hasNext()) {
    process(scanner.next());
}

// Do-while
do {
    input = read();
} while (input != null);

// For-each with Iterator
import java.util.Iterator;
Iterator<String> it = list.iterator();
while (it.hasNext()) {
    String item = it.next();
}
