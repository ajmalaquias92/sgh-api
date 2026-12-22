package com.adrotech.sgh.auth.service;

import java.time.Instant;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.adrotech.sgh.auth.domain.RevokedToken;
import com.adrotech.sgh.auth.domain.User;
import com.adrotech.sgh.auth.repository.RevokedTokenRepository;
import com.adrotech.sgh.auth.repository.UserRepository;
import com.adrotech.sgh.auth.web.dto.AuthResponse;
import com.adrotech.sgh.auth.web.dto.LoginRequest;
import com.adrotech.sgh.auth.web.dto.RegisterRequest;
import com.adrotech.sgh.shared.exception.AlreadyExistsException;
import com.adrotech.sgh.shared.exception.InvalidInfoException;
import com.adrotech.sgh.shared.security.JwtService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository repository;
    private final PasswordEncoder encoder;
    private final JwtService service;
    private final AuthenticationManager authentication;
    private final RevokedTokenRepository revokedTokenRepository;

    public AuthResponse register(RegisterRequest request) {
        String username = request.username().trim().toLowerCase();
        String email = request.email().trim().toLowerCase();

        if (repository.existsByUsername(username)) {
            throw new AlreadyExistsException("Já existe um usuário com esse nome registado.");
        }

        if (repository.existsByEmail(email)) {
            throw new AlreadyExistsException("Já existe um usuário com esse email registado.");
        }

        if (request.role() == null) {
            throw new InvalidInfoException("O perfil do utilizador deve ser informado.");
        }

        User user = new User(
                request.name(),
                username,
                email,
                encoder.encode(request.password()),
                request.role());

        repository.save(user);

        String token = service.generateToken(user);
        return AuthResponse.of(token, user);
    }

    public AuthResponse login(LoginRequest request) {
        User user = repository.findByUsername(request.username())
                .orElseThrow(() -> new InvalidInfoException("Usuário incorrecto", "username"));

        if (!encoder.matches(request.password(), user.getPassword())) {
            throw new InvalidInfoException("Senha incorrecta", "password");
        }

        var auth = authentication.authenticate(
                new UsernamePasswordAuthenticationToken(request.username(), request.password()));

        User authenticatedUser = (User) auth.getPrincipal();
        String token = service.generateToken(authenticatedUser);

        return AuthResponse.of(token, authenticatedUser);
    }

    public void logout(String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            try {
                if (!revokedTokenRepository.existsByToken(token)) {
                    Instant expiration = service.extractExpiration(token).toInstant();
                    revokedTokenRepository.save(new RevokedToken(token, expiration));
                }
            } catch (io.jsonwebtoken.ExpiredJwtException e) {
            }
        }
        SecurityContextHolder.clearContext();
    }
}
