// Declaration and initialization
int[] numbers = new int[5];
int[] values = {1, 2, 3, 4, 5};
String[] names = {"Alice", "Bob", "Charlie"};

// Enhanced for-loop
for (int n : numbers) {
    System.out.println(n);
}

// Multidimensional
int[][] matrix = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};

// Copy
int[] copy = Arrays.copyOf(values, values.length);
int[] partial = Arrays.copyOfRange(values, 1, 3);
