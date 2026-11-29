-- Apply once to the database selected by DB_NAME. This migration is not run by the application.
ALTER TABLE assessments
    ADD COLUMN obtained_marks DECIMAL(8,2) NULL,
    ADD COLUMN max_marks DECIMAL(8,2) NULL,
    ADD COLUMN review_status ENUM('pending', 'auto_graded', 'manual_review_required') NOT NULL DEFAULT 'pending',
    ADD COLUMN evaluation_status ENUM('not_started', 'evaluating', 'completed', 'failed') NOT NULL DEFAULT 'not_started',
    ADD COLUMN evaluation_started_at DATETIME(6) NULL,
    ADD COLUMN evaluation_claim_token CHAR(36) NULL;

ALTER TABLE interviews
    ADD COLUMN score INT NULL,
    ADD COLUMN obtained_marks DECIMAL(8,2) NULL,
    ADD COLUMN max_marks DECIMAL(8,2) NULL,
    ADD COLUMN review_status ENUM('pending', 'auto_graded', 'manual_review_required') NOT NULL DEFAULT 'pending',
    ADD COLUMN evaluation_status ENUM('not_started', 'evaluating', 'completed', 'failed') NOT NULL DEFAULT 'not_started',
    ADD COLUMN evaluation_started_at DATETIME(6) NULL,
    ADD COLUMN evaluation_claim_token CHAR(36) NULL;

-- Existing completed attempts predate NLP result data and must not be presented as evaluated.
UPDATE assessments
SET evaluation_status = 'completed', review_status = 'manual_review_required'
WHERE status = 'completed';

UPDATE interviews
SET evaluation_status = 'completed', review_status = 'manual_review_required'
WHERE status = 'completed';
