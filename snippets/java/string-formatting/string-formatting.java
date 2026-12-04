// String.format
String msg = String.format("Hello %s, you have %d new messages", name, count);

// printf
System.out.printf("Price: $%.2f%n", 19.995);  // "Price: $20.00"

// Text blocks (Java 13+)
String json = """
    {
        "name": "%s",
        "age": %d
    }
    """.formatted(name, age);

String html = """
    <html>
        <body>
            <h1>Hello</h1>
        </body>
    </html>
    """;
