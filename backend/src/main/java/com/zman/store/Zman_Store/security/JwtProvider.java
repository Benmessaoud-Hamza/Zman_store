package com.zman.store.Zman_Store.security;

import com.zman.store.Zman_Store.entity.User;
import io.jsonwebtoken.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.util.Date;
import java.util.UUID;

@Component
public class JwtProvider {

    @Value("${jwt.secret:secret123}")
    private String jwtSecret;

    @Value("${jwt.expiration-ms:86400000}") // 1 jour
    private long jwtExpirationMs;

    public String generateToken(User user) {
        return Jwts.builder()
                .setSubject(user.getId().toString()) // ✅ UNIQUEMENT l'UUID
                .claim("role", user.getRole())
                .claim("fullname", user.getFullname())
                .claim("email", user.getEmail())
                .claim("phone", user.getPhone())
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + jwtExpirationMs))
                .signWith(SignatureAlgorithm.HS256, jwtSecret)
                .compact();
    }

    public UUID getUserIdFromToken(String token) {
        Claims claims = Jwts.parser()
                .setSigningKey(jwtSecret)
                .parseClaimsJws(token)
                .getBody();

        String userIdStr = claims.getSubject();
        System.out.println("JWT Subject: " + userIdStr); // doit être l'UUID seul

        return UUID.fromString(userIdStr);
    }

    public boolean validateToken(String token) {
        try {
            Jwts.parser().setSigningKey(jwtSecret).parseClaimsJws(token);
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }
}
