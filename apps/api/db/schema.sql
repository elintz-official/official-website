CREATE TABLE IF NOT EXISTS admin_users (
  id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS users (
  id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(30),
  city VARCHAR(120),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contact_submissions (
  id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
  name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(30),
  message TEXT NOT NULL,
  source VARCHAR(80) DEFAULT 'website',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS career_applications (
  id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(30),
  job_title VARCHAR(150) NOT NULL,
  experience_years INT DEFAULT 0,
  linkedin_url TEXT,
  cover_letter TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS job_applications (
  id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
  job_posting_id CHAR(36) NOT NULL,
  job_title VARCHAR(150) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  experience_years INT DEFAULT 0,
  linkedin_url TEXT,
  resume_original_name VARCHAR(255) NOT NULL,
  resume_storage_name VARCHAR(255) NOT NULL,
  resume_path TEXT NOT NULL,
  review_status ENUM('pending', 'reviewed', 'shortlisted', 'rejected') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS purchase_inquiries (
  id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(30),
  vehicle_model VARCHAR(120) NOT NULL,
  budget_range VARCHAR(120),
  city VARCHAR(120),
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS support_tickets (
  id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(30),
  subject VARCHAR(150) NOT NULL,
  issue TEXT NOT NULL,
  status ENUM('open', 'in_progress', 'resolved') DEFAULT 'open',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS events (
  id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
  title VARCHAR(180) NOT NULL,
  description TEXT NOT NULL,
  venue VARCHAR(180) NOT NULL,
  city VARCHAR(120) NOT NULL,
  event_date DATE NOT NULL,
  banner_url TEXT,
  status ENUM('upcoming', 'past') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS job_postings (
  id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
  title VARCHAR(150) NOT NULL,
  department VARCHAR(120) NOT NULL,
  location VARCHAR(120) NOT NULL,
  employment_type VARCHAR(80) NOT NULL,
  description TEXT NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
  name VARCHAR(150) NOT NULL UNIQUE,
  description TEXT NOT NULL,
  range_text VARCHAR(80) NOT NULL,
  top_speed VARCHAR(80) NOT NULL,
  badge VARCHAR(60) DEFAULT 'New',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE INDEX idx_events_status ON events(status);
CREATE INDEX idx_job_postings_active ON job_postings(is_active);
CREATE INDEX idx_job_applications_job ON job_applications(job_posting_id);
CREATE INDEX idx_job_applications_status ON job_applications(review_status);
CREATE INDEX idx_support_tickets_status ON support_tickets(status);
CREATE INDEX idx_products_active ON products(is_active);

INSERT INTO admin_users (email, password_hash, full_name)
VALUES ('admin@elintz.com', '$2a$10$QxY8iLwTto5vwiW1YuY3veo1X3mV5L1fGfK8Uz7Dnk3a1JpN96CBW', 'ELintz Admin')
ON DUPLICATE KEY UPDATE email = VALUES(email);

INSERT INTO products (id, name, description, range_text, top_speed, badge, is_active)
SELECT *
FROM (
  SELECT
    UUID() AS id,
    'ELintz Glide X' AS name,
    'Urban smart EV with connected diagnostics and battery intelligence.' AS description,
    '160 km' AS range_text,
    '95 km/h' AS top_speed,
    'New' AS badge,
    TRUE AS is_active
  UNION ALL
  SELECT
    UUID() AS id,
    'ELintz Cargo Pro' AS name,
    'Commercial-ready electric mobility platform built for fleets and last-mile delivery.' AS description,
    '140 km' AS range_text,
    '70 km/h' AS top_speed,
    'New' AS badge,
    TRUE AS is_active
) AS seed_products
WHERE NOT EXISTS (
  SELECT 1
  FROM products
  LIMIT 1
);
