package com.jobplacement.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AdminStatsResponse {
    private Long totalUsers;
    private Long totalStudents;
    private Long totalRecruiters;
    private Long totalAdmins;
    private Long totalCompanies;
    private Long totalJobs;
    private Long totalApplications;
    private Long activeJobs;
}