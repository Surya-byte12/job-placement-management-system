package com.jobplacement.repository;

import com.jobplacement.entity.Education;
import com.jobplacement.entity.StudentProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EducationRepository extends JpaRepository<Education, Long> {
    List<Education> findByStudentProfileId(Long studentProfileId);
    Optional<Education> findByIdAndStudentProfileId(Long educationId, Long studentProfileId);
    boolean existsByIdAndStudentProfileId(Long educationId, Long studentProfileId);
    void deleteByIdAndStudentProfileId(Long educationId, Long studentProfileId);
}