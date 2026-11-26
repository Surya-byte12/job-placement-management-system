package com.jobplacement.service.impl;

import com.jobplacement.dto.*;
import com.jobplacement.entity.*;
import com.jobplacement.exception.ApiException;
import com.jobplacement.mapper.UserMapper;
import com.jobplacement.repository.*;
import com.jobplacement.service.StudentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.core.PropertyPath;
import org.springframework.data.core.PropertyReferenceException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Locale;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class StudentServiceImpl implements StudentService {

    private final StudentProfileRepository studentProfileRepository;
    private final EducationRepository educationRepository;
    private final SkillRepository skillRepository;
    private final StudentSkillRepository studentSkillRepository;
    private final JobRepository jobRepository;
    private final BookmarkRepository bookmarkRepository;
    private final ApplicationRepository applicationRepository;
    private final UserMapper userMapper;

    private StudentProfile getStudentProfileByUserId(Long userId) {
        return studentProfileRepository.findByUserId(userId)
                .orElseThrow(() -> ApiException.notFound("Student profile not found"));
    }

    @Override
    @Transactional(readOnly = true)
    public StudentProfileResponse getMyProfile(Long userId) {
        StudentProfile profile = getStudentProfileByUserId(userId);
        return toResponse(profile);
    }

    @Override
    @Transactional
    public StudentProfileResponse updateMyProfile(Long userId, StudentProfileRequest request) {
        StudentProfile profile = getStudentProfileByUserId(userId);
        profile.setTitle(request.getTitle());
        profile.setSummary(request.getSummary());
        profile.setExpectedSalary(request.getExpectedSalary());
        profile.setExperienceLevel(request.getExperienceLevel());
        profile = studentProfileRepository.save(profile);
        return toResponse(profile);
    }

    @Override
    @Transactional
    public EducationResponse addEducation(Long userId, EducationRequest request) {
        StudentProfile profile = getStudentProfileByUserId(userId);
        Education education = Education.builder()
                .studentProfile(profile)
                .institution(request.getInstitution())
                .degree(request.getDegree())
                .fieldOfStudy(request.getFieldOfStudy())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .gpa(request.getGpa() != null ? BigDecimal.valueOf(request.getGpa()) : null)
                .build();
        education = educationRepository.save(education);
        return toEducationResponse(education);
    }

    @Override
    @Transactional
    public EducationResponse updateEducation(Long userId, Long educationId, EducationRequest request) {
        StudentProfile profile = getStudentProfileByUserId(userId);
        Education education = educationRepository.findByIdAndStudentProfileId(educationId, profile.getId())
                .orElseThrow(() -> ApiException.notFound("Education not found"));
        education.setInstitution(request.getInstitution());
        education.setDegree(request.getDegree());
        education.setFieldOfStudy(request.getFieldOfStudy());
        education.setStartDate(request.getStartDate());
        education.setEndDate(request.getEndDate());
        education.setGpa(request.getGpa() != null ? BigDecimal.valueOf(request.getGpa()) : null);
        education = educationRepository.save(education);
        return toEducationResponse(education);
    }

    @Override
    @Transactional
    public void deleteEducation(Long userId, Long educationId) {
        StudentProfile profile = getStudentProfileByUserId(userId);
        if (!educationRepository.existsByIdAndStudentProfileId(educationId, profile.getId())) {
            throw ApiException.notFound("Education not found");
        }
        educationRepository.deleteByIdAndStudentProfileId(educationId, profile.getId());
    }

    @Override
    @Transactional(readOnly = true)
    public List<SkillResponse> getAllSkills() {
        return skillRepository.findAll().stream().map(this::toSkillResponse).toList();
    }

    @Override
    @Transactional
    public StudentSkillResponse addSkill(Long userId, StudentSkillRequest request) {
        StudentProfile profile = getStudentProfileByUserId(userId);
        Skill skill = skillRepository.findById(request.getSkillId())
                .orElseThrow(() -> ApiException.notFound("Skill not found"));

        StudentSkill studentSkill = StudentSkill.builder()
                .studentProfile(profile)
                .skill(skill)
                .proficiency(StudentSkill.ProficiencyLevel.valueOf(request.getProficiency()))
                .build();
        studentSkill = studentSkillRepository.save(studentSkill);
        return toStudentSkillResponse(studentSkill);
    }

    @Override
    @Transactional
    public void deleteSkill(Long userId, Long skillId) {
        StudentProfile profile = getStudentProfileByUserId(userId);
        studentSkillRepository.deleteByStudentProfileIdAndSkillId(profile.getId(), skillId);
    }

    @Override
    @Transactional
    public String uploadResume(Long userId, String resumeUrl) {
        StudentProfile profile = getStudentProfileByUserId(userId);
        profile.setResumeUrl(resumeUrl);
        studentProfileRepository.save(profile);
        return resumeUrl;
    }

    @Override
    @Transactional(readOnly = true)
    public Page<JobResponse> browseJobs(Long userId, String title, String location,
                                         String jobType, Double minSalary, Double maxSalary,
                                         Pageable pageable) {
        if ((minSalary != null && !Double.isFinite(minSalary))
                || (maxSalary != null && !Double.isFinite(maxSalary))) {
            throw ApiException.badRequest("Salary filters must be finite numbers");
        }
        try {
            for (var order : pageable.getSort()) {
                PropertyPath.from(order.getProperty(), Job.class);
            }
        } catch (PropertyReferenceException ex) {
            throw ApiException.badRequest("Invalid job sort field");
        }

        BigDecimal minSal = minSalary != null ? BigDecimal.valueOf(minSalary) : null;
        BigDecimal maxSal = maxSalary != null ? BigDecimal.valueOf(maxSalary) : null;

        Job.JobType parsedJobType = null;
        if (jobType != null && !jobType.isBlank()) {
            try {
                parsedJobType = Job.JobType.valueOf(jobType.toUpperCase(Locale.ROOT));
            } catch (IllegalArgumentException e) {
                throw ApiException.badRequest("Invalid job type");
            }
        }
        Page<Job> jobs = jobRepository.searchJobs(title, location, minSal, maxSal,
                parsedJobType, pageable);
        return jobs.map(this::toJobResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public JobResponse getJobDetails(Long jobId) {
        Job job = jobRepository.findById(jobId)
                .filter(Job::isActive)
                .orElseThrow(() -> ApiException.notFound("Job not found"));
        return toJobResponse(job);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<JobResponse> getSavedJobs(Long userId, Pageable pageable) {
        StudentProfile profile = getStudentProfileByUserId(userId);
        Page<Bookmark> bookmarks = bookmarkRepository.findByStudentProfile(profile, pageable);
        return bookmarks.map(b -> toJobResponse(b.getJob()));
    }

    @Override
    @Transactional
    public JobResponse saveJob(Long userId, Long jobId) {
        StudentProfile profile = getStudentProfileByUserId(userId);
        Job job = jobRepository.findById(jobId)
                .filter(Job::isActive)
                .orElseThrow(() -> ApiException.notFound("Job not found"));

        if (bookmarkRepository.findByStudentProfileIdAndJobId(profile.getId(), jobId).isPresent()) {
            throw ApiException.conflict("Job already saved");
        }

        Bookmark bookmark = Bookmark.builder()
                .studentProfile(profile)
                .job(job)
                .build();
        bookmarkRepository.save(bookmark);
        return toJobResponse(job);
    }

    @Override
    @Transactional
    public void unsaveJob(Long userId, Long jobId) {
        StudentProfile profile = getStudentProfileByUserId(userId);
        bookmarkRepository.deleteByStudentProfileIdAndJobId(profile.getId(), jobId);
    }

    @Override
    @Transactional
    public ApplicationResponse applyForJob(Long userId, Long jobId, ApplicationRequest request) {
        StudentProfile profile = getStudentProfileByUserId(userId);
        Job job = jobRepository.findById(jobId)
                .filter(Job::isActive)
                .orElseThrow(() -> ApiException.notFound("Job not found"));

        if (applicationRepository.findByStudentProfileIdAndJobId(profile.getId(), jobId).isPresent()) {
            throw ApiException.conflict("Already applied to this job");
        }

        Application application = Application.builder()
                .studentProfile(profile)
                .job(job)
                .coverLetter(request.getCoverLetter())
                .status(Application.ApplicationStatus.APPLIED)
                .build();
        application = applicationRepository.save(application);
        return toApplicationResponse(application);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ApplicationResponse> getMyApplications(Long userId, Pageable pageable) {
        StudentProfile profile = getStudentProfileByUserId(userId);
        Page<Application> applications = applicationRepository.findByStudentProfile(profile, pageable);
        return applications.map(this::toApplicationResponse);
    }

    @Override
    @Transactional
    public ApplicationResponse withdrawApplication(Long userId, Long applicationId) {
        StudentProfile profile = getStudentProfileByUserId(userId);
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> ApiException.notFound("Application not found"));

        if (!application.getStudentProfile().getId().equals(profile.getId())) {
            throw ApiException.forbidden();
        }
        if (application.getStatus() != Application.ApplicationStatus.APPLIED
                && application.getStatus() != Application.ApplicationStatus.SHORTLISTED) {
            throw ApiException.conflict("Application can no longer be withdrawn");
        }

        application.setStatus(Application.ApplicationStatus.WITHDRAWN);
        application = applicationRepository.save(application);
        return toApplicationResponse(application);
    }

    @Override
    @Transactional(readOnly = true)
    public StudentProfileResponse getStudentProfile(Long studentProfileId) {
        StudentProfile profile = studentProfileRepository.findById(studentProfileId)
                .orElseThrow(() -> ApiException.notFound("Student profile not found"));
        return toResponse(profile);
    }

    // Helper methods for mapping
    private StudentProfileResponse toResponse(StudentProfile profile) {
        List<EducationResponse> educations = educationRepository.findByStudentProfileId(profile.getId())
                .stream().map(this::toEducationResponse).collect(Collectors.toList());
        List<StudentSkillResponse> skills = studentSkillRepository.findByStudentProfileId(profile.getId())
                .stream().map(this::toStudentSkillResponse).collect(Collectors.toList());
        return StudentProfileResponse.builder()
                .id(profile.getId())
                .title(profile.getTitle())
                .summary(profile.getSummary())
                .expectedSalary(profile.getExpectedSalary())
                .resumeUrl(profile.getResumeUrl())
                .experienceLevel(profile.getExperienceLevel())
                .user(userMapper.toResponse(profile.getUser()))
                .educations(educations)
                .skills(skills)
                .createdAt(profile.getCreatedAt())
                .updatedAt(profile.getUpdatedAt())
                .build();
    }

    private EducationResponse toEducationResponse(Education education) {
        return EducationResponse.builder()
                .id(education.getId())
                .institution(education.getInstitution())
                .degree(education.getDegree())
                .fieldOfStudy(education.getFieldOfStudy())
                .startDate(education.getStartDate())
                .endDate(education.getEndDate())
                .gpa(education.getGpa() != null ? education.getGpa().doubleValue() : null)
                .createdAt(education.getCreatedAt())
                .updatedAt(education.getUpdatedAt())
                .build();
    }

    private SkillResponse toSkillResponse(Skill skill) {
        return SkillResponse.builder()
                .id(skill.getId())
                .name(skill.getName())
                .type(skill.getType().name())
                .build();
    }

    private StudentSkillResponse toStudentSkillResponse(StudentSkill studentSkill) {
        return StudentSkillResponse.builder()
                .id(studentSkill.getId())
                .skill(toSkillResponse(studentSkill.getSkill()))
                .proficiency(studentSkill.getProficiency().name())
                .createdAt(studentSkill.getCreatedAt())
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