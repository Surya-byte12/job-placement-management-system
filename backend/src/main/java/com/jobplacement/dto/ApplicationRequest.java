package com.jobplacement.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class ApplicationRequest {
    @NotBlank(message = "Cover letter is required")
    @Size(max = 1000, message = "Cover letter must be at most 1000 characters")
    private String coverLetter;
}