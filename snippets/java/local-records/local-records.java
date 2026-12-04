public List<String> processTransactions(List<Transaction> transactions) {
    // Local record
    record Summary(String category, double total) {}

    return transactions.stream()
        .collect(Collectors.groupingBy(
            Transaction::getCategory,
            Collectors.summingDouble(Transaction::getAmount)
        ))
        .entrySet().stream()
        .map(e -> new Summary(e.getKey(), e.getValue()))
        .map(s -> s.category() + ": $" + s.total())
        .toList();
}
