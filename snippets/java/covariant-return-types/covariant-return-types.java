public class Base {
    public Base clone() {
        return new Base();
    }
}

public class Derived extends Base {
    @Override
    public Derived clone() {   // covariant return type
        return new Derived();
    }
}
