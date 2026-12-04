ZonedDateTime zdt = ZonedDateTime.now(ZoneId.of("Asia/Ho_Chi_Minh"));
ZonedDateTime utc = ZonedDateTime.now(ZoneOffset.UTC);

// Convert zone
ZonedDateTime ny = zdt.withZoneSameInstant(ZoneId.of("America/New_York"));

// Offset from UTC
OffsetDateTime odt = OffsetDateTime.now();
OffsetDateTime fixed = OffsetDateTime.of(2026, 5, 25, 14, 30, 0, 0, ZoneOffset.ofHours(7));
