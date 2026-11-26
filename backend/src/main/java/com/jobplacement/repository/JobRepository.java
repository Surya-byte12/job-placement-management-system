package com.jobplacement.repository;

import com.jobplacement.entity.Company;
import com.jobplacement.entity.Job;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<Job, Long> {
    Page<Job> findByIsActiveTrue(Pageable pageable);

    Page<Job> findByCompanyAndIsActiveTrue(Company company, Pageable pageable);
    Page<Job> findByCompany(Company company, Pageable pageable);

    @Query("SELECT j FROM Job j WHERE j.isActive = true AND " +
           "(:title IS NULL OR j.title LIKE %:title%) AND " +
           "(:location IS NULL OR j.location LIKE %:location%) AND " +
           "(:minSalary IS NULL OR j.maxSalary >= :minSalary) AND " +
           "(:maxSalary IS NULL OR j.minSalary <= :maxSalary) AND " +
           "(:jobType IS NULL OR j.jobType = :jobType)")
    Page<Job> searchJobs(@Param("title") String title,
                          @Param("location") String location,
                          @Param("minSalary") BigDecimal minSalary,
                          @Param("maxSalary") BigDecimal maxSalary,
                          @Param("jobType") Job.JobType jobType,
                          Pageable pageable);

    List<Job> findByCompanyIdAndIsActiveTrue(Long companyId);
    long countByIsActiveTrue();
}