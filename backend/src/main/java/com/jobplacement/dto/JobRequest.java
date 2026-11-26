package com.jobplacement.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Pattern;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class JobRequest {
    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Location is required")
    private String location;

    private String workType;

    @NotBlank(message = "Description is required")
    private String description;

    @NotNull(message = "Min salary is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "Min salary must be positive")
    private BigDecimal minSalary;

    @NotNull(message = "Max salary is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "Max salary must be positive")
    private BigDecimal maxSalary;

    private String currency = "USD";

    private Boolean isActive;

    private String responsibilities;
    private String requirements;

    @NotNull(message = "Job type is required")
    @Pattern(regexp = "FULL_TIME|PART_TIME|CONTRACT|INTERNSHIP|REMOTE",
            message = "Job type is invalid")
    private String jobType;

    @AssertTrue(message = "Maximum salary must be greater than or equal to minimum salary")
    public boolean isSalaryRangeValid() {
        return minSalary == null || maxSalary == null || maxSalary.compareTo(minSalary) >= 0;
    }
}