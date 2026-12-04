public class ValidatorProcessor {
    public static List<String> validate(Object obj) throws IllegalAccessException {
        List<String> errors = new ArrayList<>();

        for (Field field : obj.getClass().getDeclaredFields()) {
            Validate annotation = field.getAnnotation(Validate.class);
            if (annotation == null) continue;

            field.setAccessible(true);
            Object value = field.get(obj);

            if (annotation.required() && (value == null || value.toString().isEmpty())) {
                errors.add(field.getName() + " is required");
            }

            if (value != null) {
                String str = value.toString();
                if (str.length() < annotation.minLength()) {
                    errors.add(field.getName() + " min length is " + annotation.minLength());
                }
                if (str.length() > annotation.maxLength()) {
                    errors.add(field.getName() + " max length is " + annotation.maxLength());
                }
                if (!annotation.pattern().isEmpty() && !str.matches(annotation.pattern())) {
                    errors.add(field.getName() + " does not match pattern");
                }
            }
        }
        return errors;
    }
}
