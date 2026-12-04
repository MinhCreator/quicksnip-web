Instant now = Instant.now();                            // UTC timestamp
Instant epoch = Instant.ofEpochSecond(1_700_000_000);
long epochMillis = now.toEpochMilli();

// Convert to LocalDateTime
LocalDateTime ldt = LocalDateTime.ofInstant(now, ZoneId.systemDefault());
