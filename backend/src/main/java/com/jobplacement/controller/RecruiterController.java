package com.jobplacement.controller;

import com.jobplacement.dto.*;
import com.jobplacement.security.AuthenticatedUserService;
import com.jobplacement.service.RecruiterService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/recruiter")
@RequiredArgsConstructor
@PreAuthorize("hasRole('RECRUITER')")
public class RecruiterController {

    private final RecruiterService recruiterService;
    private final AuthenticatedUserService authenticatedUserService;

    private Long getCurrentUserId() {
        return authenticatedUserService.getCurrentUserId();
    }

    @GetMapping("/profile")
    public ResponseEntity<RecruiterProfileResponse> getMyProfile() {
        return ResponseEntity.ok(recruiterService.getMyProfile(getCurrentUserId()));
    }

    @GetMapping("/company")
    public ResponseEntity<CompanyResponse> getMyCompany() {
        return ResponseEntity.ok(recruiterService.getMyCompany(getCurrentUserId()));
    }

    @PutMapping("/company")
    public ResponseEntity<CompanyResponse> updateMyCompany(@Valid @RequestBody CompanyRequest request) {
        return ResponseEntity.ok(recruiterService.updateMyCompany(getCurrentUserId(), request));
    }

    @PostMapping("/jobs")
    public ResponseEntity<JobResponse> createJob(@Valid @RequestBody JobRequest request) {
        return ResponseEntity.ok(recruiterService.createJob(getCurrentUserId(), request));
    }

    @GetMapping("/jobs")
    public ResponseEntity<PageResponse<JobResponse>> getMyJobs(Pageable pageable) {
        return ResponseEntity.ok(PageResponse.from(recruiterService.getMyJobs(getCurrentUserId(), pageable)));
    }

    @PutMapping("/jobs/{jobId}")
    public ResponseEntity<JobResponse> updateJob(@PathVariable Long jobId, @Valid @RequestBody JobRequest request) {
        return ResponseEntity.ok(recruiterService.updateJob(getCurrentUserId(), jobId, request));
    }

    @DeleteMapping("/jobs/{jobId}")
    public ResponseEntity<Void> deleteJob(@PathVariable Long jobId) {
        recruiterService.deleteJob(getCurrentUserId(), jobId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/jobs/{jobId}/applications")
    public ResponseEntity<PageResponse<ApplicationResponse>> getApplicationsForJob(
            @PathVariable Long jobId, Pageable pageable) {
        return ResponseEntity.ok(PageResponse.from(recruiterService.getApplicationsForJob(getCurrentUserId(), jobId, pageable)));
    }

    @PutMapping("/applications/{applicationId}/status")
    public ResponseEntity<ApplicationResponse> updateApplicationStatus(
            @PathVariable Long applicationId,
            @RequestParam String status,
            @RequestParam(required = false) String rejectionReason) {
        return ResponseEntity.ok(recruiterService.updateApplicationStatus(getCurrentUserId(), applicationId, status, rejectionReason));
    }

    @GetMapping("/stats")
    public ResponseEntity<RecruiterStatsResponse> getStats() {
        return ResponseEntity.ok(recruiterService.getStats(getCurrentUserId()));
    }
}