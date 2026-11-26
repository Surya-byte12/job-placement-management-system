package com.jobplacement.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CompanyRequest {
    @NotBlank(message = "Company name is required")
    private String name;

    private String logoUrl;

    @NotBlank(message = "Company email is required")
    @Email(message = "Company email should be valid")
    private String email;

    private String phone;
    private String website;
    private String location;
    private String description;
}