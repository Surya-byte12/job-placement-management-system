package com.jobplacement.service.impl;

import com.jobplacement.dto.AuthResponse;
import com.jobplacement.dto.LoginRequest;
import com.jobplacement.dto.UserResponse;
import com.jobplacement.dto.RegisterRecruiterRequest;
import com.jobplacement.dto.RegisterStudentRequest;
import com.jobplacement.entity.Company;
import com.jobplacement.entity.RecruiterProfile;
import com.jobplacement.entity.StudentProfile;
import com.jobplacement.entity.User;
import com.jobplacement.exception.ApiException;
import com.jobplacement.mapper.UserMapper;
import com.jobplacement.repository.CompanyRepository;
import com.jobplacement.repository.RecruiterProfileRepository;
import com.jobplacement.repository.StudentProfileRepository;
import com.jobplacement.repository.UserRepository;
import com.jobplacement.security.JwtService;
import com.jobplacement.service.AuthService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final StudentProfileRepository studentProfileRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;
    private final CompanyRepository companyRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    @Override
    @Transactional
    public AuthResponse registerStudent(RegisterStudentRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw ApiException.conflict("Email already exists");
        }

        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .role(User.Role.STUDENT)
                .enabled(true)
                .build();

        user = userRepository.save(user);

        StudentProfile profile = StudentProfile.builder()
                .user(user)
                .expectedSalary(java.math.BigDecimal.ZERO)
                .build();
        studentProfileRepository.save(profile);

        String token = jwtService.generateToken(user.getEmail());
        log.info("Student registered successfully: {}", user.getEmail());

        return AuthResponse.builder()
                .token(token)
                .email(user.getEmail())
                .role(user.getRole().name())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .build();
    }

    @Override
    @Transactional
    public AuthResponse registerRecruiter(RegisterRecruiterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw ApiException.conflict("Email already exists");
        }
        if (companyRepository.existsByEmail(request.getCompanyEmail())) {
            throw ApiException.conflict("Company email already exists");
        }

        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .role(User.Role.RECRUITER)
                .enabled(true)
                .build();

        user = userRepository.save(user);

        Company company = Company.builder()
                .name(request.getCompanyName())
                .email(request.getCompanyEmail())
                .phone(request.getCompanyPhone())
                .website(request.getCompanyWebsite())
                .location(request.getCompanyLocation())
                .description(request.getCompanyDescription())
                .verified(false)
                .build();
        company = companyRepository.save(company);

        RecruiterProfile profile = RecruiterProfile.builder()
                .user(user)
                .company(company)
                .build();
        recruiterProfileRepository.save(profile);

        String token = jwtService.generateToken(user.getEmail());
        log.info("Recruiter registered successfully: {}", user.getEmail());

        return AuthResponse.builder()
                .token(token)
                .email(user.getEmail())
                .role(user.getRole().name())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponse getCurrentUser(String email) {
        return userRepository.findByEmail(email)
                .map(userMapper::toResponse)
                .orElseThrow(ApiException::forbidden);
    }

    @Override
    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        String token = jwtService.generateToken(request.getEmail());
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        log.info("User logged in successfully: {}", user.getEmail());

        return AuthResponse.builder()
                .token(token)
                .email(user.getEmail())
                .role(user.getRole().name())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .build();
    }
}