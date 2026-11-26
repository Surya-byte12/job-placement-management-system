package com.jobplacement.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class StudentSkillRequest {
    @NotNull(message = "Skill ID is required")
    private Long skillId;

    @NotNull(message = "Proficiency is required")
    private String proficiency; // BEGINNER, INTERMEDIATE, ADVANCED, EXPERT
}