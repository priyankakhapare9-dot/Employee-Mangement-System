package com.example.employeemanagement.exception;

/**
 * Thrown when someone tries to create/update an employee using an email
 * that already belongs to another employee. We map this to HTTP 400.
 */
public class DuplicateEmailException extends RuntimeException {
    public DuplicateEmailException(String message) {
        super(message);
    }
}
