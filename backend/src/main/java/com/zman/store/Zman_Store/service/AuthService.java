package com.zman.store.Zman_Store.service;

import com.zman.store.Zman_Store.dto.LoginDTO;
import com.zman.store.Zman_Store.dto.RegisterDto;
import com.zman.store.Zman_Store.entity.User;
import com.zman.store.Zman_Store.repository.UserRepository;
import com.zman.store.Zman_Store.security.JwtProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtProvider jwtProvider;

    /**
     * Inscription
     */
    public String register(RegisterDto dto) {
        if (userRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        User user = User.builder()
                .fullname(dto.getFullname())
                .email(dto.getEmail())
                .phone(dto.getPhone())
                .password(passwordEncoder.encode(dto.getPassword()))
                .role("user")
                .build();

        userRepository.save(user);

        return jwtProvider.generateToken(user);
    }

    /**
     * Connexion
     */
    public String login(LoginDTO dto) {
        User user = userRepository.findByEmail(dto.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(dto.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        return jwtProvider.generateToken(user);
    }
}