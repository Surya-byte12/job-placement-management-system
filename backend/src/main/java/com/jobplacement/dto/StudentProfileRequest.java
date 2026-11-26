package com.jobplacement.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class StudentProfileRequest {
    private String title;
    private String summary;
    @NotNull(message = "Expected salary is required")
    @DecimalMin(value = "0.0", message = "Expected salary must not be negative")
    private BigDecimal expectedSalary;
    private String experienceLevel;
}