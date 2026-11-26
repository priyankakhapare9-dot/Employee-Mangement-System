package com.example.employeemanagement;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * This is the entry point of the whole backend application.
 * Running main() here starts an embedded Tomcat server on port 8080
 * and boots up the entire Spring container (all your @Controller,
 * @Service, @Repository beans get created and wired together here).
 */
@SpringBootApplication
public class EmployeeManagementApplication {
    public static void main(String[] args) {
        SpringApplication.run(EmployeeManagementApplication.class, args);
        System.out.println("Hello");
    }
}
