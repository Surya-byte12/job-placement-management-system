package com.jobplacement.controller;

import com.jobplacement.dto.*;
import com.jobplacement.security.AuthenticatedUserService;
import com.jobplacement.service.StudentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
@PreAuthorize("hasRole('STUDENT')")
public class StudentController {

    private final StudentService studentService;
    private final AuthenticatedUserService authenticatedUserService;

    private Long getCurrentUserId() {
        return authenticatedUserService.getCurrentUserId();
    }

    @GetMapping("/profile")
    public ResponseEntity<StudentProfileResponse> getMyProfile() {
        return ResponseEntity.ok(studentService.getMyProfile(getCurrentUserId()));
    }

    @PutMapping("/profile")
    public ResponseEntity<StudentProfileResponse> updateMyProfile(@Valid @RequestBody StudentProfileRequest request) {
        return ResponseEntity.ok(studentService.updateMyProfile(getCurrentUserId(), request));
    }

    @PostMapping("/education")
    public ResponseEntity<EducationResponse> addEducation(@Valid @RequestBody EducationRequest request) {
        return ResponseEntity.ok(studentService.addEducation(getCurrentUserId(), request));
    }

    @PutMapping("/education/{educationId}")
    public ResponseEntity<EducationResponse> updateEducation(@PathVariable Long educationId, @Valid @RequestBody EducationRequest request) {
        return ResponseEntity.ok(studentService.updateEducation(getCurrentUserId(), educationId, request));
    }

    @DeleteMapping("/education/{educationId}")
    public ResponseEntity<Void> deleteEducation(@PathVariable Long educationId) {
        studentService.deleteEducation(getCurrentUserId(), educationId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/skills")
    public ResponseEntity<List<SkillResponse>> getAllSkills() {
        return ResponseEntity.ok(studentService.getAllSkills());
    }

    @PostMapping("/skills")
    public ResponseEntity<StudentSkillResponse> addSkill(@Valid @RequestBody StudentSkillRequest request) {
        return ResponseEntity.ok(studentService.addSkill(getCurrentUserId(), request));
    }

    @DeleteMapping("/skills/{skillId}")
    public ResponseEntity<Void> deleteSkill(@PathVariable Long skillId) {
        studentService.deleteSkill(getCurrentUserId(), skillId);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/resume")
    public ResponseEntity<String> uploadResume(@RequestParam String resumeUrl) {
        return ResponseEntity.ok(studentService.uploadResume(getCurrentUserId(), resumeUrl));
    }

    @GetMapping("/jobs")
    public ResponseEntity<PageResponse<JobResponse>> browseJobs(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String jobType,
            @RequestParam(required = false) Double minSalary,
            @RequestParam(required = false) Double maxSalary,
            Pageable pageable) {
        return ResponseEntity.ok(PageResponse.from(studentService.browseJobs(getCurrentUserId(), title, location, jobType, minSalary, maxSalary, pageable)));
    }

    @GetMapping("/jobs/saved")
    public ResponseEntity<PageResponse<JobResponse>> getSavedJobs(Pageable pageable) {
        return ResponseEntity.ok(PageResponse.from(studentService.getSavedJobs(getCurrentUserId(), pageable)));
    }

    @PostMapping("/jobs/{jobId}/save")
    public ResponseEntity<JobResponse> saveJob(@PathVariable Long jobId) {
        return ResponseEntity.ok(studentService.saveJob(getCurrentUserId(), jobId));
    }

    @DeleteMapping("/jobs/{jobId}/save")
    public ResponseEntity<Void> unsaveJob(@PathVariable Long jobId) {
        studentService.unsaveJob(getCurrentUserId(), jobId);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/jobs/{jobId}/apply")
    public ResponseEntity<ApplicationResponse> applyForJob(@PathVariable Long jobId, @Valid @RequestBody ApplicationRequest request) {
        return ResponseEntity.ok(studentService.applyForJob(getCurrentUserId(), jobId, request));
    }

    @GetMapping("/applications")
    public ResponseEntity<PageResponse<ApplicationResponse>> getMyApplications(Pageable pageable) {
        return ResponseEntity.ok(PageResponse.from(studentService.getMyApplications(getCurrentUserId(), pageable)));
    }

    @PutMapping("/applications/{applicationId}/withdraw")
    public ResponseEntity<ApplicationResponse> withdrawApplication(@PathVariable Long applicationId) {
        return ResponseEntity.ok(studentService.withdrawApplication(getCurrentUserId(), applicationId));
    }
}