
package com.example.demo.services;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import com.example.demo.entity.UserInfo;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtService {

    @Value("${jwt.secret}")
    private String SECRET;

    @Value("${jwt.access.expiration}")
    private long accessTokenExpiration;

    @Value("${jwt.refresh.expiration}")
    private long refreshTokenExpiration;

    // Generate Access Token
    public String generateToken(UserInfo user) {

        Map<String, Object> claims = new HashMap<>();

        claims.put("type", "access");
        claims.put("role", user.getRoles());

        return createToken(claims, user.getEmail(),
                accessTokenExpiration);
    }

    // Generate Refresh Token
    public String generateRefreshToken(UserInfo user) {

        Map<String, Object> claims = new HashMap<>();

        claims.put("type", "refresh");
        claims.put("role", user.getRoles());

        return createToken(claims, user.getEmail(),
                refreshTokenExpiration);
    }

    // Create JWT
    private String createToken(
            Map<String, Object> claims,
            String subject,
            long expiration) {

        long now = System.currentTimeMillis();

        return Jwts.builder()
                .setClaims(claims)
                .setSubject(subject)
                .setIssuedAt(new Date(now))
                .setExpiration(new Date(now + expiration))
                .signWith(getSignKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    // Get Signing Key
    private SecretKey getSignKey() {

        byte[] keyBytes = Decoders.BASE64.decode(SECRET);

        return Keys.hmacShaKeyFor(keyBytes);
    }

    // Extract All Claims
    public Claims extractAllClaims(String token) {

        return Jwts.parserBuilder()
                .setSigningKey(getSignKey())
                .setAllowedClockSkewSeconds(60)
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    // Extract Specific Claim
    public <T> T extractClaim(
            String token,
            Function<Claims, T> claimsResolver) {

        Claims claims = extractAllClaims(token);

        return claimsResolver.apply(claims);
    }

    // Extract Username
    public String extractUsername(String token) {

        return extractClaim(token, Claims::getSubject);
    }

    // Validate Access Token
    public boolean validateToken(
            String token,
            UserDetails userDetails) {

        try {

            Claims claims = extractAllClaims(token);

            String username = claims.getSubject();

            String tokenType =
                    claims.get("type", String.class);

            return username.equals(userDetails.getUsername())
                    && "access".equals(tokenType);

        } catch (JwtException | IllegalArgumentException e) {

            return false;
        }
    }

    // Validate Refresh Token
    public boolean validateRefreshToken(String token) {

        try {

            Claims claims = extractAllClaims(token);

            String tokenType =
                    claims.get("type", String.class);

            return "refresh".equals(tokenType);

        } catch (JwtException | IllegalArgumentException e) {

            return false;
        }
    }
}
