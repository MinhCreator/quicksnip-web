public interface UIFactory {
    Button createButton();
    Checkbox createCheckbox();
    TextField createTextField();
}

public class DarkThemeFactory implements UIFactory {
    @Override public Button createButton() { return new DarkButton(); }
    @Override public Checkbox createCheckbox() { return new DarkCheckbox(); }
    @Override public TextField createTextField() { return new DarkTextField(); }
}

public class LightThemeFactory implements UIFactory {
    @Override public Button createButton() { return new LightButton(); }
    @Override public Checkbox createCheckbox() { return new LightCheckbox(); }
    @Override public TextField createTextField() { return new LightTextField(); }
}

// Usage
UIFactory factory = new DarkThemeFactory();
Button button = factory.createButton();
button.render();
