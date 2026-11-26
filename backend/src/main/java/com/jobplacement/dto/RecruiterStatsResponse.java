package com.jobplacement.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class RecruiterStatsResponse {
    private Long totalJobsPosted;
    private Long totalApplicationsReceived;
    private Long totalShortlisted;
    private Long totalRejected;
    private Long totalHired;
}