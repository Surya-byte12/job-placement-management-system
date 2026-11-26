package com.jobplacement.service.impl;

import com.jobplacement.entity.StudentProfile;
import com.jobplacement.exception.ApiException;
import com.jobplacement.mapper.UserMapper;
import com.jobplacement.repository.ApplicationRepository;
import com.jobplacement.repository.BookmarkRepository;
import com.jobplacement.repository.EducationRepository;
import com.jobplacement.repository.JobRepository;
import com.jobplacement.repository.SkillRepository;
import com.jobplacement.repository.StudentProfileRepository;
import com.jobplacement.repository.StudentSkillRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StudentServiceImplTest {

    @Mock
    private StudentProfileRepository studentProfileRepository;
    @Mock
    private EducationRepository educationRepository;
    @Mock
    private SkillRepository skillRepository;
    @Mock
    private StudentSkillRepository studentSkillRepository;
    @Mock
    private JobRepository jobRepository;
    @Mock
    private BookmarkRepository bookmarkRepository;
    @Mock
    private ApplicationRepository applicationRepository;
    @Mock
    private UserMapper userMapper;

    @InjectMocks
    private StudentServiceImpl studentService;

    @Test
    void cannotDeleteEducationOwnedByAnotherStudent() {
        StudentProfile profile = org.mockito.Mockito.mock(StudentProfile.class);
        when(studentProfileRepository.findByUserId(7L)).thenReturn(Optional.of(profile));
        when(profile.getId()).thenReturn(17L);
        when(educationRepository.existsByIdAndStudentProfileId(44L, 17L)).thenReturn(false);

        ApiException exception = assertThrows(
                ApiException.class,
                () -> studentService.deleteEducation(7L, 44L));

        assertEquals(HttpStatus.NOT_FOUND, exception.getStatus());
        verify(educationRepository, never()).deleteByIdAndStudentProfileId(44L, 17L);
    }

    @Test
    void deletesSkillUsingStudentProfileIdRatherThanUserId() {
        StudentProfile profile = org.mockito.Mockito.mock(StudentProfile.class);
        when(studentProfileRepository.findByUserId(7L)).thenReturn(Optional.of(profile));
        when(profile.getId()).thenReturn(17L);

        studentService.deleteSkill(7L, 9L);

        verify(studentSkillRepository).deleteByStudentProfileIdAndSkillId(17L, 9L);
    }
}
