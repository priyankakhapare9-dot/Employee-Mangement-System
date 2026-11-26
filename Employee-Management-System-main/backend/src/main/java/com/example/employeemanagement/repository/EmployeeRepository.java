package com.example.employeemanagement.repository;

import com.example.employeemanagement.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

/**
 * REPOSITORY LAYER EXPLAINED:
 * By extending JpaRepository<Employee, Long> we get a huge set of database
 * operations for FREE, with zero SQL written by us:
 *   save(employee), findById(id), findAll(), deleteById(id), existsById(id)...
 *
 * Spring Data JPA also lets us define custom queries just by naming a method
 * using a specific convention - Spring reads the method name and generates
 * the SQL automatically. This is called a "derived query method".
 *
 *   findByDepartment(String department)
 *     -> generates: SELECT * FROM employees WHERE department = ?
 *
 *   findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(name, email)
 *     -> generates: SELECT * FROM employees
 *                   WHERE LOWER(name) LIKE LOWER('%name%')
 *                      OR LOWER(email) LIKE LOWER('%email%')
 *
 * Hibernate translates all of this into real SQL and runs it against MySQL.
 */
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    List<Employee> findByDepartment(String department);

    List<Employee> findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(
            String name, String email);

    boolean existsByEmail(String email);
}
