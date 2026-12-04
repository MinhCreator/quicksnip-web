import java.util.Collections;

List<String> syncList = Collections.synchronizedList(new ArrayList<>());
List<String> unmodifiable = Collections.unmodifiableList(list);
Map<String, String> syncMap = Collections.synchronizedMap(new HashMap<>());

// Min / Max
String min = Collections.min(list);
String max = Collections.max(list, Comparator.comparing(String::length));

// Frequency
int freq = Collections.frequency(list, "target");

// Reverse / Shuffle / Rotate
Collections.reverse(list);
Collections.shuffle(list);
Collections.rotate(list, 3);

// Fill
Collections.fill(list, "default");
