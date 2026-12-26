
package com.example.demo.services;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Service
public class EmailService {

    private static final String BREVO_URL =
            "https://api.brevo.com/v3/smtp/email";

    private final RestClient restClient;
    private final String apiKey;
    private final String senderEmail;
    private final String senderName;

    public EmailService(
            @Value("${BREVO_API_KEY:}") String apiKey,
            @Value("${MAIL_FROM_EMAIL:}") String senderEmail,
            @Value("${MAIL_FROM_NAME:MoveMate}") String senderName) {

        this.restClient = RestClient.create();
        this.apiKey = apiKey;
        this.senderEmail = senderEmail;
        this.senderName = senderName;
    }

    private void sendEmail(String toEmail, String subject, String body) {

        if (apiKey.isBlank() || senderEmail.isBlank()) {
            throw new IllegalStateException(
                    "Brevo API key or sender email is not configured."
            );
        }

        Map<String, Object> requestBody = Map.of(
                "sender", Map.of(
                        "name", senderName,
                        "email", senderEmail
                ),
                "to", List.of(
                        Map.of("email", toEmail)
                ),
                "subject", subject,
                "textContent", body
        );

        restClient.post()
                .uri(BREVO_URL)
                .header("api-key", apiKey)
                .contentType(MediaType.APPLICATION_JSON)
                .body(requestBody)
                .retrieve()
                .toBodilessEntity();
    }

    // Password Reset Mail
    public void sendPasswordResetEmail(String toEmail, String token) {

        String resetLink =
                "https://movemate-17bnee2q4-potlilakshmipathireddy.vercel.app/reset-password?token=" + token;

        String body =
                "Hello,\n\n"
                + "You requested to reset your password.\n\n"
                + "Click the link below:\n"
                + resetLink
                + "\n\nThis link is valid for 15 minutes."
                + "\n\nThank You.";

        sendEmail(toEmail, "Password Reset Request", body);
    }

    // Email Verification Mail
    public void sendVerificationEmail(String toEmail, String token) {

        String verificationLink ="https://movemate-17bnee2q4-potlilakshmipathireddy.vercel.app/verify?token=" + token;
q
        String body =
                "Hello,\n\n"
                + "Welcome to Sahara.\n\n"
                + "Please verify your email by clicking the link below:\n\n"
                + verificationLink
                + "\n\nThis link is valid for 24 hours."
                + "\n\nThank You.";

        sendEmail(toEmail, "Verify Your Email", body);
    }
}
