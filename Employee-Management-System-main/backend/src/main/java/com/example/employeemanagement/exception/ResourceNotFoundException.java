package com.example.employeemanagement.exception;

/**
 * Thrown when we look up an employee (by ID, usually) and no row exists.
 * We'll catch this in GlobalExceptionHandler and turn it into an
 * HTTP 404 Not Found response.
 */
public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
