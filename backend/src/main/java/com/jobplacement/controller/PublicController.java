package com.jobplacement.controller;

import com.jobplacement.dto.JobResponse;
import com.jobplacement.dto.PageResponse;
import com.jobplacement.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
public class PublicController {

    private final StudentService studentService;

    @GetMapping("/jobs")
    public ResponseEntity<PageResponse<JobResponse>> browseJobs(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String jobType,
            @RequestParam(required = false) Double minSalary,
            @RequestParam(required = false) Double maxSalary,
            Pageable pageable) {
        return ResponseEntity.ok(PageResponse.from(studentService.browseJobs(null, title, location, jobType, minSalary, maxSalary, pageable)));
    }

    @GetMapping("/jobs/{jobId}")
    public ResponseEntity<JobResponse> getJobDetails(@PathVariable Long jobId) {
        return ResponseEntity.ok(studentService.getJobDetails(jobId));
    }
}