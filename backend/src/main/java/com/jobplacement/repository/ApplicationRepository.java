package com.jobplacement.repository;

import com.jobplacement.entity.Application;
import com.jobplacement.entity.StudentProfile;
import com.jobplacement.entity.Job;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    Optional<Application> findByStudentProfileIdAndJobId(Long studentProfileId, Long jobId);

    List<Application> findByStudentProfileId(Long studentProfileId);

    List<Application> findByJobId(Long jobId);

    Page<Application> findByStudentProfile(StudentProfile studentProfile, Pageable pageable);

    Page<Application> findByJob(Job job, Pageable pageable);

    Page<Application> findByStatusAndJobId(Application.ApplicationStatus status, Long jobId, Pageable pageable);
}