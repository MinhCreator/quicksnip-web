Duration duration = Duration.ofHours(2);
Duration halfDay = Duration.ofMinutes(30);
long minutes = duration.toMinutes();

Period period = Period.ofMonths(6);
Period tenDays = Period.ofDays(10);
int months = period.getMonths();

// Between
Duration elapsed = Duration.between(startTime, endTime);
Period age = Period.between(birthDate, today);
