package com.jobplacement.dto;

import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class StudentProfileResponse {
    private Long id;
    private String title;
    private String summary;
    private BigDecimal expectedSalary;
    private String resumeUrl;
    private String experienceLevel;
    private UserResponse user;
    private List<EducationResponse> educations;
    private List<StudentSkillResponse> skills;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}