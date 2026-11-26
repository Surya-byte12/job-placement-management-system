package com.jobplacement.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class ServerStatusController {

    @GetMapping("/")
    public Map<String, String> status() {
        return Map.of("service", "job-placement-backend", "status", "UP");
    }
}
