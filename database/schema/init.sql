-- This file is part of the ticket booking system project.
-- It initializes the database schema for the ticket booking system.

-- Create the ticket booking system database if it doesn't exist
CREATE DATABASE IF NOT EXISTS ticket_booking_system;

-- Use the ticket booking system database
USE ticket_booking_system;

-- Create the users table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    user_role ENUM('super_admin', 'admin', 'event_manager', 'student', 'guest', 'people', 'other') NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    is_banned BOOLEAN DEFAULT FALSE,
    -- Notification preferences
    is_opted_in_to_push_notifications BOOLEAN DEFAULT TRUE,
    is_opted_in_to_email_notifications BOOLEAN DEFAULT TRUE,
    is_opted_in_to_sms_notifications BOOLEAN DEFAULT FALSE,
    -- Promotional preferences
    is_opted_in_to_promotional_push_notifications BOOLEAN DEFAULT TRUE,
    is_opted_in_to_promotional_emails BOOLEAN DEFAULT TRUE,
    is_opted_in_to_promotional_sms BOOLEAN DEFAULT FALSE,
    -- Privacy settings
    is_profile_public BOOLEAN DEFAULT TRUE,
    is_email_public BOOLEAN DEFAULT FALSE,
    is_phone_public BOOLEAN DEFAULT FALSE,
    -- Profile information
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    date_of_birth DATE,
    identity_number VARCHAR(50) UNIQUE,
    address VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    zip_code VARCHAR(20),
    phone_number VARCHAR(15) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create the events table
CREATE TABLE IF NOT EXISTS events (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    event_id VARCHAR(50) NOT NULL UNIQUE,
    event_name VARCHAR(100) NOT NULL,
    event_date TIMESTAMP NOT NULL,
    location VARCHAR(255) NOT NULL,
    description TEXT,
    ticket_count INT NOT NULL,
    tickets_left INT NOT NULL,
    ticket_price DECIMAL(10, 2) NOT NULL,
    including_taxes BOOLEAN DEFAULT TRUE,
    including_promos BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create the promos table
CREATE TABLE IF NOT EXISTS promos (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    event_id VARCHAR(50) NOT NULL,
    promo_code VARCHAR(50) NOT NULL UNIQUE,
    discount_percentage DECIMAL(5, 2) NOT NULL CHECK (discount_percentage >= 0 AND discount_percentage <= 100),
    start_date TIMESTAMP NOT NULL,
    end_date TIMESTAMP NOT NULL,
    available_user_roles VARCHAR(255) NOT NULL, -- comma-separated roles
    max_users INT NOT NULL CHECK (max_users >= 0),
    max_uses_per_user INT NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE CASCADE ON UPDATE CASCADE
);

-- Create the bookings table
CREATE TABLE IF NOT EXISTS bookings (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    event_id VARCHAR(50) NOT NULL,
    ticket_count INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    discount_applied DECIMAL(10, 2) DEFAULT 0,
    promo_code VARCHAR(50),
    status ENUM('active', 'cancelled', 'transferred') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE CASCADE ON UPDATE CASCADE
);