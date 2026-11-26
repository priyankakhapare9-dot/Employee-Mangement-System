package com.example.employeemanagement.exception;

import java.time.LocalDateTime;

/**
 * A consistent JSON shape for every error the API returns, e.g.:
 * {
 *   "timestamp": "2026-09-20T10:15:30",
 *   "status": 404,
 *   "error": "Not Found",
 *   "message": "Employee not found with id: 99"
 * }
 * This makes it easy for the React frontend to always parse errors the
 * same way, no matter which endpoint failed.
 */
public class ErrorResponse {
    private LocalDateTime timestamp;
    private int status;
    private String error;
    private String message;

    public ErrorResponse(int status, String error, String message) {
        this.timestamp = LocalDateTime.now();
        this.status = status;
        this.error = error;
        this.message = message;
    }

    public LocalDateTime getTimestamp() { return timestamp; }
    public int getStatus() { return status; }
    public String getError() { return error; }
    public String getMessage() { return message; }
}
