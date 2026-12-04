import java.time.*;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;

// Current date/time
LocalDate today = LocalDate.now();
LocalTime now = LocalTime.now();
LocalDateTime nowDT = LocalDateTime.now();

// Specific values
LocalDate date = LocalDate.of(2026, Month.MAY, 25);
LocalTime time = LocalTime.of(14, 30, 0);
LocalDateTime dt = LocalDateTime.of(2026, 5, 25, 14, 30);

// Parsing
LocalDate parsed = LocalDate.parse("2026-05-25");
LocalDateTime parsedDT = LocalDateTime.parse("2026-05-25T14:30:00");
LocalDate custom = LocalDate.parse("25/05/2026", DateTimeFormatter.ofPattern("dd/MM/yyyy"));

// Formatting
String formatted = today.format(DateTimeFormatter.ISO_LOCAL_DATE);
String customFmt = today.format(DateTimeFormatter.ofPattern("dd/MM/yyyy"));

// Manipulation
LocalDate tomorrow = today.plusDays(1);
LocalDate nextWeek = today.plusWeeks(1);
LocalDate nextMonth = today.plusMonths(1);
LocalDate lastYear = today.minusYears(1);
LocalDate firstOfMonth = today.withDayOfMonth(1);

// Difference
long daysBetween = ChronoUnit.DAYS.between(today, futureDate);
long monthsBetween = ChronoUnit.MONTHS.between(start, end);

// Compare
boolean isBefore = date1.isBefore(date2);
boolean isAfter = date1.isAfter(date2);
boolean isEqual = date1.isEqual(date2);
