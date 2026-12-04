public class Employee {
    private String name;
    private String department;
    private double salary;

    public Employee(String name) {
        this(name, "General", 0);
    }

    public Employee(String name, String department) {
        this(name, department, 30000);
    }

    public Employee(String name, String department, double salary) {
        this.name = name;
        this.department = department;
        this.salary = salary;
    }
}
