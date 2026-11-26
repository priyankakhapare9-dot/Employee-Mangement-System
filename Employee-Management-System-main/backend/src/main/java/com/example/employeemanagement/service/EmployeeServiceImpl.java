package com.example.employeemanagement.service;

import com.example.employeemanagement.dto.EmployeeDTO;
import com.example.employeemanagement.entity.Employee;
import com.example.employeemanagement.exception.DuplicateEmailException;
import com.example.employeemanagement.exception.ResourceNotFoundException;
import com.example.employeemanagement.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * @Service marks this class as a Spring-managed "business logic" bean.
 * Spring creates ONE instance of this class and injects it wherever it's
 * needed (here, into EmployeeController) via @Autowired / constructor
 * injection.
 */
@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;

    // Constructor injection: Spring automatically passes in the
    // EmployeeRepository bean when it creates this service.
    @Autowired
    public EmployeeServiceImpl(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    @Override
    public EmployeeDTO createEmployee(EmployeeDTO dto) {
        if (employeeRepository.existsByEmail(dto.getEmail())) {
            throw new DuplicateEmailException(
                    "An employee with email " + dto.getEmail() + " already exists");
        }
        Employee employee = toEntity(dto);
        Employee saved = employeeRepository.save(employee); // Hibernate -> INSERT INTO employees...
        return toDTO(saved);
    }

    @Override
    public List<EmployeeDTO> getAllEmployees() {
        return employeeRepository.findAll() // Hibernate -> SELECT * FROM employees
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public EmployeeDTO getEmployeeById(Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
        return toDTO(employee);
    }

    @Override
    public EmployeeDTO updateEmployee(Long id, EmployeeDTO dto) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));

        // If they're changing the email, make sure the new one isn't already
        // used by a DIFFERENT employee.
        if (!employee.getEmail().equalsIgnoreCase(dto.getEmail())
                && employeeRepository.existsByEmail(dto.getEmail())) {
            throw new DuplicateEmailException(
                    "An employee with email " + dto.getEmail() + " already exists");
        }

        employee.setName(dto.getName());
        employee.setEmail(dto.getEmail());
        employee.setPhone(dto.getPhone());
        employee.setSalary(dto.getSalary());
        employee.setDepartment(dto.getDepartment());
        employee.setDesignation(dto.getDesignation());

        Employee updated = employeeRepository.save(employee); // Hibernate -> UPDATE employees SET...
        return toDTO(updated);
    }

    @Override
    public void deleteEmployee(Long id) {
        if (!employeeRepository.existsById(id)) {
            throw new ResourceNotFoundException("Employee not found with id: " + id);
        }
        employeeRepository.deleteById(id); // Hibernate -> DELETE FROM employees WHERE id=?
    }

    @Override
    public List<EmployeeDTO> searchEmployees(String keyword) {
        return employeeRepository
                .findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(keyword, keyword)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<EmployeeDTO> getEmployeesByDepartment(String department) {
        return employeeRepository.findByDepartment(department)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    // ---- Entity <-> DTO mapping helpers ----

    private EmployeeDTO toDTO(Employee employee) {
        return new EmployeeDTO(
                employee.getId(),
                employee.getName(),
                employee.getEmail(),
                employee.getPhone(),
                employee.getSalary(),
                employee.getDepartment(),
                employee.getDesignation()
        );
    }

    private Employee toEntity(EmployeeDTO dto) {
        return new Employee(
                dto.getName(),
                dto.getEmail(),
                dto.getPhone(),
                dto.getSalary(),
                dto.getDepartment(),
                dto.getDesignation()
        );
    }
}
