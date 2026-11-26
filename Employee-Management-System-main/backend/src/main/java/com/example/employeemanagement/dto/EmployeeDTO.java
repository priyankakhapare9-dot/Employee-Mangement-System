package com.example.employeemanagement.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

/**
 * WHY A DTO (Data Transfer Object) SEPARATE FROM THE ENTITY?
 * The Entity (Employee.java) represents the DATABASE TABLE.
 * The DTO represents what the CLIENT (React) actually sends/receives over
 * HTTP as JSON.
 *
 * Keeping them separate means:
 *  - We can validate incoming data (e.g. @NotBlank, @Email) without
 *    polluting the entity with web-layer concerns.
 *  - We can change the database structure later without breaking the API
 *    contract, and vice versa.
 * For this beginner project the fields happen to match Employee 1:1, but
 * the separation is still good practice.
 */
public class EmployeeDTO {

    private Long id;

    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Email must be a valid email address")
    private String email;

    @NotBlank(message = "Phone is required")
    private String phone;

    @NotNull(message = "Salary is required")
    @Positive(message = "Salary must be greater than 0")
    private Double salary;

    @NotBlank(message = "Department is required")
    private String department;

    @NotBlank(message = "Designation is required")
    private String designation;

    public EmployeeDTO() {}

    public EmployeeDTO(Long id, String name, String email, String phone,
                        Double salary, String department, String designation) {
        this.id = id;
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
