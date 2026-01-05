USE ticket_booking_system;

-- PROMO_USER_ROLES
CREATE TABLE IF NOT EXISTS promo_user_roles (
    promo_id BIGINT UNSIGNED NOT NULL,
    user_role ENUM('super_admin', 'admin', 'event_manager', 'student', 'guest', 'people', 'other') NOT NULL,
    PRIMARY KEY (promo_id, user_role),
    FOREIGN KEY (promo_id) REFERENCES promos(id) ON DELETE CASCADE
);