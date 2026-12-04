public class Parent {
    protected int value;

    public Parent(int value) {
        this.value = value;
    }

    public void display() {
        System.out.println("Parent: " + value);
    }
}

public class Child extends Parent {
    private int value;

    public Child(int parentVal, int childVal) {
        super(parentVal);          // call parent constructor
        this.value = childVal;     // child's own field
    }

    @Override
    public void display() {
        super.display();           // call parent method
        System.out.println("Child: " + this.value);
    }
}
