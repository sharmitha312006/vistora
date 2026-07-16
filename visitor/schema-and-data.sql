-- Create database if not exists
CREATE DATABASE IF NOT EXISTS visitor_management_db;
USE visitor_management_db;

-- Users table and Visitors table will be created automatically by Hibernate since spring.jpa.hibernate.ddl-auto=update

-- Sample Data for Users
INSERT IGNORE INTO users (id, name, email, password, role) VALUES 
(1, 'Admin User', 'admin@example.com', '$2a$10$W2neF9.6Agi6kAKVq8q3fec5dHW8KUA.b0VSIGdIZyUruvVDG4J.m', 'ROLE_USER'),
(2, 'Test User', 'test@example.com', '$2a$10$W2neF9.6Agi6kAKVq8q3fec5dHW8KUA.b0VSIGdIZyUruvVDG4J.m', 'ROLE_USER');
-- password for both is 'password123'

-- Sample Data for Visitors
INSERT IGNORE INTO visitors (id, visitor_name, mobile_number, email, address, purpose, host_name, department, visit_date, check_in_time, check_out_time, status, created_by_id) VALUES
(1, 'John Doe', '1234567890', 'john@example.com', '123 Main St', 'Meeting', 'Jane Smith', 'IT', '2026-07-15', '09:00:00', NULL, 'Checked In', 1),
(2, 'Alice Johnson', '0987654321', 'alice@example.com', '456 Oak St', 'Interview', 'Bob Brown', 'HR', '2026-07-15', '10:30:00', '11:30:00', 'Checked Out', 1);
