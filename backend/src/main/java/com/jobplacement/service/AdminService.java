package com.jobplacement.service;

import com.jobplacement.dto.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface AdminService {
    Page<UserResponse> getAllUsers(String role, Pageable pageable);
    UserResponse getUserById(Long userId);
    void deleteUser(Long userId);
    void toggleUserStatus(Long userId);
    Page<CompanyResponse> getAllCompanies(Pageable pageable);
    CompanyResponse getCompanyById(Long companyId);
    void deleteCompany(Long companyId);
    void toggleCompanyVerification(Long companyId);
    Page<JobResponse> getAllJobs(Pageable pageable);
    JobResponse getJobById(Long jobId);
    void deleteJob(Long jobId);
    AdminStatsResponse getStats();
}