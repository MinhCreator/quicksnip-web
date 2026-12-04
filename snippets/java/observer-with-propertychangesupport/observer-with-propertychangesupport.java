import java.beans.PropertyChangeListener;
import java.beans.PropertyChangeSupport;

public class ObservableModel {
    private final PropertyChangeSupport support = new PropertyChangeSupport(this);
    private String name;

    public void addListener(PropertyChangeListener listener) {
        support.addPropertyChangeListener(listener);
    }

    public void removeListener(PropertyChangeListener listener) {
        support.removePropertyChangeListener(listener);
    }

    public void setName(String newName) {
        String oldName = this.name;
        this.name = newName;
        support.firePropertyChange("name", oldName, newName);
    }
}

// Observer
public class ConsoleView implements PropertyChangeListener {
    @Override
    public void propertyChange(PropertyChangeEvent evt) {
        System.out.println(evt.getPropertyName() + ": " +
            evt.getOldValue() + " -> " + evt.getNewValue());
    }
}

// Usage
ObservableModel model = new ObservableModel();
model.addListener(new ConsoleView());
model.setName("Alice");  // prints: name: null -> Alice
