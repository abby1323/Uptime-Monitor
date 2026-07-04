CREATE TABLE monitored_url
(
    id BIGSERIAL PRIMARY KEY,

    name VARCHAR(200) NOT NULL,

    url TEXT NOT NULL UNIQUE,

    created_at TIMESTAMP NOT NULL
);

CREATE TABLE health_check
(
    id BIGSERIAL PRIMARY KEY,

    monitored_url_id BIGINT NOT NULL,

    status_code INTEGER,

    response_time BIGINT,

    is_up BOOLEAN NOT NULL,

    last_check TIMESTAMP,

    error_message TEXT,

    created_at TIMESTAMP NOT NULL,

    CONSTRAINT fk_health_check_url
        FOREIGN KEY (monitored_url_id)
        REFERENCES monitored_url(id)
        ON DELETE CASCADE
);

CREATE INDEX idx_health_check_url
ON health_check(monitored_url_id);

CREATE INDEX idx_health_check_last_check
ON health_check(last_check DESC);

CREATE INDEX idx_health_check_url_last_check
ON health_check(monitored_url_id, last_check DESC);