package com.jobplacement.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class SkillRequest {
    @NotBlank(message = "Skill name is required")
    private String name;

    @NotBlank(message = "Skill type is required")
    private String type; // TECHNICAL or SOFT
}