package com.jobplacement.dto;

import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
public class JobResponse {
    private Long id;
    private String title;
    private String location;
    private String workType;
    private String description;
    private BigDecimal minSalary;
    private BigDecimal maxSalary;
    private String currency;
    private String responsibilities;
    private String requirements;
    private Boolean isActive;
    private String jobType;
    private CompanyResponse company;
    private LocalDateTime createdAt;
}