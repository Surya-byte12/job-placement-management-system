ALTER TABLE recruiter_profiles
    ADD COLUMN company_id BIGINT NULL,
    ADD CONSTRAINT fk_recruiter_company
        FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE SET NULL,
    ADD INDEX idx_recruiter_company_id (company_id);
