package com.jobplacement.repository;

import com.jobplacement.entity.Bookmark;
import com.jobplacement.entity.StudentProfile;
import com.jobplacement.entity.Job;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BookmarkRepository extends JpaRepository<Bookmark, Long> {
    Optional<Bookmark> findByStudentProfileIdAndJobId(Long studentProfileId, Long jobId);

    List<Bookmark> findByStudentProfileId(Long studentProfileId);

    Page<Bookmark> findByStudentProfile(StudentProfile studentProfile, Pageable pageable);

    void deleteByStudentProfileIdAndJobId(Long studentProfileId, Long jobId);
}