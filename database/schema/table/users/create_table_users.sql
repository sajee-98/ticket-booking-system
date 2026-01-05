USE ticket_booking_system;

-- USERS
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