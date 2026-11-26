package com.jobplacement.service.impl;

import com.jobplacement.dto.*;
import com.jobplacement.entity.*;
import com.jobplacement.exception.ApiException;
import com.jobplacement.repository.*;
import com.jobplacement.service.AdminService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

    private final UserRepository userRepository;
    private final CompanyRepository companyRepository;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;

    @Override
    @Transactional(readOnly = true)
    public Page<UserResponse> getAllUsers(String role, Pageable pageable) {
        Page<User> users;
        if (role != null && !role.isEmpty()) {
            try {
                users = userRepository.findByRole(User.Role.valueOf(role.toUpperCase(Locale.ROOT)), pageable);
            } catch (IllegalArgumentException e) {
                throw ApiException.badRequest("Invalid user role");
            }
        } else {
            users = userRepository.findAll(pageable);
        }
        return users.map(this::toUserResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponse getUserById(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> ApiException.notFound("User not found"));
        return toUserResponse(user);
    }

    @Override
    @Transactional
    public void deleteUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> ApiException.notFound("User not found"));
        userRepository.delete(user);
    }

    @Override
    @Transactional
    public void toggleUserStatus(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> ApiException.notFound("User not found"));
        user.setEnabled(!user.isEnabled());
        userRepository.save(user);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<CompanyResponse> getAllCompanies(Pageable pageable) {
        Page<Company> companies = companyRepository.findAll(pageable);
        return companies.map(this::toCompanyResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public CompanyResponse getCompanyById(Long companyId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> ApiException.notFound("Company not found"));
        return toCompanyResponse(company);
    }

    @Override
    @Transactional
    public void deleteCompany(Long companyId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> ApiException.notFound("Company not found"));
        companyRepository.delete(company);
    }

    @Override
    @Transactional
    public void toggleCompanyVerification(Long companyId) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> ApiException.notFound("Company not found"));
        company.setVerified(!company.isVerified());
        companyRepository.save(company);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<JobResponse> getAllJobs(Pageable pageable) {
        Page<Job> jobs = jobRepository.findAll(pageable);
        return jobs.map(this::toJobResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public JobResponse getJobById(Long jobId) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> ApiException.notFound("Job not found"));
        return toJobResponse(job);
    }

    @Override
    @Transactional
    public void deleteJob(Long jobId) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> ApiException.notFound("Job not found"));
        jobRepository.delete(job);
    }

    @Override
    @Transactional(readOnly = true)
    public AdminStatsResponse getStats() {
        long totalUsers = userRepository.count();
        long totalStudents = userRepository.countByRole(User.Role.STUDENT);
        long totalRecruiters = userRepository.countByRole(User.Role.RECRUITER);
        long totalAdmins = userRepository.countByRole(User.Role.ADMIN);
        long totalCompanies = companyRepository.count();
        long totalJobs = jobRepository.count();
        long totalApplications = applicationRepository.count();
        long activeJobs = jobRepository.countByIsActiveTrue();

        return AdminStatsResponse.builder()
                .totalUsers(totalUsers)
                .totalStudents(totalStudents)
                .totalRecruiters(totalRecruiters)
                .totalAdmins(totalAdmins)
                .totalCompanies(totalCompanies)
                .totalJobs(totalJobs)
                .totalApplications(totalApplications)
                .activeJobs(activeJobs)
                .build();
    }

    private UserResponse toUserResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .role(user.getRole().name())
                .enabled(user.isEnabled())
                .build();
    }

    private CompanyResponse toCompanyResponse(Company company) {
        return CompanyResponse.builder()
                .id(company.getId())
                .name(company.getName())
                .logoUrl(company.getLogoUrl())
                .email(company.getEmail())
                .phone(company.getPhone())
                .website(company.getWebsite())
                .location(company.getLocation())
                .description(company.getDescription())
                .verified(company.isVerified())
                .createdAt(company.getCreatedAt())
                .build();
    }

    private JobResponse toJobResponse(Job job) {
        return JobResponse.builder()
                .id(job.getId())
                .title(job.getTitle())
                .location(job.getLocation())
                .workType(job.getWorkType())
                .description(job.getDescription())
                .minSalary(job.getMinSalary())
                .maxSalary(job.getMaxSalary())
                .currency(job.getCurrency())
                .responsibilities(job.getResponsibilities())
                .requirements(job.getRequirements())
                .isActive(job.isActive())
                .jobType(job.getJobType() != null ? job.getJobType().name() : null)
                .company(job.getCompany() != null ? CompanyResponse.builder()
                        .id(job.getCompany().getId())
                        .name(job.getCompany().getName())
                        .logoUrl(job.getCompany().getLogoUrl())
                        .email(job.getCompany().getEmail())
                        .phone(job.getCompany().getPhone())
                        .website(job.getCompany().getWebsite())
                        .location(job.getCompany().getLocation())
                        .description(job.getCompany().getDescription())
                        .verified(job.getCompany().isVerified())
                        .createdAt(job.getCompany().getCreatedAt())
                        .build() : null)
                .createdAt(job.getCreatedAt())
                .build();
    }
}