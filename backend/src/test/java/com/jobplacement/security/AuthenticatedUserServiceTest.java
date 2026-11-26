package com.jobplacement.security;

import com.jobplacement.entity.User;
import com.jobplacement.repository.UserRepository;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class AuthenticatedUserServiceTest {

    private final UserRepository userRepository = mock(UserRepository.class);
    private final AuthenticatedUserService authenticatedUserService =
            new AuthenticatedUserService(userRepository);

    @AfterEach
    void clearSecurityContext() {
        SecurityContextHolder.clearContext();
    }

    @Test
    void resolvesIdFromAuthenticatedEmail() {
        User user = mock(User.class);
        when(userRepository.findByEmail("student@example.test")).thenReturn(Optional.of(user));
        when(user.getId()).thenReturn(23L);
        SecurityContextHolder.getContext().setAuthentication(
                new UsernamePasswordAuthenticationToken(
                        "student@example.test", null, List.of()));

        assertEquals(23L, authenticatedUserService.getCurrentUserId());
    }

    @Test
    void rejectsRequestsWithoutAnAuthenticatedPrincipal() {
        assertThrows(AccessDeniedException.class, authenticatedUserService::getCurrentUserId);
    }
}
