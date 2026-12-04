import java.lang.annotation.*;

@Retention(RetentionPolicy.RUNTIME)       // available at runtime via reflection
@Target({ElementType.FIELD, ElementType.METHOD, ElementType.TYPE})
public @interface Validate {
    boolean required() default false;
    int minLength() default 0;
    int maxLength() default Integer.MAX_VALUE;
    String pattern() default "";
}
