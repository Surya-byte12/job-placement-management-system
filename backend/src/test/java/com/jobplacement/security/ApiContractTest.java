package com.jobplacement.security;

import com.jobplacement.dto.JobRequest;
import com.jobplacement.dto.PageResponse;
import com.jobplacement.exception.GlobalExceptionHandler;
import org.junit.jupiter.api.Test;
import org.springframework.core.MethodParameter;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.validation.BeanPropertyBindingResult;
import org.springframework.validation.FieldError;
import org.springframework.validation.ObjectError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import tools.jackson.databind.json.JsonMapper;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class ApiContractTest {
    @Test
    void pageKeepsMetadataAtTopLevel() {
        var page = new PageImpl<>(List.of("job"), PageRequest.of(1, 1), 3);
        var mapper = JsonMapper.builder().build();
        var json = mapper.readTree(mapper.writeValueAsString(PageResponse.from(page)));

        assertThat(json.path("content").get(0).asText()).isEqualTo("job");
        assertThat(json.path("totalElements").asLong()).isEqualTo(3);
        assertThat(json.path("totalPages").asInt()).isEqualTo(3);
        assertThat(json.path("number").asInt()).isEqualTo(1);
        assertThat(json.path("size").asInt()).isEqualTo(1);
        assertThat(json.has("pageable")).isFalse();
    }

    @Test
    void validationReturnsBothFieldAndObjectErrors() throws ReflectiveOperationException {
        var request = new JobRequest();
        var errors = new BeanPropertyBindingResult(request, "jobRequest");
        errors.addError(new FieldError("jobRequest", "title", "Title is required"));
        errors.addError(new ObjectError("jobRequest", "Invalid salary range"));
        var parameter = new MethodParameter(getClass().getDeclaredMethod("accept", JobRequest.class), 0);

        var response = new GlobalExceptionHandler().handleValidationExceptions(
                new MethodArgumentNotValidException(parameter, errors));

        assertThat(response.getStatusCode().value()).isEqualTo(400);
        assertThat(response.getBody()).containsEntry("title", "Title is required")
                .containsEntry("error", "Invalid salary range");
    }

    private void accept(JobRequest request) {
    }
}
