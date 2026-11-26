package com.jobplacement.service;

import com.jobplacement.dto.*;
import com.jobplacement.entity.StudentSkill;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface StudentService {
    StudentProfileResponse getMyProfile(Long userId);
    StudentProfileResponse updateMyProfile(Long userId, StudentProfileRequest request);
    EducationResponse addEducation(Long userId, EducationRequest request);
    EducationResponse updateEducation(Long userId, Long educationId, EducationRequest request);
    void deleteEducation(Long userId, Long educationId);
    List<SkillResponse> getAllSkills();
    StudentSkillResponse addSkill(Long userId, StudentSkillRequest request);
    void deleteSkill(Long userId, Long skillId);
    String uploadResume(Long userId, String resumeUrl);
    Page<JobResponse> browseJobs(Long userId, String title, String location,
                                  String jobType, Double minSalary, Double maxSalary,
                                  Pageable pageable);
    JobResponse getJobDetails(Long jobId);
    Page<JobResponse> getSavedJobs(Long userId, Pageable pageable);
    JobResponse saveJob(Long userId, Long jobId);
    void unsaveJob(Long userId, Long jobId);
    ApplicationResponse applyForJob(Long userId, Long jobId, ApplicationRequest request);
    Page<ApplicationResponse> getMyApplications(Long userId, Pageable pageable);
    ApplicationResponse withdrawApplication(Long userId, Long applicationId);
    StudentProfileResponse getStudentProfile(Long studentProfileId);
}