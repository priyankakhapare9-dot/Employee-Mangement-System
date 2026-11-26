package com.example.employeemanagement.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * WHAT IS CORS AND WHY DO WE NEED THIS?
 *
 * Your React app runs on http://localhost:3000 (or 5173 with Vite).
 * Your Spring Boot backend runs on http://localhost:8080.
 * Even though both are "localhost", the browser treats them as two
 * different ORIGINS because the port numbers differ.
 *
 * By default, browsers block JavaScript running on one origin
 * (localhost:3000) from making requests to a different origin
 * (localhost:8080) - this is the "Same-Origin Policy", a core browser
 * security feature that stops malicious sites from silently calling
 * other sites' APIs using YOUR logged-in session.
 *
 * CORS (Cross-Origin Resource Sharing) is the mechanism that lets a
 * SERVER explicitly say "it's fine, this other origin is allowed to call
 * me". Without this config, every Axios call from React would fail in the
 * browser console with a CORS error, even though Postman (which isn't a
 * browser and doesn't enforce this policy) would work fine.
 */
@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")                 // apply to every /api/... endpoint
                .allowedOrigins(
                        "http://localhost:3000",       // Create React App default port
                        "http://localhost:5173")        // Vite default port
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}
