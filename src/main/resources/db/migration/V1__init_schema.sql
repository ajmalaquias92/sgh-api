CREATE TABLE IF NOT EXISTS users (
    id BINARY(16) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    username VARCHAR(255) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL
);

CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_email ON users(email);

CREATE TABLE IF NOT EXISTS event_publication (
    id BINARY(16) PRIMARY KEY,
    completion_date TIMESTAMP(6) NULL,
    event_type VARCHAR(512) NOT NULL,
    listener_id VARCHAR(512) NOT NULL,
    publication_date TIMESTAMP(6) NOT NULL,
    serialized_event VARCHAR(4000) NOT NULL,
    status VARCHAR(255),
    completion_attempts INT NOT NULL DEFAULT 0,
    last_resubmission_date TIMESTAMP(6) NULL
);

CREATE INDEX event_publication_serialized_event_hash_idx ON event_publication(serialized_event(255));
CREATE INDEX event_publication_by_completion_date_idx ON event_publication(completion_date);
