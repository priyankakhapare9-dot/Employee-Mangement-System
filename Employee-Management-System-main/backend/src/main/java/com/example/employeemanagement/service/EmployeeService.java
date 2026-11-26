package com.example.employeemanagement.service;

import com.example.employeemanagement.dto.EmployeeDTO;
import java.util.List;

/**
 * SERVICE LAYER EXPLAINED:
 * The Controller should never talk to the Repository directly. The Service
 * layer sits in between and holds the BUSINESS LOGIC:
 *   - checking for duplicate emails before saving
 *   - converting between Entity <-> DTO
 *   - deciding what counts as "not found"
 * This keeps the Controller thin (just handles HTTP) and the Repository
 * thin (just handles database access), and makes the business rules easy
 * to find, test, and reuse.
 */
public interface EmployeeService {
    EmployeeDTO createEmployee(EmployeeDTO employeeDTO);
    List<EmployeeDTO> getAllEmployees();
    EmployeeDTO getEmployeeById(Long id);
    EmployeeDTO updateEmployee(Long id, EmployeeDTO employeeDTO);
    void deleteEmployee(Long id);
    List<EmployeeDTO> searchEmployees(String keyword);
    List<EmployeeDTO> getEmployeesByDepartment(String department);
}
