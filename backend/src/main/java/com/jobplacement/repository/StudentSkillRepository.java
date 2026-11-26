package com.jobplacement.repository;

import com.jobplacement.entity.StudentSkill;
import com.jobplacement.entity.StudentProfile;
import com.jobplacement.entity.Skill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentSkillRepository extends JpaRepository<StudentSkill, Long> {
    List<StudentSkill> findByStudentProfileId(Long studentProfileId);
    void deleteByStudentProfileIdAndSkillId(Long studentProfileId, Long skillId);
    List<StudentSkill> findByStudentProfileIdAndSkillIdIn(Long studentProfileId, List<Long> skillIds);
}