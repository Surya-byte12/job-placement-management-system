package com.jobplacement.service;

import com.jobplacement.dto.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface RecruiterService {
    RecruiterProfileResponse getMyProfile(Long userId);
    CompanyResponse getMyCompany(Long userId);
    CompanyResponse updateMyCompany(Long userId, CompanyRequest request);
    JobResponse createJob(Long userId, JobRequest request);
    Page<JobResponse> getMyJobs(Long userId, Pageable pageable);
    JobResponse updateJob(Long userId, Long jobId, JobRequest request);
    void deleteJob(Long userId, Long jobId);
    Page<ApplicationResponse> getApplicationsForJob(Long userId, Long jobId, Pageable pageable);
    ApplicationResponse updateApplicationStatus(Long userId, Long applicationId, String status, String rejectionReason);
    RecruiterStatsResponse getStats(Long userId);
}