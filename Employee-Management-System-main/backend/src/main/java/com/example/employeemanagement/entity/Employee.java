package com.example.employeemanagement.entity;

import jakarta.persistence.*;

/**
 * ENTITY EXPLAINED:
 * @Entity tells Hibernate "this class represents a database table".
 * Hibernate will create/manage a table (by default named after the class,
 * here we override it to "employees") with one column per field below.
 *
 * @Id marks "id" as the PRIMARY KEY of the table - the unique identifier
 * for every row.
 *
 * @GeneratedValue(strategy = GenerationType.IDENTITY) tells Hibernate/MySQL
 * to auto-increment this value (1, 2, 3, ...) every time a new row is
 * inserted, instead of us having to pick IDs manually.
 */
@Entity
@Table(name = "employees")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String email;

    private String phone;

    private Double salary;

    private String department;

    private String designation;

    public Employee() {
        // JPA requires a no-arg constructor - Hibernate uses this via
        // reflection to build Employee objects when reading rows from MySQL.
    }

    public Employee(String name, String email, String phone, Double salary,
                     String department, String designation) {
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.salary = salary;
        this.department = department;
        this.designation = designation;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public Double getSalary() { return salary; }
    public void setSalary(Double salary) { this.salary = salary; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public String getDesignation() { return designation; }
    public void setDesignation(String designation) { this.designation = designation; }
}
