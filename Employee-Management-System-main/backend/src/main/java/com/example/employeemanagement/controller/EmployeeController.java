package com.example.employeemanagement.controller;

import com.example.employeemanagement.dto.EmployeeDTO;
import com.example.employeemanagement.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * CONTROLLER LAYER EXPLAINED:
 * @RestController = @Controller + @ResponseBody. It tells Spring:
 *   1. This class handles incoming HTTP requests.
 *   2. Whatever a method returns should be converted straight to JSON
 *      and written into the HTTP response body (using Jackson under the hood).
 *
 * @RequestMapping("/api/employees") is the common URL prefix for every
 * method in this class, so GET on "" actually means GET /api/employees.
 *
 * The Controller's ONLY job is: read the HTTP request, call the Service,
 * and shape the HTTP response. No business logic or database code here.
 */
@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    @Autowired
    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // POST /api/employees  -> create a new employee
    // Returns 201 Created because a new resource was successfully made.
    @PostMapping
    public ResponseEntity<EmployeeDTO> createEmployee(@Valid @RequestBody EmployeeDTO employeeDTO) {
        EmployeeDTO created = employeeService.createEmployee(employeeDTO);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    // GET /api/employees -> list every employee
    // Returns 200 OK.
    @GetMapping
    public ResponseEntity<List<EmployeeDTO>> getAllEmployees() {
        return ResponseEntity.ok(employeeService.getAllEmployees());
    }

    // GET /api/employees/{id} -> one employee by ID
    // Returns 200 OK, or 404 (thrown as ResourceNotFoundException and
    // handled globally) if no employee has that ID.
    @GetMapping("/{id}")
    public ResponseEntity<EmployeeDTO> getEmployeeById(@PathVariable Long id) {
        return ResponseEntity.ok(employeeService.getEmployeeById(id));
    }

    // PUT /api/employees/{id} -> update an existing employee
    // Returns 200 OK with the updated employee.
    @PutMapping("/{id}")
    public ResponseEntity<EmployeeDTO> updateEmployee(
            @PathVariable Long id, @Valid @RequestBody EmployeeDTO employeeDTO) {
        return ResponseEntity.ok(employeeService.updateEmployee(id, employeeDTO));
    }

    // DELETE /api/employees/{id} -> remove an employee
    // Returns 204 No Content: the request succeeded but there's nothing
    // meaningful to send back in the body.
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEmployee(@PathVariable Long id) {
        employeeService.deleteEmployee(id);
        return ResponseEntity.noContent().build();
    }

    // GET /api/employees/search?keyword=rah -> search by name or email
    @GetMapping("/search")
    public ResponseEntity<List<EmployeeDTO>> searchEmployees(@RequestParam String keyword) {
        return ResponseEntity.ok(employeeService.searchEmployees(keyword));
    }

    // GET /api/employees/department/{department} -> filter by department
    @GetMapping("/department/{department}")
    public ResponseEntity<List<EmployeeDTO>> getByDepartment(@PathVariable String department) {
        return ResponseEntity.ok(employeeService.getEmployeesByDepartment(department));
    }
}
