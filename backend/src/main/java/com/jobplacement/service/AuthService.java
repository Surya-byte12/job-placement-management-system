package com.jobplacement.service;

import com.jobplacement.dto.AuthResponse;
import com.jobplacement.dto.UserResponse;
import com.jobplacement.dto.LoginRequest;
import com.jobplacement.dto.RegisterStudentRequest;
import com.jobplacement.dto.RegisterRecruiterRequest;

public interface AuthService {
    AuthResponse registerStudent(RegisterStudentRequest request);
    AuthResponse registerRecruiter(RegisterRecruiterRequest request);
    AuthResponse login(LoginRequest request);
    UserResponse getCurrentUser(String email);
}