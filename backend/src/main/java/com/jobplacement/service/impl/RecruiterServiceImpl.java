package com.jobplacement.service.impl;

import com.jobplacement.dto.*;
import com.jobplacement.entity.*;
import com.jobplacement.repository.*;
import com.jobplacement.service.RecruiterService;
import com.jobplacement.exception.ApiException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class RecruiterServiceImpl implements RecruiterService {

    private final UserRepository userRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;
    private final CompanyRepository companyRepository;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;

    private RecruiterProfile getRecruiterProfileByUserId(Long userId) {
        return recruiterProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Recruiter profile not found"));
    }

    private Company getCompanyByUserId(Long userId) {
        RecruiterProfile profile = getRecruiterProfileByUserId(userId);
        Company company = companyRepository.findById(profile.getCompany().getId())
                .orElseThrow(() -> new RuntimeException("Company not found"));
        return company;
    }

    @Override
    @Transactional(readOnly = true)
    public RecruiterProfileResponse getMyProfile(Long userId) {
        RecruiterProfile profile = getRecruiterProfileByUserId(userId);
        Company company = getCompanyByUserId(userId);
        return RecruiterProfileResponse.builder()
                .id(profile.getId())
                .title(profile.getTitle())
                .bio(profile.getBio())
                .website(profile.getWebsite())
                .linkedin(profile.getLinkedin())
                .user(UserResponse.builder()
                        .id(profile.getUser().getId())
                        .firstName(profile.getUser().getFirstName())
                        .lastName(profile.getUser().getLastName())
                        .email(profile.getUser().getEmail())
                        .phone(profile.getUser().getPhone())
                        .role(profile.getUser().getRole().name())
                        .enabled(profile.getUser().isEnabled())
                        .build())
                .company(CompanyResponse.builder()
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
                        .build())
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public CompanyResponse getMyCompany(Long userId) {
        Company company = getCompanyByUserId(userId);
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

    @Override
    @Transactional
    public CompanyResponse updateMyCompany(Long userId, CompanyRequest request) {
        Company company = getCompanyByUserId(userId);
        company.setName(request.getName());
        company.setLogoUrl(request.getLogoUrl());
        company.setEmail(request.getEmail());
        company.setPhone(request.getPhone());
        company.setWebsite(request.getWebsite());
        company.setLocation(request.getLocation());
        company.setDescription(request.getDescription());
        company = companyRepository.save(company);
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

    @Override
    @Transactional
    public JobResponse createJob(Long userId, JobRequest request) {
        Company company = getCompanyByUserId(userId);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Job job = Job.builder()
                .title(request.getTitle())
                .location(request.getLocation())
                .workType(request.getWorkType())
                .description(request.getDescription())
                .minSalary(request.getMinSalary())
                .maxSalary(request.getMaxSalary())
                .currency(request.getCurrency())
                .responsibilities(request.getResponsibilities())
                .requirements(request.getRequirements())
                .isActive(true)
                .jobType(Job.JobType.valueOf(request.getJobType()))
                .company(company)
                .createdBy(user)
                .build();
        job = jobRepository.save(job);
        return toJobResponse(job);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<JobResponse> getMyJobs(Long userId, Pageable pageable) {
        Company company = getCompanyByUserId(userId);
        Page<Job> jobs = jobRepository.findByCompany(company, pageable);
        return jobs.map(this::toJobResponse);
    }

    @Override
    @Transactional
    public JobResponse updateJob(Long userId, Long jobId, JobRequest request) {
        Company company = getCompanyByUserId(userId);
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> ApiException.notFound("Job not found"));

        if (!job.getCompany().getId().equals(company.getId())) {
            throw ApiException.forbidden();
        }

        job.setTitle(request.getTitle());
        job.setLocation(request.getLocation());
        job.setWorkType(request.getWorkType());
        job.setDescription(request.getDescription());
        job.setMinSalary(request.getMinSalary());
        job.setMaxSalary(request.getMaxSalary());
        job.setCurrency(request.getCurrency());
        job.setResponsibilities(request.getResponsibilities());
        job.setRequirements(request.getRequirements());
        job.setJobType(Job.JobType.valueOf(request.getJobType()));
        if (request.getIsActive() != null) {
            job.setActive(request.getIsActive());
        }
        job = jobRepository.save(job);
        return toJobResponse(job);
    }

    @Override
    @Transactional
    public void deleteJob(Long userId, Long jobId) {
        Company company = getCompanyByUserId(userId);
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> ApiException.notFound("Job not found"));

        if (!job.getCompany().getId().equals(company.getId())) {
            throw ApiException.forbidden();
        }

        job.setActive(false);
        jobRepository.save(job);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ApplicationResponse> getApplicationsForJob(Long userId, Long jobId, Pageable pageable) {
        Company company = getCompanyByUserId(userId);
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> ApiException.notFound("Job not found"));

        if (!job.getCompany().getId().equals(company.getId())) {
            throw ApiException.forbidden();
        }

        Page<Application> applications = applicationRepository.findByJob(job, pageable);
        return applications.map(this::toApplicationResponse);
    }

    @Override
    @Transactional
    public ApplicationResponse updateApplicationStatus(Long userId, Long applicationId, String status, String rejectionReason) {
        Company company = getCompanyByUserId(userId);
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> ApiException.notFound("Application not found"));

        if (!application.getJob().getCompany().getId().equals(company.getId())) {
            throw ApiException.forbidden();
        }

        try {
            application.setStatus(Application.ApplicationStatus.valueOf(status.toUpperCase(java.util.Locale.ROOT)));
        } catch (IllegalArgumentException ex) {
            throw ApiException.badRequest("Invalid application status");
        }
        if (rejectionReason != null) {
            application.setRejectionReason(rejectionReason);
        }
        application = applicationRepository.save(application);
        return toApplicationResponse(application);
    }

    @Override
    @Transactional(readOnly = true)
    public RecruiterStatsResponse getStats(Long userId) {
        Company company = getCompanyByUserId(userId);
        List<Job> jobs = jobRepository.findByCompanyIdAndIsActiveTrue(company.getId());

        long totalJobs = jobs.size();
        long totalApplications = 0;
        long totalShortlisted = 0;
        long totalRejected = 0;
        long totalHired = 0;

        for (Job job : jobs) {
            List<Application> apps = applicationRepository.findByJobId(job.getId());
            totalApplications += apps.size();
            for (Application app : apps) {
                switch (app.getStatus()) {
                    case SHORTLISTED -> totalShortlisted++;
                    case REJECTED -> totalRejected++;
                    case HIRED -> totalHired++;
                }
            }
        }

        return RecruiterStatsResponse.builder()
                .totalJobsPosted(totalJobs)
                .totalApplicationsReceived(totalApplications)
                .totalShortlisted(totalShortlisted)
                .totalRejected(totalRejected)
                .totalHired(totalHired)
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

    private ApplicationResponse toApplicationResponse(Application application) {
        return ApplicationResponse.builder()
                .id(application.getId())
                .job(toJobResponse(application.getJob()))
                .coverLetter(application.getCoverLetter())
                .status(application.getStatus() != null ? application.getStatus().name() : null)
                .rejectionReason(application.getRejectionReason())
                .appliedAt(application.getAppliedAt())
                .updatedAt(application.getUpdatedAt())
                .build();
    }
}