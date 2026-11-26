package com.jobplacement.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class StudentSkillResponse {
    private Long id;
    private SkillResponse skill;
    private String proficiency;
    private LocalDateTime createdAt;
}