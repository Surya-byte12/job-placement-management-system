package com.jobplacement.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class RecruiterProfileResponse {
    private Long id;
    private String title;
    private String bio;
    private String website;
    private String linkedin;
    private UserResponse user;
    private CompanyResponse company;
}