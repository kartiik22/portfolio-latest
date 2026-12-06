# Programming Structures in Java — SDE-2 Interview Preparation

> **Level:** Strong fundamentals + internal working + practical coding + SDE-2 interview questions.
>
> **Topics Covered:**
> 1. Defining Classes in Java
> 2. Objects and Object Creation
> 3. Constructors
> 4. Constructor Overloading and Chaining
> 5. Methods in Java
> 6. Method Overloading and Overriding
> 7. Access Specifiers / Access Modifiers
> 8. Static Members
> 9. Final Members
> 10. Comments in Java
> 11. Important SDE-2 Interview Questions
> 12. Practical Coding Exercises

---

# 1. Defining Classes in Java

## 1.1 What is a Class?

A class is a blueprint or template used to define the properties and behaviors of objects.

A class defines:

- Fields (variables): Represent the state of an object.
- Methods: Represent the behavior of an object.
- Constructors: Initialize objects.
- Initialization blocks: Execute initialization logic.
- Nested classes and interfaces: Define types inside another type.

Example:

    class Employee {

        // Fields
        int id;
        String name;
        double salary;

        // Method
        void displayDetails() {

            System.out.println("ID: " + id);
            System.out.println("Name: " + name);
            System.out.println("Salary: " + salary);

        }

    }

Here:

- `Employee` is a class.
- `id`, `name`, and `salary` are instance variables.
- `displayDetails()` is an instance method.

## 1.2 Basic Class Syntax

    class ClassName {

        // Instance variables

        // Static variables

        // Constructors

        // Instance methods

        // Static methods

        // Initialization blocks

        // Nested classes

    }

Example:

    public class Employee {

        int id;
        String name;

        Employee(int id, String name) {

            this.id = id;
            this.name = name;

        }

        void display() {

            System.out.println(id + " " + name);

        }

    }

## 1.3 What is an Object?

An object is an instance of a class.

A class defines the structure, while an object represents an actual instance with its own state.

Example:

    class Employee {

        int id;
        String name;

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp1 = new Employee();

            emp1.id = 101;
            emp1.name = "Kartik";

            Employee emp2 = new Employee();

            emp2.id = 102;
            emp2.name = "Rahul";

            System.out.println(emp1.name);
            System.out.println(emp2.name);

        }

    }

Output:

    Kartik
    Rahul

Here:

- `Employee` is the class.
- `emp1` and `emp2` are reference variables.
- `new Employee()` creates an object.
- Both objects have separate instance state.

## 1.4 Understanding Object Creation

Consider:

    Employee emp = new Employee();

There are three important parts:

| Expression | Meaning |
|---|---|
| Employee | Reference variable type |
| emp | Reference variable |
| new Employee() | Creates and initializes an object |

Conceptually:

    Stack
    ----------------------
    emp
      |
      |
      v
    Heap
    ----------------------
    Employee Object
        id = 0
        name = null
    ----------------------

The object is conceptually allocated on the heap.

The local reference variable is part of the current method's execution frame.

Important: Java does not guarantee that every physical allocation will remain a separate heap allocation after JIT optimizations.

## 1.5 Default Values of Instance Variables

When an object is created, instance fields receive default values before explicit initialization.

| Data Type | Default Value |
|---|---|
| byte | 0 |
| short | 0 |
| int | 0 |
| long | 0L |
| float | 0.0f |
| double | 0.0d |
| char | '\u0000' |
| boolean | false |
| Reference types | null |

Example:

    class Employee {

        int id;
        double salary;
        boolean active;
        String name;

        void display() {

            System.out.println(id);
            System.out.println(salary);
            System.out.println(active);
            System.out.println(name);

        }

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp = new Employee();

            emp.display();

        }

    }

Output:

    0
    0.0
    false
    null

Important distinction:

Local variables do not automatically receive default values.

Example:

    public class Main {

        public static void main(String[] args) {

            int number;

            // Compilation error:
            // Variable number might not have been initialized.

            // System.out.println(number);

        }

    }

Instance variables and static fields receive default values, but local variables must be definitely assigned before use.

## 1.6 Instance Variables vs Local Variables

| Instance Variable | Local Variable |
|---|---|
| Declared inside a class but outside methods and constructors | Declared inside a method, constructor, or block |
| Belongs to an object | Belongs to a method execution or block |
| Gets a default value | Must be definitely assigned before use |
| Lifetime is associated with object reachability | Scope is limited to its declaring block |
| Can have access modifiers | Cannot use ordinary field access modifiers |

Example:

    class Employee {

        // Instance variable
        int salary = 50000;

        void display() {

            // Local variable
            int bonus = 5000;

            System.out.println(salary);
            System.out.println(bonus);

        }

    }

## 1.7 Reference Variables and Multiple References

Two reference variables can point to the same object.

Example:

    class Employee {

        String name;

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp1 = new Employee();

            emp1.name = "Kartik";

            Employee emp2 = emp1;

            emp2.name = "Rahul";

            System.out.println(emp1.name);
            System.out.println(emp2.name);

        }

    }

Output:

    Rahul
    Rahul

Why?

Both `emp1` and `emp2` refer to the same object.

    emp1 --------+
                |
                v
          Employee Object
             name = Rahul
                ^
                |
    emp2 --------+

Changing the object through either reference is visible through the other reference.

### SDE-2 Interview Point

Java is pass-by-value.

When an object reference is passed to a method, a copy of the reference value is passed.

The method can modify the object through that reference, but reassigning its local reference does not reassign the caller's variable.

Example:

    class Employee {

        String name;

        Employee(String name) {
            this.name = name;
        }

    }

    public class Main {

        static void modify(Employee emp) {

            emp.name = "Rahul";

        }

        static void reassign(Employee emp) {

            emp = new Employee("Amit");

        }

        public static void main(String[] args) {

            Employee employee = new Employee("Kartik");

            modify(employee);

            System.out.println(employee.name);

            reassign(employee);

            System.out.println(employee.name);

        }

    }

Output:

    Rahul
    Rahul

Explanation:

- `modify()` changes the original object.
- `reassign()` changes only its local copy of the reference.

---

# 2. Constructors in Java

## 2.1 What is a Constructor?

A constructor is a special member of a class used to initialize newly created objects.

Important characteristics:

1. Constructor name must match the class name.
2. Constructors do not have a return type, not even `void`.
3. Constructors execute during object creation.
4. Constructors can be overloaded.
5. Constructors are not inherited.
6. Constructors cannot be overridden.
7. Constructors can have access modifiers.
8. Constructors can call other constructors using `this()` or superclass constructors using `super()`.

Example:

    class Employee {

        int id;
        String name;

        Employee() {

            id = 101;
            name = "Kartik";

        }

        void display() {

            System.out.println(id + " " + name);

        }

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp = new Employee();

            emp.display();

        }

    }

Output:

    101 Kartik

## 2.2 Why Do We Need Constructors?

Without constructors:

    class Employee {

        int id;
        String name;

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp = new Employee();

            emp.id = 101;
            emp.name = "Kartik";

        }

    }

Every object must be initialized manually.

With constructors:

    class Employee {

        int id;
        String name;

        Employee(int id, String name) {

            this.id = id;
            this.name = name;

        }

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp =
                new Employee(101, "Kartik");

        }

    }

Advantages:

- Ensures initialization during object creation.
- Reduces repetitive initialization code.
- Helps establish valid object state.
- Supports constructor overloading.
- Allows dependency initialization.

---

## 2.3 Types of Constructors

Java discussions commonly classify constructors into:

1. Default Constructor.
2. No-Argument Constructor.
3. Parameterized Constructor.
4. Copy Constructor Pattern.

### A. Default Constructor

If a class does not declare any constructor, the compiler provides a default no-argument constructor.

Example:

    class Employee {

        int id;
        String name;

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp = new Employee();

        }

    }

The compiler provides a default constructor conceptually similar to:

    class Employee {

        int id;
        String name;

        Employee() {

            super();

        }

    }

Important:

The compiler-generated default constructor is provided only when the class declares no constructors.

If you declare even one constructor, the compiler does not automatically generate a default constructor.

### B. No-Argument Constructor

A constructor explicitly written without parameters.

    class Employee {

        int id;
        String name;

        Employee() {

            id = 101;
            name = "Kartik";

        }

    }

This is not the same thing as a compiler-generated default constructor.

Difference:

| Default Constructor | Explicit No-Argument Constructor |
|---|---|
| Generated by compiler | Written by developer |
| Exists only if no constructor is declared | Exists because developer declares it |
| Performs superclass constructor invocation and normal initialization | Can contain custom initialization logic |

### C. Parameterized Constructor

A constructor that accepts parameters.

    class Employee {

        int id;
        String name;
        double salary;

        Employee(
            int id,
            String name,
            double salary
        ) {

            this.id = id;
            this.name = name;
            this.salary = salary;

        }

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp =
                new Employee(101, "Kartik", 60000);

        }

    }

Advantages:

- Initialize objects with different values.
- Reduce repeated assignments.
- Establish object invariants.
- Improve readability.

### D. Copy Constructor Pattern

Java does not provide a special built-in copy constructor feature like C++.

However, developers can implement a constructor that accepts an object of the same class.

Example:

    class Employee {

        int id;
        String name;

        Employee(int id, String name) {

            this.id = id;
            this.name = name;

        }

        Employee(Employee other) {

            this.id = other.id;
            this.name = other.name;

        }

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp1 =
                new Employee(101, "Kartik");

            Employee emp2 =
                new Employee(emp1);

            System.out.println(emp2.id);
            System.out.println(emp2.name);

        }

    }

Output:

    101
    Kartik

Important:

This example performs a shallow copy of the fields shown.

If a class contains mutable objects as fields, copying their references does not create independent copies of those objects.

---

## 2.4 Constructor Overloading

Constructor overloading means defining multiple constructors in the same class with different parameter lists.

Example:

    class Employee {

        int id;
        String name;
        double salary;

        Employee() {

            this.id = 0;
            this.name = "Unknown";
            this.salary = 0;

        }

        Employee(int id, String name) {

            this.id = id;
            this.name = name;

        }

        Employee(
            int id,
            String name,
            double salary
        ) {

            this.id = id;
            this.name = name;
            this.salary = salary;

        }

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp1 = new Employee();

            Employee emp2 =
                new Employee(101, "Kartik");

            Employee emp3 =
                new Employee(102, "Rahul", 70000);

        }

    }

### Important

Constructors can be overloaded, but they cannot be overridden.

Reason:

Constructors are not inherited by subclasses.

## 2.5 Constructor Chaining Using this()

Constructor chaining means invoking another constructor from a constructor.

We use:

    this()

Example:

    class Employee {

        int id;
        String name;
        double salary;

        Employee() {

            this(0, "Unknown", 0);

        }

        Employee(int id, String name) {

            this(id, name, 0);

        }

        Employee(
            int id,
            String name,
            double salary
        ) {

            this.id = id;
            this.name = name;
            this.salary = salary;

        }

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp =
                new Employee(101, "Kartik");

            System.out.println(emp.salary);

        }

    }

Output:

    0.0

Advantages:

- Avoids duplicate initialization code.
- Centralizes object initialization.
- Improves maintainability.

### Important Rules of this()

1. `this()` must be the first constructor statement in traditional constructor syntax.
2. A constructor cannot directly or indirectly invoke itself recursively through constructor chaining.
3. A constructor can invoke another constructor only through one explicit constructor invocation.
4. `this()` and an explicit `super()` cannot both be used in the same constructor.

Modern Java note:

Java 25 supports flexible constructor bodies, allowing restricted statements before an explicit constructor invocation, subject to language rules. Traditional constructor chaining and the standard interview form still use `this()` or `super()` as the first statement.

## 2.6 Constructor Chaining Using super()

`super()` invokes a constructor of the immediate parent class.

Example:

    class Person {

        String name;

        Person(String name) {

            this.name = name;

        }

    }

    class Employee extends Person {

        int id;

        Employee(int id, String name) {

            super(name);

            this.id = id;

        }

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp =
                new Employee(101, "Kartik");

            System.out.println(emp.name);
            System.out.println(emp.id);

        }

    }

Output:

    Kartik
    101

### Difference Between this() and super()

| this() | super() |
|---|---|
| Calls another constructor in the same class | Calls a superclass constructor |
| Used for constructor chaining within a class | Used for parent initialization |
| Cannot be combined with explicit super() in the same constructor | Cannot be combined with explicit this() in the same constructor |

## 2.7 Constructor Execution Order in Inheritance

Example:

    class Parent {

        Parent() {

            System.out.println("Parent Constructor");

        }

    }

    class Child extends Parent {

        Child() {

            System.out.println("Child Constructor");

        }

    }

    public class Main {

        public static void main(String[] args) {

            Child obj = new Child();

        }

    }

Output:

    Parent Constructor
    Child Constructor

Why?

The superclass constructor executes before the subclass constructor body.

This ensures the parent part of the object is initialized before subclass-specific initialization completes.

### More Detailed Initialization Order

For a normal object creation involving inheritance, a useful conceptual order is:

1. Class initialization where required.
2. Memory allocation and default field values.
3. Superclass construction and initialization.
4. Subclass instance initialization.
5. Subclass constructor body.

More precisely, superclass instance initialization and constructor execution happen as part of the chained constructor process before subclass instance initialization and its constructor body.

Example:

    class Parent {

        int parentValue = initializeParent();

        Parent() {

            System.out.println("Parent constructor");

        }

        int initializeParent() {

            System.out.println("Parent field initialization");

            return 10;

        }

    }

    class Child extends Parent {

        int childValue = initializeChild();

        Child() {

            System.out.println("Child constructor");

        }

        int initializeChild() {

            System.out.println("Child field initialization");

            return 20;

        }

    }

    public class Main {

        public static void main(String[] args) {

            new Child();

        }

    }

Output:

    Parent field initialization
    Parent constructor
    Child field initialization
    Child constructor

## 2.8 Can Constructors Be Private?

Yes.

Private constructors restrict object creation from outside the declaring class.

Common use cases:

- Singleton pattern.
- Utility classes.
- Factory methods.
- Controlled object creation.

Example:

    class DatabaseConnection {

        private DatabaseConnection() {

            System.out.println("Connection object created");

        }

        public static DatabaseConnection createConnection() {

            return new DatabaseConnection();

        }

    }

    public class Main {

        public static void main(String[] args) {

            DatabaseConnection connection =
                DatabaseConnection.createConnection();

        }

    }

The following is not allowed outside the class:

    DatabaseConnection connection =
        new DatabaseConnection();

Reason:

The constructor is private.

---

# 3. Methods in Java

## 3.1 What is a Method?

A method is a block of code that performs a specific operation.

Methods help with:

- Code reusability.
- Separation of responsibilities.
- Readability.
- Maintainability.
- Encapsulation.
- Testability.

Basic syntax:

    accessModifier returnType methodName(parameters) {

        // Method body

        return value;

    }

Example:

    class Calculator {

        int add(int a, int b) {

            return a + b;

        }

    }

    public class Main {

        public static void main(String[] args) {

            Calculator calculator = new Calculator();

            int result = calculator.add(10, 20);

            System.out.println(result);

        }

    }

Output:

    30

## 3.2 Components of a Method

    public int calculate(int a, int b) {

        return a + b;

    }

| Component | Meaning |
|---|---|
| public | Access modifier |
| int | Return type |
| calculate | Method name |
| int a, int b | Parameters |
| return a + b | Return statement |

## 3.3 Types of Methods

### A. Instance Methods

Instance methods belong to objects.

They can access:

- Instance variables.
- Static variables.
- Instance methods.
- Static methods.

Example:

    class Employee {

        String name;

        void display() {

            System.out.println(name);

        }

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp = new Employee();

            emp.name = "Kartik";

            emp.display();

        }

    }

### B. Static Methods

Static methods belong to the class rather than individual instances.

They can directly access:

- Static variables.
- Static methods.

They cannot directly access instance members without an object reference.

Example:

    class Calculator {

        static int add(int a, int b) {

            return a + b;

        }

    }

    public class Main {

        public static void main(String[] args) {

            int result = Calculator.add(10, 20);

            System.out.println(result);

        }

    }

Output:

    30

### C. Abstract Methods

An abstract method has no implementation in the declaring abstract class or interface method declaration.

Example:

    abstract class Animal {

        abstract void sound();

    }

    class Dog extends Animal {

        @Override
        void sound() {

            System.out.println("Bark");

        }

    }

    public class Main {

        public static void main(String[] args) {

            Animal animal = new Dog();

            animal.sound();

        }

    }

Output:

    Bark

### D. Final Methods

A final method cannot be overridden in a subclass.

Example:

    class Parent {

        final void display() {

            System.out.println("Parent display");

        }

    }

    class Child extends Parent {

        // Compilation error if uncommented:
        //
        // @Override
        // void display() {
        //     System.out.println("Child display");
        // }

    }

### E. Synchronized Methods

A synchronized instance method acquires the monitor associated with the current object.

A synchronized static method acquires the monitor associated with the declaring Class object.

Example:

    class Counter {

        private int count = 0;

        public synchronized void increment() {

            count++;

        }

        public synchronized int getCount() {

            return count;

        }

    }

Synchronized methods are used for coordinating access to shared mutable state.

Important:

Synchronization does not automatically make every operation in an application thread-safe.

---

# 4. Method Parameters and Return Types

## 4.1 Method With No Parameters and No Return Value

    void display() {

        System.out.println("Hello");

    }

## 4.2 Method With Parameters and No Return Value

    void display(String name) {

        System.out.println(name);

    }

## 4.3 Method With No Parameters and Return Value

    int getNumber() {

        return 100;

    }

## 4.4 Method With Parameters and Return Value

    int add(int a, int b) {

        return a + b;

    }

## 4.5 Variable-Length Arguments (Varargs)

Varargs allow a method to accept a variable number of arguments.

Syntax:

    void methodName(int... numbers)

Example:

    class Calculator {

        static int sum(int... numbers) {

            int total = 0;

            for (int number : numbers) {

                total += number;

            }

            return total;

        }

    }

    public class Main {

        public static void main(String[] args) {

            System.out.println(Calculator.sum(10, 20));

            System.out.println(
                Calculator.sum(10, 20, 30, 40)
            );

        }

    }

Output:

    30
    100

Important rules:

- A method can have only one varargs parameter.
- Varargs must be the last parameter.
- A varargs parameter is treated as an array inside the method.

Example:

    void display(String name, int... numbers) {

        // Valid

    }

Invalid:

    void display(int... numbers, String name) {

        // Compilation error

    }

---

# 5. Method Overloading

## 5.1 What is Method Overloading?

Method overloading means defining multiple methods with the same name but different parameter lists within a class.

It is an example of compile-time polymorphism.

Example:

    class Calculator {

        int add(int a, int b) {

            return a + b;

        }

        int add(int a, int b, int c) {

            return a + b + c;

        }

        double add(double a, double b) {

            return a + b;

        }

    }

    public class Main {

        public static void main(String[] args) {

            Calculator calculator = new Calculator();

            System.out.println(calculator.add(10, 20));

            System.out.println(calculator.add(10, 20, 30));

            System.out.println(calculator.add(10.5, 20.5));

        }

    }

Output:

    30
    60
    31.0

### Rules of Method Overloading

Methods can be overloaded by changing:

1. Number of parameters.
2. Parameter data types.
3. Order of parameter types.

Example:

    class Printer {

        void print(int value) {

            System.out.println(value);

        }

        void print(String value) {

            System.out.println(value);

        }

        void print(int value, String name) {

            System.out.println(value + " " + name);

        }

        void print(String name, int value) {

            System.out.println(name + " " + value);

        }

    }

### Can We Overload Methods by Changing Only Return Type?

No.

Example:

    class Calculator {

        int add(int a, int b) {

            return a + b;

        }

        // Compilation error:
        //
        // double add(int a, int b) {
        //     return a + b;
        // }

    }

Reason:

The method signature does not include the return type.

For overload resolution, the compiler distinguishes methods through their names and parameter lists.

### Can Static Methods Be Overloaded?

Yes.

Example:

    class Calculator {

        static int add(int a, int b) {

            return a + b;

        }

        static double add(double a, double b) {

            return a + b;

        }

    }

### Can Main Method Be Overloaded?

Yes.

Example:

    public class Main {

        public static void main(String[] args) {

            System.out.println("Standard main");

        }

        public static void main(int number) {

            System.out.println("Overloaded main");

        }

    }

The Java launcher uses an applicable entry-point main method.

Calling the overloaded method manually is also possible:

    Main.main(10);

Output:

    Overloaded main

---

# 6. Method Overriding

## 6.1 What is Method Overriding?

Method overriding occurs when a subclass provides its own implementation of an inherited instance method.

It is an example of runtime polymorphism.

Example:

    class Animal {

        void sound() {

            System.out.println("Animal sound");

        }

    }

    class Dog extends Animal {

        @Override
        void sound() {

            System.out.println("Dog barks");

        }

    }

    public class Main {

        public static void main(String[] args) {

            Animal animal = new Dog();

            animal.sound();

        }

    }

Output:

    Dog barks

Why?

The reference type is `Animal`, but the actual object type is `Dog`.

For an overridable instance method, the JVM dispatches the call based on the actual object's runtime class.

## 6.2 Rules of Method Overriding

1. There must be an inheritance relationship.
2. The method must be eligible for overriding.
3. The method name must match.
4. The parameter types must match.
5. Return type must be the same or covariant.
6. Access visibility cannot be reduced.
7. A final method cannot be overridden.
8. Static methods are hidden, not overridden.
9. Private methods are not inherited and therefore cannot be overridden.
10. Constructors cannot be overridden.

## 6.3 Covariant Return Types

A subclass may override a method and return a subtype of the original return type.

Example:

    class Animal {
    }

    class Dog extends Animal {
    }

    class Parent {

        Animal getAnimal() {

            return new Animal();

        }

    }

    class Child extends Parent {

        @Override
        Dog getAnimal() {

            return new Dog();

        }

    }

Important:

The overriding method's return type must be compatible through covariance for reference types.

Primitive return types cannot use covariant return types.

## 6.4 Static Method Hiding

Static methods belong to classes, not individual objects.

When a subclass declares a static method with the same signature as an accessible inherited static method, it hides the parent method.

Example:

    class Parent {

        static void display() {

            System.out.println("Parent");

        }

    }

    class Child extends Parent {

        static void display() {

            System.out.println("Child");

        }

    }

    public class Main {

        public static void main(String[] args) {

            Parent obj = new Child();

            obj.display();

        }

    }

Output:

    Parent

Why?

Static method selection is based on the compile-time reference type, not runtime object type.

### Difference Between Overloading and Overriding

| Method Overloading | Method Overriding |
|---|---|
| Same method name | Same method signature |
| Different parameter lists | Same parameter list |
| Does not require inheritance | Requires inheritance |
| Compile-time polymorphism | Runtime polymorphism |
| Return type alone cannot distinguish overloads | Covariant reference return type is allowed |
| Static methods can be overloaded | Static methods are hidden, not overridden |
| Private methods can be overloaded | Private methods cannot be overridden |

---

# 7. Access Specifiers / Access Modifiers

## 7.1 What are Access Modifiers?

Access modifiers define where classes, methods, constructors, and fields can be accessed.

Java provides four access levels:

1. private
2. default (package-private)
3. protected
4. public

They are used to implement encapsulation and control access to class members.

## 7.2 Four Access Levels

| Modifier | Same Class | Same Package | Subclass in Different Package | Other Packages |
|---|---|---|---|---|
| private | Yes | No | No | No |
| default | Yes | Yes | No | No |
| protected | Yes | Yes | Yes, subject to access rules | No |
| public | Yes | Yes | Yes | Yes |

Important:

`default` is not a keyword used to declare package-private access.

When no access modifier is specified, the member receives package-private access.

## 7.3 Private Modifier

Private members are accessible only within the declaring top-level class, including its nested members where Java's access rules permit access.

Example:

    class Employee {

        private double salary = 50000;

        private void displaySalary() {

            System.out.println(salary);

        }

        public void showDetails() {

            displaySalary();

        }

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp = new Employee();

            emp.showDetails();

            // Not allowed:
            //
            // System.out.println(emp.salary);

            // Not allowed:
            //
            // emp.displaySalary();

        }

    }

Why use private?

- Protect internal state.
- Prevent uncontrolled modification.
- Enforce validation.
- Support encapsulation.
- Hide implementation details.

### Encapsulation Example

    class BankAccount {

        private double balance;

        public BankAccount(double initialBalance) {

            if (initialBalance < 0) {

                throw new IllegalArgumentException(
                    "Balance cannot be negative"
                );

            }

            this.balance = initialBalance;

        }

        public double getBalance() {

            return balance;

        }

        public void deposit(double amount) {

            if (amount <= 0) {

                throw new IllegalArgumentException(
                    "Deposit must be positive"
                );

            }

            balance += amount;

        }

    }

Here, external code cannot directly modify the balance field.

It must use controlled methods.

Important SDE-2 point:

Encapsulation is not simply using getters and setters everywhere.

The real objective is to protect invariants and expose only meaningful operations.

## 7.4 Default / Package-Private Modifier

If no access modifier is specified, Java provides package-private access.

Example:

    class Employee {

        int id;

        void display() {

            System.out.println(id);

        }

    }

Both `id` and `display()` are accessible to other classes in the same package.

Example:

    package company;

    class Employee {

        int id = 101;

    }

    class Main {

        public static void main(String[] args) {

            Employee emp = new Employee();

            System.out.println(emp.id);

        }

    }

This works because both classes belong to the same package.

Outside the package, the package-private class and its package-private members are not directly accessible through ordinary Java access rules.

## 7.5 Protected Modifier

Protected members are accessible:

1. Inside the same package.
2. In subclasses located in other packages, subject to the protected access rules.

Example:

File: Parent.java

    package company;

    public class Parent {

        protected int salary = 50000;

    }

File: Child.java

    package employees;

    import company.Parent;

    public class Child extends Parent {

        public void display() {

            System.out.println(salary);

        }

    }

The subclass can access the protected member.

Important SDE-2 concept:

Cross-package protected access is more restricted than simply saying every subclass can access the member through any Parent object.

In another package, a subclass's access is controlled through the subclass inheritance context.

For example, this is not generally allowed:

    package employees;

    import company.Parent;

    public class Child extends Parent {

        void test(Parent parent) {

            // Not allowed:
            //
            // System.out.println(parent.salary);

            System.out.println(this.salary);

        }

    }

The protected access rules are tied to the subclass type and receiver reference.

## 7.6 Public Modifier

Public members are accessible wherever their declaring type is accessible.

Example:

    package company;

    public class Employee {

        public int id = 101;

        public void display() {

            System.out.println(id);

        }

    }

Another package:

    package app;

    import company.Employee;

    public class Main {

        public static void main(String[] args) {

            Employee emp = new Employee();

            emp.display();

        }

    }

## 7.7 Access Modifiers for Top-Level Classes

An ordinary top-level class can have:

- public
- package-private (no modifier)

It cannot be declared as private or protected.

Example:

    public class Employee {
    }

Or:

    class Department {
    }

Invalid:

    private class Employee {
    }

    protected class Department {
    }

Nested classes have more access-modifier options.

## 7.8 Access Modifiers for Constructors

Constructors also support access modifiers.

Example:

    public class Employee {

        private Employee() {

        }

        public static Employee create() {

            return new Employee();

        }

    }

This allows controlled object creation.

## 7.9 Access Modifier Practical Comparison

| Use Case | Recommended Access |
|---|---|
| Internal implementation field | private |
| Internal helper method | private |
| Subclass extension point | protected, when genuinely needed |
| Package-level implementation detail | package-private |
| External application API | public |
| Controlled object construction | private or package-private constructor |

SDE-2 recommendation:

Prefer the least permissive access level that satisfies the actual design requirement.

---

# 8. Static Members in Java

## 8.1 What is Static?

The `static` keyword associates a member with the class rather than individual objects.

Static members are shared at the class level.

Java supports static:

- Variables.
- Methods.
- Initialization blocks.
- Nested classes.
- Imports of eligible static members.

## 8.2 Static Variables

A static variable belongs to a class.

Only one class-level variable is associated with that class definition in a given class-loader context.

Example:

    class Employee {

        int id;

        static String company = "OpenAI";

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp1 = new Employee();

            emp1.id = 101;

            Employee emp2 = new Employee();

            emp2.id = 102;

            System.out.println(Employee.company);

        }

    }

Both objects share the same static field.

Conceptually:

    Employee Class
    -------------------------
    static company = "OpenAI"
    -------------------------

          |          |
          v          v

       emp1         emp2
       id=101       id=102

Important:

- Instance fields belong to individual objects.
- Static fields belong to the class-level state.
- All instances of the class can access the same static field.
- Static fields are not copied into each object as separate independent fields.

## 8.3 Static Method

A static method belongs to a class rather than an object.

Example:

    class MathUtility {

        static int square(int number) {

            return number * number;

        }

    }

    public class Main {

        public static void main(String[] args) {

            int result = MathUtility.square(5);

            System.out.println(result);

        }

    }

Output:

    25

No object is required to call `square()`.

## 8.4 Why Cannot Static Methods Directly Access Instance Variables?

Consider:

    class Employee {

        String name = "Kartik";

        static void display() {

            // Compilation error:
            //
            // System.out.println(name);

        }

    }

Reason:

An instance variable belongs to an object.

A static method does not have an implicit current object reference.

The method does not know which Employee object's `name` should be accessed.

Correct approach:

    class Employee {

        String name = "Kartik";

        static void display(Employee emp) {

            System.out.println(emp.name);

        }

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp = new Employee();

            Employee.display(emp);

        }

    }

## 8.5 Can Static Methods Access Instance Methods?

Not directly.

They need an object reference.

Example:

    class Employee {

        void display() {

            System.out.println("Employee");

        }

        static void callDisplay() {

            Employee emp = new Employee();

            emp.display();

        }

    }

## 8.6 Static Initialization Block

A static block executes during class initialization.

Example:

    class Database {

        static String url;

        static {

            url = "jdbc:mysql://localhost:3306/company";

            System.out.println("Static initialization executed");

        }

    }

    public class Main {

        public static void main(String[] args) {

            System.out.println(Database.url);

        }

    }

Output:

    Static initialization executed
    jdbc:mysql://localhost:3306/company

Important:

- Static initialization logic is executed when the class is initialized.
- It executes once per class initialization in a given class-loader context.
- Static blocks execute in their textual order along with static field initializers.

Example:

    class Test {

        static int a = 10;

        static {

            System.out.println("Block 1");

        }

        static int b = 20;

        static {

            System.out.println("Block 2");

        }

    }

## 8.7 Static Nested Class

A static nested class is declared inside another class using `static`.

Example:

    class Outer {

        static int value = 100;

        static class Nested {

            void display() {

                System.out.println(value);

            }

        }

    }

    public class Main {

        public static void main(String[] args) {

            Outer.Nested obj =
                new Outer.Nested();

            obj.display();

        }

    }

Output:

    100

Important difference:

A static nested class does not require an instance of the enclosing class.

It can directly access static members of the enclosing class, but it cannot directly access the enclosing class's instance members without an enclosing object reference.

## 8.8 Static vs Instance Members

| Static Member | Instance Member |
|---|---|
| Associated with class | Associated with object |
| One class-level field per defining class-loader context | Separate instance state per object |
| Can be accessed using class name | Usually accessed through an object |
| Static methods have no implicit `this` | Instance methods have `this` |
| Cannot directly access instance members | Can access static and instance members |
| Static methods are hidden, not overridden | Instance methods can be overridden when eligible |

## 8.9 Is Static Variable Thread-Safe?

No.

Static does not mean thread-safe.

Example:

    class Counter {

        static int count = 0;

        static void increment() {

            count++;

        }

    }

If multiple threads execute `increment()` simultaneously, updates can be lost.

Why?

The increment operation is a read-modify-write sequence and is not atomic.

Possible solution:

    class Counter {

        static int count = 0;

        static synchronized void increment() {

            count++;

        }

    }

Another solution:

    import java.util.concurrent.atomic.AtomicInteger;

    class Counter {

        static AtomicInteger count =
            new AtomicInteger(0);

        static void increment() {

            count.incrementAndGet();

        }

    }

SDE-2 takeaway:

Static controls ownership and access semantics. It does not provide synchronization or thread safety.

---

# 9. Final Members in Java

## 9.1 What is final?

The `final` keyword restricts modification or extension, depending on where it is applied.

Java supports final:

1. Variables.
2. Methods.
3. Classes.
4. Parameters.

## 9.2 Final Variables

A final variable can be assigned only once.

Example:

    public class Main {

        public static void main(String[] args) {

            final int MAX_USERS = 100;

            System.out.println(MAX_USERS);

            // Compilation error:
            //
            // MAX_USERS = 200;

        }

    }

Once assigned, it cannot be reassigned.

## 9.3 Final Instance Variables

A final instance variable must be initialized exactly once before the object is considered fully constructed.

Initialization can happen:

1. At declaration.
2. In an instance initializer.
3. In a constructor.

Example:

    class Employee {

        final int id;

        Employee(int id) {

            this.id = id;

        }

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp = new Employee(101);

            System.out.println(emp.id);

        }

    }

Output:

    101

## 9.4 Blank Final Variable

A blank final variable is declared without an initial value and initialized later exactly once.

Example:

    class Employee {

        final int id;

        Employee(int id) {

            this.id = id;

        }

    }

Different objects can have different final values.

Example:

    Employee emp1 = new Employee(101);

    Employee emp2 = new Employee(102);

The final field cannot be reassigned after initialization.

## 9.5 Final Static Variables

A static final field is commonly used to define constants.

Example:

    class Config {

        public static final int MAX_CONNECTIONS = 100;

        public static final String APPLICATION_NAME =
            "Employee Management System";

    }

Access:

    System.out.println(Config.MAX_CONNECTIONS);

Conventions:

- Static final constants are generally named using uppercase letters.
- Multiple words are separated using underscores.

Example:

    public static final double PI = 3.14159;

## 9.6 Final Reference Variables

This is an important SDE-2 interview concept.

A final reference variable cannot be reassigned to another object.

However, the object itself may remain mutable.

Example:

    class Employee {

        String name;

        Employee(String name) {

            this.name = name;

        }

    }

    public class Main {

        public static void main(String[] args) {

            final Employee emp =
                new Employee("Kartik");

            emp.name = "Rahul";

            System.out.println(emp.name);

            // Compilation error:
            //
            // emp = new Employee("Amit");

        }

    }

Output:

    Rahul

Explanation:

    final Employee emp = new Employee("Kartik");

The reference cannot point to another object.

But this is valid:

    emp.name = "Rahul";

Because modifying the object's internal state is different from reassigning the reference.

### Important

`final` does not automatically make an object immutable.

It only prevents reassignment of the reference.

## 9.7 Final Methods

A final method cannot be overridden by a subclass.

Example:

    class Parent {

        final void show() {

            System.out.println("Parent");

        }

    }

    class Child extends Parent {

        // Cannot override show()

    }

Use cases:

- Preserve important behavior.
- Prevent subclasses from changing a method's implementation.
- Protect class invariants.
- Design stable extension points.

Important:

A final method can still be overloaded.

## 9.8 Final Classes

A final class cannot be extended.

Example:

    final class SecurityManager {

        void display() {

            System.out.println("Secure");

        }

    }

The following is invalid:

    class CustomSecurityManager
        extends SecurityManager {

    }

A familiar example:

    public final class String {

        // Implementation details

    }

Java's String class is final, so it cannot be subclassed.

This is one part of how Java String's immutability and design are maintained.

## 9.9 Final Parameters

A method parameter can be declared final.

Example:

    class Calculator {

        void calculate(final int number) {

            // number = 20;
            // Compilation error

            System.out.println(number);

        }

    }

This prevents reassignment of the parameter variable.

For a final reference parameter, the reference cannot be reassigned, but the referenced object's state may still be modified.

## 9.10 Difference Between final, finally, and finalize()

These three concepts are different.

| Term | Meaning |
|---|---|
| final | Keyword used to restrict reassignment, overriding, or inheritance |
| finally | Block used with try/catch for cleanup logic |
| finalize() | Legacy Object method associated with finalization before garbage collection |

Example of final:

    final int value = 10;

Example of finally:

    try {

        int result = 10 / 2;

    } catch (ArithmeticException e) {

        System.out.println("Error");

    } finally {

        System.out.println("Cleanup");

    }

About finalize():

The `Object.finalize()` method is deprecated for removal and should not be used for resource management.

Prefer:

- try-with-resources.
- Explicit close methods.
- Cleaner APIs where appropriate.

## 9.11 Difference Between static final and final

| static final | final |
|---|---|
| Associated with the class | Can be associated with an object or local variable |
| Commonly used for constants | Used to prevent reassignment |
| One class-level field per class-loader context | Instance field can have a different value per object |
| Does not allow reassignment after initialization | Does not allow reassignment after initialization |

Example:

    class Employee {

        static final String COMPANY = "ABC";

        final int id;

        Employee(int id) {

            this.id = id;

        }

    }

Here:

- `COMPANY` is shared across objects.
- `id` is a final instance field, initialized separately for each object.

---

# 10. Comments in Java

Comments are explanatory statements written in source code.

They are ignored as comments by the Java compiler, although documentation comments can be processed by tools such as `javadoc`.

Java supports three major comment styles:

1. Single-line comments.
2. Multi-line comments.
3. Documentation comments.

## 10.1 Single-Line Comments

Starts with:

    //

Example:

    public class Main {

        public static void main(String[] args) {

            // This prints Hello Java

            System.out.println("Hello Java");

        }

    }

Used for brief explanations.

## 10.2 Multi-Line Comments

Starts with:

    /*

Ends with:

    */

Example:

    public class Main {

        public static void main(String[] args) {

            /*
             * This program demonstrates
             * multi-line comments in Java.
             */

            System.out.println("Java");

        }

    }

Used for longer explanations.

Important:

Java block comments cannot be nested reliably.

For example, placing another `/* ... */` inside a block comment can terminate the outer comment unexpectedly.

## 10.3 Documentation Comments

Documentation comments start with:

    /**

They are commonly used to generate API documentation using `javadoc`.

Example:

    /**
     * Represents an employee in the company.
     *
     * @author Development Team
     */

    public class Employee {

        private int id;

        /**
         * Creates an employee.
         *
         * @param id unique employee identifier
         */

        public Employee(int id) {

            this.id = id;

        }

        /**
         * Returns the employee ID.
         *
         * @return employee identifier
         */

        public int getId() {

            return id;

        }

    }

Generate documentation:

    javadoc Employee.java

## 10.4 Important Javadoc Tags

| Tag | Purpose |
|---|---|
| @param | Documents method or constructor parameter |
| @return | Documents returned value |
| @throws | Documents an exception that may be thrown |
| @exception | Alternative tag for documenting exceptions |
| @author | Documents author |
| @since | Documents when a feature was introduced |
| @deprecated | Marks an API as deprecated |
| @see | References related documentation |
| @version | Documents version information |

Example:

    /**
     * Divides two numbers.
     *
     * @param a numerator
     * @param b denominator
     * @return division result
     * @throws ArithmeticException when b is zero
     */

    public int divide(int a, int b) {

        return a / b;

    }

## 10.5 Comments vs Documentation

| Comments | Javadoc |
|---|---|
| Explain code implementation | Document public or other APIs |
| Not automatically published as API docs | Can generate HTML documentation |
| Mainly intended for developers reading source | Useful for library and framework users |
| Uses // or /* */ | Uses /** */ |

### SDE-2 Best Practice

Good comments explain:

- Why something is done.
- Important assumptions.
- Complex business rules.
- Non-obvious decisions.
- Workarounds and limitations.

Avoid comments that merely repeat the code.

Bad:

    // Increment count
    count++;

Better:

    // Retries are limited to three attempts to avoid overwhelming the downstream service.
    retryCount++;

---

# 11. Important Differences — Quick Comparison

## Class vs Object

| Class | Object |
|---|---|
| Blueprint | Instance of a class |
| Defines structure and behavior | Holds actual state |
| Declared using class or other type declarations | Created using object creation mechanisms |
| Does not represent one particular instance | Represents a particular instance |

## Constructor vs Method

| Constructor | Method |
|---|---|
| Initializes newly created objects | Performs operations |
| Same name as class | Can have any valid method name |
| No return type | Has return type or void |
| Invoked as part of object creation or constructor chaining | Called through method invocation |
| Can be overloaded | Can be overloaded |
| Cannot be overridden | Can be overridden when eligible |
| Not inherited | Inheritable subject to access and language rules |

## Static vs Instance

| Static | Instance |
|---|---|
| Class-level association | Object-level association |
| No implicit this reference | Has this reference |
| Can directly access static members | Can access static and instance members |
| Shared class-level state | Separate object state |

## final vs static

| final | static |
|---|---|
| Prevents certain modifications | Associates a member with a class |
| Can apply to fields, methods, classes, and parameters | Can apply to fields, methods, initializer blocks, and nested classes |
| Does not mean shared | Does not mean immutable |
| Can be used independently | Can be used independently |

## Overloading vs Overriding

| Overloading | Overriding |
|---|---|
| Same name, different parameters | Inherited instance method reimplementation |
| Compile-time resolution | Runtime dispatch |
| Inheritance not required | Inheritance required |
| Return type alone is insufficient | Covariant return types allowed |
| Static methods supported | Static methods hidden rather than overridden |

## Access Modifiers

| Modifier | Access |
|---|---|
| private | Declaring class |
| default | Same package |
| protected | Same package and eligible cross-package subclass access |
| public | Wherever declaring type is accessible |

---

# 12. SDE-2 Interview Questions — Detailed

## Classes and Objects

### Q1. What is the difference between a class and an object?

A class defines the structure and behavior of a type.

An object is a runtime instance of that class with its own state.

### Q2. What happens internally when we use new?

Conceptually:

1. JVM ensures the class has been initialized when required.
2. Memory is allocated for the object.
3. Instance fields receive default values.
4. Superclass construction takes place.
5. Instance field initializers and instance initialization blocks execute in the appropriate order.
6. Constructor body executes.
7. The initialized object reference is returned.

Actual memory management and execution may involve JVM optimizations.

### Q3. Can two references point to the same object?

Yes.

    Employee emp1 = new Employee();

    Employee emp2 = emp1;

Both references point to the same object.

### Q4. What happens when a reference is set to null?

    Employee emp = new Employee();

    emp = null;

The reference no longer points to the object.

The object becomes eligible for garbage collection only if no other relevant references keep it reachable.

### Q5. Is Java purely object-oriented?

No.

Java is strongly object-oriented, but it includes primitive types such as int, char, boolean, and double.

These are not objects.

---

## Constructors

### Q6. Can constructors be inherited?

No.

A subclass does not inherit constructors from its parent class.

It can explicitly invoke a superclass constructor using `super()`.

### Q7. Can constructors be overridden?

No.

Overriding applies to inherited instance methods, not constructors.

### Q8. Can constructors be overloaded?

Yes.

They must have different parameter lists.

### Q9. What happens if we define a parameterized constructor but do not define a no-argument constructor?

The compiler does not automatically generate a no-argument constructor.

Example:

    class Employee {

        Employee(int id) {

        }

    }

    public class Main {

        public static void main(String[] args) {

            // Compilation error:
            //
            // Employee emp = new Employee();

        }

    }

### Q10. Can a constructor call another constructor?

Yes.

Use `this()` for another constructor in the same class.

Use `super()` for a superclass constructor.

### Q11. Can we use this() and super() together?

Not as two explicit constructor invocations in the same traditional constructor body.

A constructor invocation must be the appropriate initial constructor invocation in that form.

### Q12. Can a constructor be private?

Yes.

Private constructors are useful for controlled instantiation and some design patterns.

### Q13. What if we do not define any constructor?

The compiler provides a default no-argument constructor, subject to the normal superclass constructor requirements.

### Q14. Can a constructor be static?

No.

A constructor initializes an instance; static members belong to the class.

### Q15. Can a constructor be final?

No.

The concepts of final method overriding do not apply to constructors.

---

## Methods

### Q16. What is the difference between a method and a constructor?

A constructor initializes an object during creation.

A method performs an operation and can be called after object creation.

### Q17. Can a method return multiple values?

A Java method directly returns one value.

However, that value can be an object, array, record, or collection containing multiple values.

Example:

    record EmployeeDetails(
        String name,
        double salary
    ) {}

    class EmployeeService {

        EmployeeDetails getDetails() {

            return new EmployeeDetails(
                "Kartik",
                60000
            );

        }

    }

### Q18. Can a method return an object?

Yes.

    class Employee {

        String name;

    }

    class EmployeeService {

        Employee getEmployee() {

            Employee emp = new Employee();

            emp.name = "Kartik";

            return emp;

        }

    }

### Q19. What is method signature?

A method signature consists of its method name and parameter types.

It does not include:

- Return type.
- Access modifiers.
- Parameter names.
- Method body.

### Q20. Can methods be overloaded using different return types only?

No.

The parameter lists must distinguish the overloaded methods.

### Q21. What is compile-time polymorphism?

Compile-time polymorphism generally refers to method overloading, where the compiler selects an applicable method based on the invocation and available overloads.

### Q22. What is runtime polymorphism?

Runtime polymorphism occurs when an overridden instance method is dispatched according to the actual object's class.

### Q23. Can static methods be overridden?

No.

They can be hidden by subclass static methods with matching signatures.

### Q24. Can private methods be overridden?

No.

Private methods are not inherited as overridable methods.

A subclass can declare a method with the same name and signature, but this does not override the parent's private method.

### Q25. Can final methods be overloaded?

Yes.

A final method cannot be overridden, but additional overloaded methods can be declared with different parameter lists.

### Q26. Can the main method be overloaded?

Yes.

The conventional launcher entry point has its required form, while additional overloaded methods can exist.

---

## Access Modifiers

### Q27. Which access modifier provides the maximum restriction?

private.

It limits access to the declaring class.

### Q28. What is package-private access?

When no access modifier is specified, a class member is accessible within the same package, subject to the other applicable language rules.

### Q29. What is the difference between protected and default?

Default access is limited to the same package.

Protected access includes same-package access and eligible access from subclasses in other packages.

### Q30. Can a top-level class be private?

No.

Top-level classes can be public or package-private.

### Q31. Can we make a constructor protected?

Yes.

Protected constructors can be useful when controlled subclassing or package-level object creation is intended.

### Q32. Can private members be accessed by another instance of the same class?

Yes.

Java allows code in a class to access private members of other instances of that same class.

Example:

    class Employee {

        private int salary;

        Employee(int salary) {

            this.salary = salary;

        }

        boolean hasSameSalary(Employee other) {

            return this.salary == other.salary;

        }

    }

### Q33. Can reducing access visibility during overriding cause a compilation error?

Yes.

A subclass cannot reduce the visibility of an overridden method.

Example:

    class Parent {

        public void display() {

        }

    }

    class Child extends Parent {

        // Compilation error:
        //
        // protected void display() {
        //
        // }

    }

---

## Static Members

### Q34. Why is main static?

The conventional launcher invokes the traditional main method without requiring the application class to be instantiated first.

### Q35. Can static methods access instance variables?

Only through an object reference.

They do not have an implicit `this`.

### Q36. Can static methods be synchronized?

Yes.

A synchronized static method locks the monitor associated with the declaring Class object.

### Q37. Is static variable memory shared across JVM processes?

No.

Static state belongs to the class definition loaded in a particular JVM and class-loader context.

Separate JVM processes have separate runtime state.

### Q38. Is static initialization guaranteed to execute only once?

For a particular class initialization in a given class-loader context, yes.

A class loaded independently by separate class loaders can have separate static state and initialization.

### Q39. Can a class have multiple static blocks?

Yes.

They execute in textual order during class initialization, interleaved with static field initialization according to their source order.

### Q40. Can a static nested class access an outer instance variable directly?

No.

It requires an explicit reference to an instance of the enclosing class.

---

## Final Members

### Q41. Can a final variable be initialized in a constructor?

Yes.

A blank final instance field can be initialized in a constructor, subject to definite-assignment rules.

### Q42. Can a final reference point to a mutable object?

Yes.

The reference cannot be reassigned, but the object's state can be changed unless the object itself enforces immutability.

### Q43. Is String immutable because it is final?

Being final prevents subclassing, but finality alone does not guarantee immutability.

String is immutable because its implementation does not expose operations that modify its internal value after construction.

### Q44. Can a final class contain non-final methods?

Yes.

A final class cannot be subclassed, but its methods do not automatically need to be final.

### Q45. Can a final method be static?

Yes.

A static method can also be declared final.

Example:

    class Utility {

        static final void display() {

            System.out.println("Utility");

        }

    }

### Q46. Can a final variable be uninitialized?

A blank final variable may be declared without an initializer, but it must be definitely assigned exactly once before it is used or before the relevant initialization completes.

### Q47. Is final object thread-safe?

No.

Final references do not automatically make the referenced object thread-safe.

Java final-field semantics provide specific initialization-safety guarantees when used correctly, but mutable shared objects can still require synchronization.

---

# 13. Practical Coding Problems

These problems help test your understanding of classes, constructors, methods, static members, and final members.

## Problem 1: Employee Class

Requirements:

1. Create an Employee class.
2. Add private fields: id, name, salary.
3. Create a parameterized constructor.
4. Add getters.
5. Add a method to increase salary by a percentage.
6. Validate that salary cannot be negative.

Solution:

    class Employee {

        private final int id;

        private String name;

        private double salary;

        Employee(
            int id,
            String name,
            double salary
        ) {

            if (salary < 0) {

                throw new IllegalArgumentException(
                    "Salary cannot be negative"
                );

            }

            this.id = id;

            this.name = name;

            this.salary = salary;

        }

        public int getId() {

            return id;

        }

        public String getName() {

            return name;

        }

        public double getSalary() {

            return salary;

        }

        public void increaseSalary(double percentage) {

            if (percentage < 0) {

                throw new IllegalArgumentException(
                    "Percentage cannot be negative"
                );

            }

            salary += salary * percentage / 100;

        }

    }

    public class Main {

        public static void main(String[] args) {

            Employee emp = new Employee(
                101,
                "Kartik",
                50000
            );

            emp.increaseSalary(10);

            System.out.println(emp.getSalary());

        }

    }

Output:

    55000.0

## Problem 2: Constructor Chaining

Predict the output.

    class Employee {

        Employee() {

            this(101);

            System.out.println("Default constructor");

        }

        Employee(int id) {

            System.out.println("Parameterized constructor");

        }

    }

    public class Main {

        public static void main(String[] args) {

            new Employee();

        }

    }

Output:

    Parameterized constructor
    Default constructor

Reason:

The first constructor delegates to the second constructor using `this()`.

## Problem 3: Static Counter

Create a class that counts the number of objects created.

Solution:

    class Employee {

        static int count = 0;

        Employee() {

            count++;

        }

    }

    public class Main {

        public static void main(String[] args) {

            new Employee();

            new Employee();

            new Employee();

            System.out.println(Employee.count);

        }

    }

Output:

    3

Important:

This simple counter is not thread-safe if objects can be created concurrently and the counter is incremented without synchronization or atomic operations.

## Problem 4: Method Overloading

Predict which method executes.

    class Calculator {

        void calculate(int a, int b) {

            System.out.println("Integer method");

        }

        void calculate(double a, double b) {

            System.out.println("Double method");

        }

    }

    public class Main {

        public static void main(String[] args) {

            Calculator calculator = new Calculator();

            calculator.calculate(10, 20);

            calculator.calculate(10.5, 20.5);

        }

    }

Output:

    Integer method
    Double method

Reason:

The compiler resolves the overloaded method using the argument types and applicable method conversions.

## Problem 5: Runtime Polymorphism

Predict the output.

    class Parent {

        void display() {

            System.out.println("Parent");

        }

    }

    class Child extends Parent {

        @Override
        void display() {

            System.out.println("Child");

        }

    }

    public class Main {

        public static void main(String[] args) {

            Parent obj = new Child();

            obj.display();

        }

    }

Output:

    Child

Reason:

The overridden instance method is dispatched according to the actual object type.

## Problem 6: Static Method Hiding

Predict the output.

    class Parent {

        static void display() {

            System.out.println("Parent");

        }

    }

    class Child extends Parent {

        static void display() {

            System.out.println("Child");

        }

    }

    public class Main {

        public static void main(String[] args) {

            Parent obj = new Child();

            obj.display();

            Child.display();

        }

    }

Output:

    Parent
    Child

Reason:

Static method selection is associated with the compile-time type used for method invocation.

## Problem 7: Final Reference

Predict the output.

    class Employee {

        String name;

        Employee(String name) {

            this.name = name;

        }

    }

    public class Main {

        public static void main(String[] args) {

            final Employee emp =
                new Employee("Kartik");

            emp.name = "Rahul";

            System.out.println(emp.name);

        }

    }

Output:

    Rahul

Reason:

The reference cannot be reassigned, but the referenced object is mutable.

---

# 14. SDE-2 Conceptual Traps

| Question | Correct Understanding |
|---|---|
| Is a constructor a method? | No, it is a separate class member used for object initialization. |
| Is the default constructor always generated? | No, only when no constructor is explicitly declared. |
| Are constructors inherited? | No. |
| Can constructors be overloaded? | Yes. |
| Can constructors be overridden? | No. |
| Can static methods be overridden? | No, they can be hidden. |
| Can private methods be overridden? | No. |
| Can final methods be overloaded? | Yes. |
| Does static mean thread-safe? | No. |
| Does final make objects immutable? | No. |
| Does final reference prevent object modification? | No. |
| Can a final class have non-final methods? | Yes. |
| Can a top-level class be private? | No. |
| Can protected members be accessed from every package? | No, cross-package access is subject to subclass rules. |
| Is Java pass-by-reference? | No, Java is pass-by-value. |
| Can methods differ only by return type? | No. |
| Can main be overloaded? | Yes. |
| Do local variables get default values? | No. |
| Can static methods use this? | No, there is no implicit current instance. |
| Can a class have multiple static blocks? | Yes. |

---

# 15. Final Revision Sheet

## Defining Classes

- Class = Blueprint.
- Object = Instance.
- Fields = State.
- Methods = Behavior.
- Constructors = Initialization.
- Instance fields have default values.
- Local variables must be definitely assigned.
- Multiple references can point to the same object.
- Java is pass-by-value.

## Constructors

- Same name as class.
- No return type.
- Used for initialization.
- Can be overloaded.
- Cannot be inherited or overridden.
- `this()` calls another constructor in the same class.
- `super()` calls a superclass constructor.
- Private constructors support controlled instantiation.
- Default constructor exists only when no constructor is declared.

## Methods

- Have a return type or void.
- Can accept parameters.
- Support overloading.
- Instance methods can be overridden when eligible.
- Static methods can be overloaded.
- Static methods are hidden, not overridden.
- Method signatures exclude return types.

## Access Modifiers

- private: Declaring class.
- default: Same package.
- protected: Same package + eligible subclass access.
- public: Wherever the declaring type is accessible.

## Static

- Associated with class.
- Shared class-level fields.
- No implicit `this`.
- Static methods cannot directly access instance members.
- Static blocks execute during class initialization.
- Static nested classes do not require enclosing instances.
- Static does not mean thread-safe.

## Final

- Final variable: Cannot be reassigned.
- Final reference: Cannot point elsewhere.
- Final object: Not necessarily immutable.
- Final method: Cannot be overridden.
- Final class: Cannot be extended.
- Static final: Commonly used for constants.
- Final parameters: Cannot be reassigned.

## Comments

- `//` = Single-line.
- `/* ... */` = Multi-line.
- `/** ... */` = Documentation comment.
- `javadoc` generates API documentation.

---

# 16. SDE-2 Readiness Checklist

You should be comfortable explaining and implementing all of these without looking at notes.

- [ ] Define a class with proper encapsulation.
- [ ] Create multiple objects and explain their memory references.
- [ ] Explain instance variables versus local variables.
- [ ] Explain Java pass-by-value with object references.
- [ ] Implement default, no-argument, parameterized, and copy-constructor patterns.
- [ ] Implement constructor overloading.
- [ ] Explain `this()` and `super()`.
- [ ] Explain constructor execution order in inheritance.
- [ ] Explain private constructors and controlled object creation.
- [ ] Implement instance and static methods.
- [ ] Implement method overloading.
- [ ] Implement method overriding.
- [ ] Explain runtime polymorphism.
- [ ] Explain static method hiding.
- [ ] Explain covariant return types.
- [ ] Explain Java access levels with cross-package examples.
- [ ] Design a class using encapsulation and validation.
- [ ] Explain static variables and their thread-safety implications.
- [ ] Implement static initialization blocks.
- [ ] Explain static nested classes.
- [ ] Differentiate final variables, methods, and classes.
- [ ] Explain why final references do not guarantee immutability.
- [ ] Write meaningful Javadoc documentation.

**SDE-2 standard:** You should not only know what each keyword does. You should be able to explain its implications for object design, encapsulation, inheritance, runtime behavior, thread safety, and maintainability.



# Java Fundamentals — SDE-2 Interview Preparation

> **Scope:** JVM, JRE, Java Environment, Java Source File Structure, and Compilation.
>
> **Level:** Strong fundamentals + internal working + practical understanding + SDE-2 interview questions.
>
> **Objective:** Understand not just what Java components are, but how they work together when a Java application is compiled and executed.

---

# 1. Java Environment — Introduction

## 1.1 What is Java?

Java is a high-level, class-based, strongly typed, object-oriented programming language.

It was developed by James Gosling and his team at Sun Microsystems and released in 1995.

Java follows the principle:

**Write Once, Run Anywhere (WORA).**

It means Java code can be compiled once into bytecode and executed on different operating systems using compatible JVM implementations.

### Important characteristics

| Feature | Explanation |
|---|---|
| Platform Independent | Bytecode can execute on different platforms using compatible JVMs. |
| Object-Oriented | Supports encapsulation, inheritance, polymorphism, and abstraction. |
| Strongly Typed | Variables have defined types and type checking is performed. |
| Automatic Memory Management | Garbage Collector manages memory reclamation. |
| Multithreaded | Supports concurrent execution through threads. |
| Secure | Uses bytecode verification, access controls, and runtime checks. |
| Robust | Provides exception handling and runtime checks. |
| High Performance | Uses JIT compilation and runtime optimizations. |
| Distributed | Provides networking APIs and distributed application capabilities. |

## 1.2 Is Java Compiled or Interpreted?

Java is both compiled and interpreted, with Just-In-Time (JIT) compilation.

Java execution happens in two major stages:

1. Java source code is compiled into bytecode.
2. The JVM executes bytecode using interpretation and JIT compilation.

Example:

    public class Main {
        public static void main(String[] args) {
            System.out.println("Hello Java");
        }
    }

Compile:

    javac Main.java

Generated file:

    Main.class

Execute:

    java Main

### What happens internally?

    Main.java
        |
        v
    Java Compiler (javac)
        |
        v
    Main.class
        |
        v
    JVM
        |
        +---------------------+
        |                     |
        v                     v
    Interpreter          JIT Compiler
        |                     |
        +----------+----------+
                   |
                   v
             Machine Code
                   |
                   v
            Operating System
                   |
                   v
                Hardware

### Why does Java use bytecode?

Java does not compile source code directly into platform-specific machine code during ordinary compilation.

Instead, it generates an intermediate representation called bytecode.

Advantages:

- Platform independence.
- Portability.
- Bytecode verification.
- Runtime optimization.
- Separation between source code and hardware-specific execution.

### Interview Question: Why is Java platform-independent if JVM is platform-dependent?

Because the compiled bytecode is platform-independent, while the JVM implementation is platform-specific.

For example:

- Windows JVM executes Java bytecode on Windows.
- Linux JVM executes the same compatible bytecode on Linux.
- macOS JVM executes the same compatible bytecode on macOS.

The JVM acts as an abstraction layer between Java bytecode and the underlying operating system and hardware.

**Remember:**

- Java source code is compiled into bytecode.
- Bytecode is platform-independent.
- JVM is platform-dependent.
- Machine code is platform-specific.

---

# 2. JDK, JRE, and JVM

These three terms are fundamental to understanding Java architecture.

## 2.1 JVM — Java Virtual Machine

JVM stands for Java Virtual Machine.

It is an abstract machine that provides the runtime environment required to execute Java bytecode.

The JVM is responsible for:

1. Loading compiled class files.
2. Verifying bytecode.
3. Allocating and managing runtime memory.
4. Executing bytecode.
5. Performing garbage collection.
6. Managing Java threads.
7. Interacting with native libraries.

### Important points

- JVM is responsible for execution, not Java source compilation.
- JVM understands bytecode, not Java source code directly.
- JVM implementations are platform-specific.
- JVM specifications define the expected behavior of a compliant JVM.

Examples of JVM implementations and JVM-based technologies include:

- HotSpot JVM.
- Eclipse OpenJ9.
- GraalVM, which provides JVM-based execution capabilities.

## 2.2 JRE — Java Runtime Environment

JRE stands for Java Runtime Environment.

Conceptually, JRE provides everything required to execute Java applications.

It includes:

1. JVM.
2. Java runtime libraries.
3. Supporting runtime components and resources.

Conceptually:

    JRE = JVM + Runtime Libraries + Supporting Components

Example:

Suppose you have already compiled a Java application:

    Main.java
        |
        v
    Main.class

To execute this application, you need a compatible Java runtime.

You do not need the Java compiler if you are only executing already-compiled applications.

The JRE provides the runtime capabilities required by the JVM and application.

### Important points

- JRE is intended for running Java applications.
- It includes the JVM.
- It provides Java runtime libraries.
- It does not conceptually require development tools such as javac.

**Modern Java distribution note:**

JRE and JDK are useful conceptual distinctions, but their physical packaging has changed.

Since JDK 11, Oracle no longer provides the old separate JRE download in the same way as earlier releases. Modern JDK distributions commonly provide a runtime within the JDK installation rather than a separate traditional JRE installation.

You should not assume that every modern JDK installation contains a separate `jre` directory.

## 2.3 JDK — Java Development Kit

JDK stands for Java Development Kit.

It provides the tools required to develop, compile, debug, package, and execute Java applications.

It includes:

- Java compiler (`javac`).
- Java launcher (`java`).
- Runtime components.
- Documentation generator (`javadoc`).
- Archive tool (`jar`).
- Debugger (`jdb`).
- Other development and diagnostic utilities.

Conceptually:

    JDK = Development Tools + Runtime Environment

### Important JDK tools

| Tool | Purpose |
|---|---|
| javac | Compiles Java source code into bytecode. |
| java | Launches Java applications. |
| jar | Creates and manages JAR archives. |
| javadoc | Generates API documentation. |
| jdb | Java debugger. |
| javap | Disassembles class files and displays bytecode information. |
| jshell | Interactive Java REPL. |
| jlink | Creates custom runtime images. |

## 2.4 Difference Between JVM, JRE, and JDK

| Feature | JVM | JRE | JDK |
|---|---|---|---|
| Full Form | Java Virtual Machine | Java Runtime Environment | Java Development Kit |
| Main Purpose | Executes bytecode | Provides runtime environment | Develops and runs Java applications |
| Executes Bytecode | Yes | Through JVM | Through included runtime |
| Java Compiler | No | Not conceptually | Yes |
| Runtime Libraries | Uses them | Yes | Yes |
| Development Tools | No | No | Yes |
| Garbage Collection | Yes | Through JVM | Through included JVM |

### Conceptual relationship

    JDK
     |
     +--------------------------+
     |                          |
     v                          v
    Development Tools      Runtime Components
                                |
                                v
                               JRE
                                |
                                v
                               JVM
                                |
                                v
                         Executes Bytecode

This diagram represents the conceptual relationship, not necessarily the physical directory layout of modern JDK distributions.

### Interview Questions

**Q1. Can we execute a Java program without JDK?**

Yes.

If a compatible Java runtime is installed, we can execute already-compiled Java bytecode without having the Java compiler installed.

**Q2. Can we compile Java code without a JDK?**

Not using the standard `javac` compiler unless it is available separately or through another development environment.

**Q3. Can JVM execute a `.java` file directly?**

The traditional JVM execution process loads compiled class files.

However, since Java 11, the Java launcher also supports source-file mode:

    java Main.java

The launcher performs compilation and executes the program as part of that process.

This does not mean the JVM directly interprets Java source code.

**Q4. Is JVM hardware-dependent or operating-system-dependent?**

JVM implementations are platform-specific and interact with the underlying operating system and hardware.

**Q5. Is JDK a superset of JRE?**

Conceptually, yes: JDK provides development tools in addition to runtime capabilities.

However, modern JDK distributions do not necessarily use the traditional separate JRE directory structure.

---

# 3. JVM Architecture — Internal Working

Understanding JVM architecture is important for backend interviews because it connects Java execution, memory management, performance, and class loading.

The major components are:

1. Class Loader Subsystem.
2. Runtime Data Areas.
3. Execution Engine.
4. Java Native Interface (JNI).
5. Native Libraries.

## 3.1 JVM Architecture Diagram

    Java Source Code
          |
          v
       javac
          |
          v
      Bytecode (.class)
          |
          v
    +--------------------+
    | Class Loader       |
    +--------------------+
          |
          v
    +--------------------+
    | Linking            |
    | Verification       |
    | Preparation        |
    | Resolution         |
    +--------------------+
          |
          v
    +----------------------------+
    | JVM Runtime Data Areas     |
    |                            |
    | 1. Heap                    |
    | 2. Method Area              |
    | 3. Java Stack              |
    | 4. PC Register              |
    | 5. Native Method Stack      |
    +----------------------------+
          |
          v
    +----------------------------+
    | Execution Engine           |
    |                            |
    | 1. Interpreter              |
    | 2. JIT Compiler             |
    | 3. Garbage Collector        |
    +----------------------------+
          |
          v
       Native Code
          |
          v
       Operating System

    JNI connects Java execution with native code and libraries.

---

## 3.2 Class Loader Subsystem

The Class Loader Subsystem loads compiled `.class` files into JVM memory.

It performs three major phases:

1. Loading.
2. Linking.
3. Initialization.

### A. Loading

The JVM locates the required class file and creates its runtime representation.

It uses class loaders to load classes.

Important class loaders:

| Class Loader | Responsibility |
|---|---|
| Bootstrap ClassLoader | Loads fundamental Java platform classes. |
| Platform ClassLoader | Loads platform classes and libraries. |
| Application ClassLoader | Loads application classes from the classpath or module path. |

#### Bootstrap ClassLoader

- Loads fundamental Java classes.
- Loads classes such as `java.lang.String`.
- Implemented using JVM-specific mechanisms.

#### Platform ClassLoader

- Loads Java platform classes and libraries.
- Replaced the older Extension ClassLoader role in modern Java.

#### Application ClassLoader

- Loads application classes.
- Commonly loads classes from the application classpath or module path.

Example:

    public class Main {

        public static void main(String[] args) {

            System.out.println(
                String.class.getClassLoader()
            );

            System.out.println(
                Main.class.getClassLoader()
            );
        }
    }

Typical output:

    null
    jdk.internal.loader.ClassLoaders$AppClassLoader@...

Why does String return null?

The Bootstrap ClassLoader is represented as `null` by the traditional `Class.getClassLoader()` API because it is not represented as an ordinary Java class-loader object.

### Class Loader Delegation Model

Java class loading commonly follows parent delegation.

When a class loader is asked to load a class:

1. It checks whether the class has already been loaded.
2. It delegates the request to its parent.
3. The parent attempts to load the class.
4. If the parent cannot load it, the current class loader attempts to load it.

Conceptually:

    Application ClassLoader
              |
              v
       Platform ClassLoader
              |
              v
       Bootstrap ClassLoader

Why is this important?

- Prevents application classes from easily replacing fundamental platform classes.
- Avoids duplicate loading of standard Java classes.
- Maintains consistency in class loading.

This is the standard delegation model, although custom class loaders can implement different delegation behavior.

### B. Linking

Linking prepares the loaded class for execution.

It consists of three stages.

#### 1. Verification

The JVM verifies bytecode to ensure it follows JVM structural and safety requirements.

Examples:

- Valid bytecode instructions.
- Correct operand types.
- Valid stack operations.
- Valid control flow.
- Access restrictions.

Why is verification important?

Java applications may execute bytecode obtained from external libraries or compiled by different compilers.

Verification helps ensure that the bytecode satisfies JVM requirements before execution.

#### 2. Preparation

The JVM allocates storage for static fields and assigns their default values.

Example:

    class Employee {

        static int salary = 50000;
        static String department = "IT";

    }

During preparation, the fields receive default values:

    salary = 0
    department = null

The explicit assignments happen during initialization.

Important distinction:

Preparation does not execute ordinary static field initializers.

#### 3. Resolution

During resolution, symbolic references are resolved into direct references.

For example, bytecode may refer symbolically to:

- Classes.
- Methods.
- Fields.
- Interfaces.

The JVM resolves these references when required.

Resolution can happen eagerly or lazily, depending on the implementation and applicable JVM requirements.

### C. Initialization

During class initialization:

- Static field initializers execute.
- Static initialization blocks execute.
- Class initialization logic runs.

Example:

    class Employee {

        static int salary = 50000;

        static {
            System.out.println("Employee class initialized");
        }

    }

When the class gets initialized, its static initialization logic executes.

### Important class initialization rules

A class is initialized before certain active uses, including:

1. Creating an instance of the class.
2. Invoking a static method declared by the class.
3. Accessing a non-constant static field declared by the class.
4. Certain reflective operations.

Example:

    class Parent {

        static {
            System.out.println("Parent initialized");
        }

    }

    class Child extends Parent {

        static {
            System.out.println("Child initialized");
        }

    }

    public class Main {

        public static void main(String[] args) {

            Child obj = new Child();

        }
    }

Output:

    Parent initialized
    Child initialized

Why?

The initialization of a class normally requires its superclass to be initialized first.

**SDE-2 Interview Point:**

Loading, linking, and initialization are different stages.

Do not confuse:

- Loading: obtaining the class representation.
- Linking: verification, preparation, and resolution.
- Initialization: executing static initialization logic.

---

# 4. JVM Runtime Data Areas

The JVM manages memory during application execution.

Runtime memory areas are divided into:

1. Shared areas.
2. Per-thread areas.

## 4.1 Runtime Memory Structure

    JVM
     |
     +----------------------------+
     |                            |
     v                            v
    Shared Areas              Per-Thread Areas
     |                            |
     |                            +-- Java Stack
     |                            |
     +-- Heap                     +-- PC Register
     |                            |
     +-- Method Area              +-- Native Method Stack

## 4.2 Heap Memory

Heap is the runtime memory area where objects and arrays are allocated.

Important characteristics:

- Shared among Java threads.
- Managed by the Garbage Collector.
- Used for dynamically allocated objects.
- Heap allocation and reclamation are managed by the JVM.

Example:

    class Employee {

        String name;

        Employee(String name) {
            this.name = name;
        }

    }

    public class Main {

        public static void main(String[] args) {

            Employee employee =
                new Employee("Kartik");

        }
    }

Conceptually:

    Stack
    ------------------------
    employee ---> Reference
    ------------------------

    Heap
    ------------------------
    Employee Object
        name ---> "Kartik"
    ------------------------

Important:

The reference variable is local to the method and stored in the method's frame, while the object is allocated on the heap.

The exact physical placement of values can be optimized by the JVM, so this is a conceptual memory model.

### Does every object remain on the heap?

Conceptually, Java objects are heap objects.

However, a JIT compiler may optimize allocations through techniques such as escape analysis and scalar replacement.

You should understand the language-level memory model without assuming every allocation must produce a permanent physical heap allocation.

## 4.3 Method Area

The Method Area is a logical JVM memory area shared among threads.

It stores per-class structures, including:

- Class metadata.
- Runtime constant pool.
- Method information.
- Field information.
- Method and constructor information.

The exact implementation is JVM-specific.

### Metaspace in HotSpot

In modern HotSpot JVM implementations, class metadata is generally stored in Metaspace, which uses native memory rather than the ordinary Java heap.

Important distinctions:

| Method Area | Metaspace |
|---|---|
| Logical runtime area defined by JVM specification | HotSpot implementation detail |
| Describes storage for per-class structures | Stores class metadata |
| JVM specification concept | JVM-specific implementation |
| Not necessarily a particular physical memory region | Uses native memory |

Before Java 8, HotSpot used Permanent Generation (PermGen) for much of this metadata.

Java 8 removed PermGen and introduced Metaspace.

**Interview Question: Is Metaspace part of heap?**

No. In HotSpot, Metaspace uses native memory, not the ordinary Java heap.

## 4.4 Java Stack

Every Java thread has its own JVM stack.

It stores stack frames created when methods are invoked.

Each frame contains:

1. Local variable array.
2. Operand stack.
3. Runtime constant pool reference and other supporting frame data.

Example:

    public class Main {

        public static void main(String[] args) {

            int a = 10;

            calculate(a);

        }

        static void calculate(int value) {

            int result = value + 20;

        }

    }

Conceptually:

    Main Thread Stack

    +------------------------+
    | calculate() Frame      |
    |                        |
    | value = 10             |
    | result = 30            |
    +------------------------+
    | main() Frame           |
    |                        |
    | args                   |
    | a = 10                 |
    +------------------------+

When `calculate()` completes, its frame is popped from the stack.

When `main()` completes, its frame is popped too.

### StackOverflowError

A stack contains method frames.

Too many nested method calls or excessive recursion can exhaust the available stack space.

Example:

    public class Main {

        static void test() {
            test();
        }

        public static void main(String[] args) {
            test();
        }

    }

This will eventually result in:

    java.lang.StackOverflowError

Common cause:

- Infinite recursion.
- Very deep recursion.
- Excessively large stack requirements.

## 4.5 PC Register

PC stands for Program Counter.

Each Java thread has its own PC register.

It identifies the current JVM instruction being executed by that thread.

Important points:

- It is thread-specific.
- It helps track execution.
- The value is associated with the currently executing bytecode instruction.
- Its state is not defined in the same way when executing native methods.

## 4.6 Native Method Stack

The Native Method Stack supports execution of native methods.

Native methods are methods implemented in languages such as C or C++ rather than Java.

Example:

    public class Main {

        public static void main(String[] args) {

            System.out.println("Hello");

        }

    }

Some operations used by Java applications eventually interact with native runtime implementations.

The JVM may use native method stacks for such execution.

## 4.7 Important Memory Area Differences

| Memory Area | Shared / Private | Main Purpose |
|---|---|---|
| Heap | Shared | Objects and arrays |
| Method Area | Shared | Class-level runtime structures |
| Java Stack | Per-thread | Method frames and local execution data |
| PC Register | Per-thread | Current bytecode instruction |
| Native Method Stack | Per-thread | Native method execution support |

### Important Interview Questions

**Q1. Where are objects stored in Java?**

Conceptually, objects are allocated in heap memory.

**Q2. Where are local variables stored?**

Local variables are stored in method frames on the JVM stack when they are represented as ordinary local variables.

**Q3. Is stack memory shared between threads?**

No. Each Java thread has its own JVM stack.

**Q4. Is heap memory shared between threads?**

Yes. Heap is shared among threads within the JVM.

**Q5. Where are static fields stored?**

Static fields are associated with class-level runtime state. The JVM specification defines the Method Area as holding per-class structures, but the exact physical placement is implementation-dependent.

Avoid blindly saying that every static variable is physically stored in a particular memory location.

**Q6. What happens when an object becomes unreachable?**

It becomes eligible for garbage collection, assuming it is not reachable through another relevant GC root or reference path.

Being eligible does not guarantee immediate collection.

**Q7. Can we have multiple stacks?**

Yes. Every Java thread has its own JVM stack.

**Q8. Can two threads access the same object?**

Yes. Objects in the heap can be referenced by multiple threads.

Proper synchronization and concurrency control are required when shared mutable state is involved.

---

# 5. JVM Execution Engine

The Execution Engine executes the loaded Java bytecode.

Its major components are:

1. Interpreter.
2. JIT Compiler.
3. Garbage Collector.

## 5.1 Interpreter

The interpreter executes bytecode instructions.

It is useful for starting execution without waiting for a compilation process.

However, repeatedly interpreting frequently executed code can be less efficient than executing optimized native code.

## 5.2 JIT Compiler

JIT stands for Just-In-Time Compiler.

The JIT compiler compiles frequently executed bytecode into native machine code at runtime.

This improves performance by avoiding repeated interpretation of frequently executed code.

### How does JIT work?

1. JVM starts executing bytecode.
2. Frequently executed methods or code sections are identified.
3. Runtime profiling collects execution information.
4. The JIT compiler compiles selected code into native machine code.
5. Optimized native code can be reused.

### Example

    public class Main {

        public static void main(String[] args) {

            long sum = 0;

            for (int i = 0; i < 1000000; i++) {

                sum += calculate(i);

            }

            System.out.println(sum);

        }

        static int calculate(int value) {

            return value * 2;

        }

    }

The JVM may identify `calculate()` as frequently executed and compile it into optimized machine code.

### Why is JIT better than interpreting everything?

Because frequently executed code can run as optimized native code rather than requiring repeated interpretation.

### Common JIT optimizations

| Optimization | Explanation |
|---|---|
| Method Inlining | Replaces certain method calls with the method body. |
| Dead Code Elimination | Removes code whose results are not needed. |
| Constant Folding | Computes constant expressions during compilation. |
| Loop Optimizations | Optimizes loop execution. |
| Escape Analysis | Determines whether objects escape a particular scope. |
| Scalar Replacement | Can eliminate certain object allocations by replacing them with individual values. |

These optimizations are dependent on the runtime implementation and execution context.

## 5.3 Garbage Collector

Garbage Collection automatically reclaims memory occupied by objects that are no longer reachable.

Example:

    public class Main {

        public static void main(String[] args) {

            Employee employee =
                new Employee();

            employee = null;

        }

    }

After assigning `null`, the previously referenced object may become eligible for garbage collection if no other references reach it.

Important:

- Garbage Collection is automatic.
- We cannot guarantee when an object will be collected.
- `System.gc()` is only a request or suggestion to the JVM.
- Garbage Collection is based primarily on object reachability, not simply scope completion.

---

# 6. Java Source File Structure

A Java source file normally uses the `.java` extension.

Example:

    Main.java

A conventional Java source file can contain:

1. Package declaration.
2. Import statements.
3. Class declarations.
4. Interface declarations.
5. Enum declarations.
6. Record declarations.
7. Nested classes and interfaces.
8. Fields, constructors, methods, and initialization blocks inside types.

## 6.1 Standard Java Source File

    // 1. Package declaration
    package com.example.app;

    // 2. Import statements
    import java.util.ArrayList;
    import java.util.List;

    // 3. Class declaration
    public class Main {

        // 4. Static variable
        static int count = 0;

        // 5. Instance variable
        private String name;

        // 6. Constructor
        public Main(String name) {
            this.name = name;
        }

        // 7. Instance method
        public void display() {
            System.out.println(name);
        }

        // 8. Main method
        public static void main(String[] args) {

            Main obj = new Main("Java");

            obj.display();

        }

    }

## 6.2 Package Declaration

A package groups related classes and interfaces.

Example:

    package com.example.service;

Important rules:

- A package declaration, when present, must precede import declarations and top-level type declarations.
- Comments and annotations in permitted positions do not change this basic ordering rule.
- Only one package declaration can appear in a compilation unit.
- If no package declaration exists, the class belongs to the unnamed package.

Example:

    package com.company.employee;

    public class Employee {

    }

The fully qualified class name is:

    com.company.employee.Employee

### Why do we use packages?

- Organize related classes.
- Avoid naming conflicts.
- Control package-level access.
- Improve maintainability.
- Support modular application structure.

Example:

    com.company.user.UserService
    com.company.payment.PaymentService
    com.company.order.OrderService

## 6.3 Import Statements

Imports allow us to refer to classes and interfaces using their simple names rather than fully qualified names.

Example:

    import java.util.ArrayList;
    import java.util.List;

Without imports:

    java.util.ArrayList<String> names =
        new java.util.ArrayList<>();

With imports:

    ArrayList<String> names =
        new ArrayList<>();

### Types of imports

**1. Single-type import**

    import java.util.ArrayList;

**2. Type-import-on-demand**

    import java.util.*;

**3. Static import**

    import static java.lang.Math.PI;
    import static java.lang.Math.sqrt;

Example:

    import static java.lang.Math.sqrt;

    public class Main {

        public static void main(String[] args) {

            System.out.println(sqrt(25));

        }

    }

Output:

    5.0

### Important interview points

- `java.lang` is imported automatically.
- `java.util.*` imports accessible types declared in `java.util`.
- Wildcard imports do not recursively import subpackages.
- Imports do not import packages as runtime objects.
- Import statements do not copy classes into your project.
- Static imports allow access to eligible static members without qualifying them with the declaring type.

## 6.4 Class Declaration

A Java source file can contain multiple top-level types.

Example:

    class Employee {

    }

    class Department {

    }

    public class Main {

        public static void main(String[] args) {

            System.out.println("Hello");

        }

    }

This is valid when the file is named:

    Main.java

### Important filename rule

A compilation unit can contain multiple top-level class declarations, but a public top-level type must follow the applicable source-file naming rule.

For ordinary Java source files:

    public class Employee { }
    public class Department { }

Putting both public top-level classes into one ordinary source file is not permitted.

They should be placed in separate files:

    Employee.java
    Department.java

A file can contain one public top-level class and additional package-private top-level classes.

## 6.5 Main Method

Traditional Java application entry point:

    public static void main(String[] args)

Let's understand every keyword.

### public

The method is accessible to the Java launcher.

### static

The launcher can invoke the method without first creating an instance of the class.

### void

The method does not return a value.

### main

The conventional entry-point method name.

### String[] args

Receives command-line arguments.

Example:

    public class Main {

        public static void main(String[] args) {

            System.out.println(args[0]);

        }

    }

Execution:

    java Main Kartik

Output:

    Kartik

### What if we remove static?

In the traditional main-method form, `static` is required.

Modern Java versions also support certain non-static and simplified main-method forms, but the traditional signature remains essential for understanding conventional Java applications and interview questions.

## 6.6 Can a Java File Contain Multiple Classes?

Yes.

Example:

    class A {

        void show() {
            System.out.println("Class A");
        }

    }

    class B {

        void display() {
            System.out.println("Class B");
        }

    }

    public class Main {

        public static void main(String[] args) {

            A a = new A();
            B b = new B();

            a.show();
            b.display();

        }

    }

Filename:

    Main.java

Compilation:

    javac Main.java

Generated files:

    A.class
    B.class
    Main.class

Important:

One source file can generate multiple `.class` files.

## 6.7 Nested Classes

Java also supports classes declared inside other classes.

Example:

    public class Outer {

        class Inner {

            void display() {
                System.out.println("Inner class");
            }

        }

        public static void main(String[] args) {

            Outer outer = new Outer();

            Outer.Inner inner = outer.new Inner();

            inner.display();

        }

    }

Nested types are useful for:

- Encapsulation.
- Logical grouping.
- Implementation details.
- Callback and helper structures.

Nested classes generally produce separate class files when compiled.

## 6.8 Source File Structure — Execution Order

Consider:

    public class Main {

        static {
            System.out.println("Static block");
        }

        {
            System.out.println("Instance block");
        }

        Main() {
            System.out.println("Constructor");
        }

        public static void main(String[] args) {

            System.out.println("Main method");

            Main obj = new Main();

        }

    }

Output:

    Static block
    Main method
    Instance block
    Constructor

Explanation:

1. Class initialization happens when the class is initialized.
2. Static initialization block executes.
3. Main method starts.
4. Object is created.
5. Instance initialization block executes.
6. Constructor body executes.

**Important:** This is the execution order for this example, not a general rule that every Java source file executes all static blocks before `main()` regardless of whether its class is initialized.

---

# 7. Java Compilation Process

Java compilation converts Java source code into JVM bytecode.

The standard Java compiler is:

    javac

## 7.1 Compilation Flow

    Main.java
        |
        v
    Java Compiler (javac)
        |
        v
    Lexical Analysis
        |
        v
    Syntax Analysis
        |
        v
    Semantic Analysis
        |
        v
    Bytecode Generation
        |
        v
    Main.class
        |
        v
    JVM Class Loader
        |
        v
    Bytecode Verification
        |
        v
    JVM Execution Engine
        |
        v
    Machine Code / Native Execution

This is a conceptual flow. The exact internal compiler implementation and phase organization can vary.

## 7.2 Step 1: Writing Source Code

Create:

    Main.java

Code:

    public class Main {

        public static void main(String[] args) {

            int a = 10;
            int b = 20;

            int sum = a + b;

            System.out.println(sum);

        }

    }

## 7.3 Step 2: Compilation Using javac

Execute:

    javac Main.java

The compiler checks the source code and generates:

    Main.class

The `.class` file contains JVM bytecode.

## 7.4 Step 3: Compiler Processing

Conceptually, Java compilation involves several activities.

### A. Lexical Analysis

The compiler recognizes tokens from the source code.

Example:

    int a = 10;

Tokens:

    int
    a
    =
    10
    ;

### B. Syntax Analysis

The compiler checks whether tokens follow Java grammar.

Incorrect:

    public class Main {

        public static void main(String[] args) {

            System.out.println("Hello"

        }

    }

This contains a syntax error because closing punctuation is missing.

### C. Semantic Analysis

The compiler checks the meaning and correctness of the code.

Examples:

- Type compatibility.
- Variable declarations.
- Method availability.
- Access restrictions.
- Method invocation correctness.
- Definite assignment rules.

Example:

    int number = "Java";

This fails because a String cannot be assigned to an int.

### D. Bytecode Generation

After successful compilation, the compiler generates bytecode inside the `.class` file.

The JVM can load and execute this bytecode.

## 7.5 Step 4: Understanding Bytecode

Bytecode is an intermediate instruction set defined by the JVM specification.

Example:

    public class Main {

        public static void main(String[] args) {

            int a = 10;

            int b = 20;

            int sum = a + b;

            System.out.println(sum);

        }

    }

To inspect generated bytecode:

    javap -c Main

Sample output:

    public class Main {
      public static void main(java.lang.String[]);
        Code:
           0: bipush        10
           2: istore_1
           3: bipush        20
           5: istore_2
           6: iload_1
           7: iload_2
           8: iadd
           9: istore_3
          10: getstatic     #...
          13: iload_3
          14: invokevirtual #...
          17: return
    }

### Important bytecode instructions

| Instruction | Meaning |
|---|---|
| bipush | Pushes a byte-sized immediate integer onto the operand stack. |
| istore | Stores an integer from the operand stack into a local variable. |
| iload | Loads an integer local variable onto the operand stack. |
| iadd | Adds two integers. |
| getstatic | Reads a static field. |
| invokevirtual | Invokes an instance method using virtual dispatch. |
| invokestatic | Invokes a static method. |
| return | Returns from a void method. |

The actual bytecode depends on the source code and compiler version.

## 7.6 Step 5: Executing the Program

Execute:

    java Main

The Java launcher starts the JVM, which loads the application class and executes it.

Output:

    30

Important:

Use:

    java Main

Not:

    java Main.class

The launcher expects a class name in the traditional class-launching form.

## 7.7 Step 6: JVM Runtime Execution

After launching the application:

1. JVM starts.
2. Class Loader loads required classes.
3. Linking and initialization take place as required.
4. The main method is invoked.
5. Bytecode is executed by the Execution Engine.
6. The interpreter and JIT compiler perform their respective roles.
7. Garbage Collection manages memory reclamation.

---

# 8. Important Compilation Commands

## 8.1 Basic Compilation

    javac Main.java

Generates:

    Main.class

## 8.2 Compile into a Separate Directory

    javac -d out Main.java

Generated:

    out/Main.class

Run:

    java -cp out Main

### What does -d do?

Specifies the destination directory for generated class files.

It also creates the required package directory structure when compiling packaged source files.

## 8.3 Compile a Package-Based Application

Project structure:

    project/
    |
    +-- src/
    |   |
    |   +-- com/
    |       |
    |       +-- example/
    |           |
    |           +-- Main.java
    |
    +-- out/

Main.java:

    package com.example;

    public class Main {

        public static void main(String[] args) {

            System.out.println("Java");

        }

    }

From the project directory:

    javac -d out src/com/example/Main.java

Generated structure:

    out/
    |
    +-- com/
        |
        +-- example/
            |
            +-- Main.class

Execution:

    java -cp out com.example.Main

Output:

    Java

Important:

When launching a packaged class, use its fully qualified class name.

## 8.4 Compile Multiple Source Files

Suppose:

    Main.java
    Employee.java
    Department.java

Compile:

    javac Main.java Employee.java Department.java

Or:

    javac *.java

The compiler can also compile source dependencies automatically when they are discoverable through the configured source path or classpath.

## 8.5 Classpath

Classpath tells Java tools where to search for application classes and other classpath-based dependencies.

Example:

    java -cp lib/*:out com.example.Main

On Windows:

    java -cp "lib/*;out" com.example.Main

Important:

- Linux/macOS commonly use `:` as the path separator.
- Windows uses `;`.
- `-cp` and `-classpath` are equivalent options for the Java launcher and compiler.

### What if a required class is missing from the classpath?

Possible exceptions include:

    java.lang.ClassNotFoundException

or:

    java.lang.NoClassDefFoundError

They are not identical.

`ClassNotFoundException`:

- A checked exception.
- Commonly occurs when explicitly attempting to load a class by name and the class cannot be found.

`NoClassDefFoundError`:

- A linkage error.
- Can occur when a class that was available during compilation or earlier execution is unavailable when the JVM needs its definition.
- Can also arise from certain class initialization failures.

---

# 9. Class Files and JAR Files

## 9.1 What is a .class File?

A `.class` file contains compiled JVM bytecode and associated class-file structures.

It includes information such as:

- Class identity.
- Superclass information.
- Interface information.
- Fields.
- Methods.
- Method bytecode.
- Constant pool.
- Access flags.
- Attributes.

A `.class` file is not ordinary machine code for a specific CPU.

It is a JVM-defined class-file format.

## 9.2 What is a JAR File?

JAR stands for Java Archive.

It packages Java class files, resources, and metadata into an archive.

Example project:

    project/
    |
    +-- Main.java
    +-- Employee.java

Compile:

    javac Main.java Employee.java

Create JAR:

    jar --create --file app.jar Main.class Employee.class

List JAR contents:

    jar --list --file app.jar

A JAR is useful for:

- Packaging applications.
- Distributing libraries.
- Sharing dependencies.
- Deployment.

### Executable JAR

A JAR can contain a manifest specifying the main application class.

Create a manifest file:

    Main-Class: Main

Create the executable JAR:

    jar --create --file app.jar --main-class Main Main.class Employee.class

Execute:

    java -jar app.jar

---

# 10. Compiler vs JVM vs JIT

This is one of the most important conceptual distinctions.

| Component | Input | Output / Responsibility |
|---|---|---|
| javac | Java source code | JVM bytecode |
| Class Loader | Class files | Loads classes into JVM |
| Bytecode Verifier | Loaded bytecode | Checks JVM bytecode constraints |
| Interpreter | Bytecode | Executes bytecode instructions |
| JIT Compiler | Frequently executed bytecode | Optimized native machine code |
| Garbage Collector | Runtime object graph | Reclaims eligible memory |

### Interview Question: Is JIT part of javac?

No.

`javac` is the development-time Java compiler.

JIT compilation happens at runtime inside the JVM.

### Interview Question: Does javac generate machine code?

No.

The standard Java compiler generates JVM bytecode in `.class` files.

The JVM may later compile frequently executed bytecode into native machine code through JIT compilation.

---

# 11. Important Java Errors During Compilation and Execution

Understanding when an error occurs is important for debugging production systems.

## 11.1 Compile-Time Errors

Detected by the compiler.

Example:

    public class Main {

        public static void main(String[] args) {

            int number = "Hello";

        }

    }

Error:

    incompatible types: String cannot be converted to int

Other examples:

- Missing semicolons.
- Undefined variables.
- Incorrect method arguments.
- Incompatible types.
- Unhandled checked exceptions.
- Duplicate declarations in prohibited scopes.

## 11.2 Runtime Exceptions

Occur during program execution.

Example:

    public class Main {

        public static void main(String[] args) {

            int result = 10 / 0;

        }

    }

Exception:

    java.lang.ArithmeticException: / by zero

Other examples:

- NullPointerException.
- ArrayIndexOutOfBoundsException.
- NumberFormatException.
- IllegalArgumentException.
- ClassCastException.

## 11.3 Errors

Errors represent serious problems that applications generally should not attempt to handle as ordinary application exceptions.

Examples:

- OutOfMemoryError.
- StackOverflowError.
- NoClassDefFoundError.

### Compile-Time vs Runtime

| Compile-Time | Runtime |
|---|---|
| Detected during compilation | Occurs during execution |
| Prevents successful compilation | Program has started executing |
| Example: incompatible types | Example: NullPointerException |
| Reported by compiler | Reported by JVM or runtime libraries |

**Important:** Not every runtime failure is a Java exception. Errors are also part of Java's throwable hierarchy.

---

# 12. Important SDE-2 Interview Questions and Answers

## JVM and Java Architecture

### Q1. Explain the complete execution lifecycle of a Java program.

**Answer:**

1. Developer writes Java source code in a `.java` file.
2. `javac` compiles source code into `.class` bytecode.
3. JVM starts through the Java launcher.
4. Class Loader loads required classes.
5. Linking performs verification, preparation, and resolution.
6. Classes are initialized when required.
7. Main method begins execution.
8. Interpreter and JIT compiler execute code.
9. Garbage Collector manages memory reclamation.

### Q2. What is the difference between JVM and JDK?

JVM executes Java bytecode.

JDK provides development tools such as `javac`, `javadoc`, `jar`, and a Java runtime.

JDK is intended for Java development as well as execution.

### Q3. Why is JVM platform-dependent?

Because each JVM implementation must interact with its underlying operating system and hardware.

It translates or executes JVM bytecode using platform-specific mechanisms.

### Q4. Can the same .class file run on Windows and Linux?

Yes, provided:

- The bytecode is compatible with both JVMs.
- Both environments have compatible Java runtime implementations.
- Required dependencies are available.
- The program does not rely on incompatible platform-specific native behavior.

### Q5. Can one JVM execute multiple Java applications?

Yes.

A JVM process can execute multiple application classes and components.

Multiple applications can also run in separate JVM processes.

Whether separate applications share one JVM depends on deployment architecture.

### Q6. Can multiple JVMs run on one machine?

Yes.

You can run multiple Java processes, each with its own JVM and runtime memory areas.

### Q7. What is the difference between JVM specification and JVM implementation?

JVM specification defines the behavior, class-file format, execution model, and requirements of a JVM.

An implementation is an actual JVM software product that follows the specification.

Examples include HotSpot and OpenJ9.

### Q8. What happens if we compile code with Java 21 and execute it using Java 17?

It may fail with:

    java.lang.UnsupportedClassVersionError

This happens when the runtime does not support the class-file version generated by the compiler.

Generally, a newer runtime supports older compatible class-file versions, but an older runtime cannot execute newer class-file versions.

### Q9. How can we compile Java code targeting an older Java release?

Use:

    javac --release 17 Main.java

This compiles using the language rules, class-file target, and documented platform APIs associated with the selected release, subject to the available compiler.

### Q10. What is the difference between java and javac?

`javac` compiles source files.

`java` launches Java applications.

---

## Class Loading

### Q11. What are the three phases of class loading?

1. Loading.
2. Linking.
3. Initialization.

Linking consists of:

- Verification.
- Preparation.
- Resolution.

### Q12. What is parent delegation?

It is the standard class-loading model in which a class loader delegates loading requests to its parent before trying to load the class itself.

It helps prevent application class loaders from replacing core platform classes through ordinary class-loading behavior.

### Q13. Can we create our own ClassLoader?

Yes.

Java supports custom class loaders by extending `ClassLoader` or using related mechanisms.

Common use cases:

- Plugin architectures.
- Application servers.
- Dynamic class loading.
- Isolated class-loading environments.

### Q14. What is ClassNotFoundException?

A checked exception that commonly occurs when code explicitly tries to load a class by name and the class cannot be located.

Example:

    Class.forName("com.example.MissingClass");

### Q15. What is NoClassDefFoundError?

A linkage error indicating that the JVM cannot obtain a required class definition when it needs it.

It may occur when a dependency available during compilation or initial loading is missing at runtime.

### Q16. What is the difference between loading and initialization?

Loading makes the class available to the JVM.

Initialization executes its static initialization logic.

A class can be loaded without immediately being initialized.

---

## Memory Management

### Q17. Why is heap memory shared?

Objects may be accessed by multiple threads.

A shared heap enables threads to access objects through their references.

This also introduces concurrency challenges when objects are mutable and accessed simultaneously.

### Q18. Why is stack memory thread-specific?

Each thread has its own method execution sequence.

Its stack maintains its method frames, local variables, and operand stacks independently.

### Q19. What causes StackOverflowError?

Excessive method nesting or recursion can exhaust the thread's available stack space.

### Q20. What causes OutOfMemoryError?

It occurs when the JVM cannot allocate required memory despite applicable memory-management attempts.

Possible reasons include:

- Heap exhaustion.
- Metaspace exhaustion.
- Native memory exhaustion.
- Excessive thread creation or native stack exhaustion.

### Q21. What is Metaspace?

Metaspace is a HotSpot JVM implementation detail used for class metadata storage.

It uses native memory and replaced PermGen in Java 8.

### Q22. Is Garbage Collection guaranteed immediately when an object becomes unreachable?

No.

The object becomes eligible for garbage collection, but collection timing is controlled by the JVM.

### Q23. What is the difference between Stack and Heap?

| Stack | Heap |
|---|---|
| Per-thread | Shared |
| Stores method frames | Stores objects and arrays |
| Stores local execution data | Stores dynamically allocated objects |
| Frames are pushed and popped | Reclamation is handled by GC |
| StackOverflowError | OutOfMemoryError can occur |

---

## JIT and Compilation

### Q24. Why is Java considered high-performance?

Because the JVM uses several optimizations, including:

- JIT compilation.
- Method inlining.
- Runtime profiling.
- Dead-code elimination.
- Escape analysis.
- Garbage Collector optimizations.

### Q25. What is bytecode?

Bytecode is the intermediate instruction representation generated by the Java compiler.

It is stored in `.class` files and executed by a compatible JVM.

### Q26. Can we read bytecode?

Yes.

Use:

    javap -c Main

For more information:

    javap -verbose Main

### Q27. Does Java compile the entire program into native code before execution?

Not in the standard Java compilation and execution model.

`javac` generates bytecode.

The JVM can interpret bytecode and compile selected frequently executed code into native machine code during execution.

### Q28. What is the role of Bytecode Verifier?

It checks bytecode against JVM requirements to help ensure safe and valid execution.

### Q29. Why is Java compilation not completely platform-independent?

The bytecode is portable, but compatibility can still depend on:

- Class-file version.
- Java API availability.
- JVM capabilities.
- Native libraries.
- Operating-system-specific behavior.

---

## Source File Structure

### Q30. Can we have multiple classes in a single Java file?

Yes.

A source file can contain multiple top-level types, but ordinary source-file naming rules apply to public top-level types.

### Q31. Can a Java file have multiple public classes?

Not multiple public top-level classes in one ordinary source file.

Each public top-level type normally requires its own appropriately named source file.

### Q32. What is the default package?

When no package declaration is provided, the class belongs to the unnamed package.

This is generally unsuitable for large applications and reusable libraries.

### Q33. Why is main static?

The traditional Java launcher invokes the main method without first creating an instance of the class.

### Q34. Can a Java source file compile without a main method?

Yes.

A Java source file can define classes, interfaces, enums, and other types without containing a main method.

However, the traditional Java application launcher requires an appropriate entry point when launching that class as a conventional application.

### Q35. Does importing a class load it into JVM memory?

No.

An import statement is a compile-time name-resolution mechanism.

Class loading happens at runtime when the JVM requires the class.

---

# 13. Practical SDE-2 Exercises

These exercises help verify whether you understand the underlying concepts rather than just memorizing definitions.

## Exercise 1: Static Initialization vs Constructor

Predict the output.

    public class Main {

        static {
            System.out.println("Static block");
        }

        {
            System.out.println("Instance block");
        }

        Main() {
            System.out.println("Constructor");
        }

        public static void main(String[] args) {

            System.out.println("Main");

            Main first = new Main();

            Main second = new Main();

        }

    }

Expected output:

    Static block
    Main
    Instance block
    Constructor
    Instance block
    Constructor

Reason:

Static initialization happens once per class initialization, while the instance initialization block and constructor execute during each object creation.

## Exercise 2: Multiple Classes in One File

Create:

    public class Main {

        public static void main(String[] args) {

            Employee employee = new Employee();

            employee.display();

        }

    }

    class Employee {

        void display() {

            System.out.println("Employee");

        }

    }

Question:

How many `.class` files are generated?

Answer:

Two:

    Main.class
    Employee.class

## Exercise 3: Classpath

Project:

    project/
    |
    +-- out/
    |   |
    |   +-- Main.class
    |
    +-- lib/
        |
        +-- utility.jar

Question:

How do you execute Main when it depends on classes inside utility.jar?

Linux/macOS:

    java -cp "out:lib/utility.jar" Main

Windows:

    java -cp "out;lib/utility.jar" Main

## Exercise 4: Compiler vs Runtime Error

Identify the error type.

Example A:

    int a = "Hello";

Answer: Compile-time error.

Example B:

    String name = null;

    System.out.println(name.length());

Answer: Runtime NullPointerException.

Example C:

    int result = 10 / 0;

Answer: Runtime ArithmeticException.

## Exercise 5: Class Initialization

Predict the output.

    class A {

        static {
            System.out.println("A initialized");
        }

    }

    public class Main {

        public static void main(String[] args) {

            System.out.println("Start");

            A obj = null;

            System.out.println("End");

        }

    }

Output:

    Start
    End

Reason:

Declaring a reference of type A and assigning null does not initialize class A.

---

# 14. Quick Revision Sheet

## Java Architecture

    Java Source Code (.java)
             |
             v
         javac
             |
             v
        Bytecode (.class)
             |
             v
            JVM
             |
             v
     Interpreter + JIT
             |
             v
        Native Code

## JDK vs JRE vs JVM

- JVM: Executes bytecode.
- JRE: Conceptual runtime environment.
- JDK: Development tools plus runtime capabilities.

## JVM Components

1. Class Loader Subsystem.
2. Runtime Data Areas.
3. Execution Engine.
4. JNI and native libraries.

## Class Loading Phases

    Loading
       |
       v
    Linking
       |
       +-- Verification
       |
       +-- Preparation
       |
       +-- Resolution
       |
       v
    Initialization

## Runtime Memory Areas

| Area | Purpose |
|---|---|
| Heap | Objects and arrays |
| Method Area | Class-level runtime structures |
| Java Stack | Method frames |
| PC Register | Current execution position |
| Native Method Stack | Native method execution support |

## JIT

- Just-In-Time Compiler.
- Works at runtime.
- Compiles frequently executed bytecode into optimized machine code.
- Uses runtime information for optimizations.

## Source File Structure

    Package
       |
       v
    Imports
       |
       v
    Top-Level Types
       |
       v
    Fields / Constructors / Methods

## Compilation Commands

    javac Main.java

    java Main

    javac -d out Main.java

    java -cp out Main

    javap -c Main

## Important Differences

| Concept | Remember |
|---|---|
| `.java` | Source code |
| `.class` | Compiled bytecode |
| `.jar` | Archive containing classes and resources |
| `javac` | Compiler |
| `java` | Application launcher |
| JVM | Runtime execution environment |
| JIT | Runtime bytecode compiler |
| GC | Memory reclamation |
| Class Loader | Loads classes |
| Metaspace | HotSpot class metadata storage |
| Classpath | Helps locate classes and dependencies |

---

# 15. What You Must Be Able to Explain in an SDE-2 Interview

Do not stop at definitions. Be able to explain the following concepts independently:

1. Explain how Java achieves platform independence.
2. Explain why JVM is platform-dependent.
3. Differentiate JVM, JRE, and JDK.
4. Explain the complete lifecycle from `.java` to machine-code execution.
5. Explain the three class-loading stages.
6. Explain parent delegation and why it exists.
7. Differentiate verification, preparation, resolution, and initialization.
8. Explain Heap, Stack, Method Area, Metaspace, PC Register, and Native Method Stack.
9. Explain how JVM manages objects and garbage collection.
10. Differentiate interpreter and JIT compiler.
11. Explain why JIT improves performance.
12. Explain how to inspect generated bytecode using `javap`.
13. Explain Java source file and public class naming rules.
14. Explain classpath and how missing dependencies cause runtime failures.
15. Differentiate compile-time errors, exceptions, and errors.
16. Explain how Java class-file versions affect backward compatibility.

## Final Understanding Test

You should be able to explain this entire sequence without looking at notes:

    Developer writes Main.java
                |
                v
          JDK / javac
                |
                v
           Main.class
                |
                v
          Java Launcher
                |
                v
               JVM
                |
                v
          Class Loading
                |
                v
             Linking
                |
                v
           Initialization
                |
                v
        Runtime Data Areas
                |
                v
         Execution Engine
                |
          +-----+-----+
          |           |
          v           v
      Interpreter    JIT
          |           |
          +-----+-----+
                |
                v
           Native Code
                |
                v
          Operating System
                |
                v
              Output

**SDE-2 preparation principle:** Understand the internal execution model, explain the reason behind each component, and connect the concepts to debugging, memory management, performance, and production deployment.