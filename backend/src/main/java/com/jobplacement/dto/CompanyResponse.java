package com.jobplacement.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class CompanyResponse {
    private Long id;
    private String name;
    private String logoUrl;
    private String email;
    private String phone;
    private String website;
    private String location;
    private String description;
    private Boolean verified;
    private LocalDateTime createdAt;
}