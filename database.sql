-- Create database
CREATE DATABASE IF NOT EXISTS expense_tracker;

-- Use the database
USE expense_tracker;

-- Create expenses table
CREATE TABLE IF NOT EXISTS expenses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    description VARCHAR(255) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    category VARCHAR(50) NOT NULL,
    date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample data (optional)
INSERT INTO expenses (description, amount, category, date) VALUES
('Groceries', 75.50, 'Food', '2024-01-15'),
('Uber Ride', 12.30, 'Transport', '2024-01-16'),
('Netflix Subscription', 15.99, 'Entertainment', '2024-01-17'),
('Electric Bill', 85.00, 'Bills', '2024-01-18'),
('Coffee', 4.50, 'Food', '2024-01-19');
