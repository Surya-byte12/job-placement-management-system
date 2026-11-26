UPDATE recruiter_profiles rp
JOIN (
    SELECT created_by_user_id, MIN(company_id) AS company_id
    FROM jobs
    GROUP BY created_by_user_id
    HAVING COUNT(DISTINCT company_id) = 1
) job_companies ON job_companies.created_by_user_id = rp.user_id
SET rp.company_id = job_companies.company_id
WHERE rp.company_id IS NULL;
