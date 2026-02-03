package com.plagiarism.backend.service;

import com.plagiarism.backend.dto.AuthenticationRequest;
import com.plagiarism.backend.dto.AuthenticationResponse;
import com.plagiarism.backend.dto.RegisterRequest;
import com.plagiarism.backend.entity.User;
import com.plagiarism.backend.repository.UserRepository;
import com.plagiarism.backend.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthenticationService {
        private final UserRepository repository;
        private final PasswordEncoder passwordEncoder;
        private final JwtService jwtService;
        private final AuthenticationManager authenticationManager;

        public AuthenticationResponse register(RegisterRequest request) {
                if (repository.findByEmail(request.getEmail()).isPresent()) {
                        throw new IllegalArgumentException("Email already taken");
                }

                var user = User.builder()
                                .name(request.getName())
                                .email(request.getEmail())
                                .password(passwordEncoder.encode(request.getPassword()))
                                .role(request.getRole())
                                .build();
                repository.save(user);
                var jwtToken = jwtService.generateToken(createSpringUser(user));
                return AuthenticationResponse.builder()
                                .token(jwtToken)
                                .role(user.getRole())
                                .name(user.getName())
                                .build();
        }

        public AuthenticationResponse authenticate(AuthenticationRequest request) {
                authenticationManager.authenticate(
                                new UsernamePasswordAuthenticationToken(
                                                request.getEmail(),
                                                request.getPassword()));
                var user = repository.findByEmail(request.getEmail())
                                .orElseThrow();
                var jwtToken = jwtService.generateToken(createSpringUser(user));
                return AuthenticationResponse.builder()
                                .token(jwtToken)
                                .role(user.getRole())
                                .name(user.getName())
                                .build();
        }

        // Helper to convert our User entity to Spring Security UserDetails
        private org.springframework.security.core.userdetails.UserDetails createSpringUser(User user) {
                return org.springframework.security.core.userdetails.User.builder()
                                .username(user.getEmail())
                                .password(user.getPassword())
                                .roles(user.getRole().name())
                                .build();
        }
}
