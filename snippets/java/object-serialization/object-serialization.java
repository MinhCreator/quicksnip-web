import java.io.*;

// Serializable class
record Person(String name, int age) implements Serializable {
    private static final long serialVersionUID = 1L;
}

// Serialize
try (ObjectOutputStream out = new ObjectOutputStream(
        new FileOutputStream("person.ser"))) {
    out.writeObject(new Person("Alice", 30));
}

// Deserialize
try (ObjectInputStream in = new ObjectInputStream(
        new FileInputStream("person.ser"))) {
    Person p = (Person) in.readObject();
}
