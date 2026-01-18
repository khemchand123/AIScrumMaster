package com.aiscrum.backend.controller;

import com.aiscrum.backend.model.User;
import com.aiscrum.backend.payload.MessageResponse;
import com.aiscrum.backend.repository.UserRepository;
import com.aiscrum.backend.service.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/user")
public class UserController {
    @Autowired
    UserRepository userRepository;

    @GetMapping("/recipients")
    public ResponseEntity<?> getRecipients() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication()
                .getPrincipal();
        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new RuntimeException("Error: User not found."));
        return ResponseEntity.ok(user.getRecipientEmails());
    }

    @PostMapping("/recipients")
    public ResponseEntity<?> addRecipient(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        if (email == null || email.isEmpty()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Email is required"));
        }

        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication()
                .getPrincipal();
        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new RuntimeException("Error: User not found."));

        if (!user.getRecipientEmails().contains(email)) {
            user.getRecipientEmails().add(email);
            userRepository.save(user);
        }

        return ResponseEntity.ok(user.getRecipientEmails());
    }

    @DeleteMapping("/recipients")
    public ResponseEntity<?> removeRecipient(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication()
                .getPrincipal();
        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new RuntimeException("Error: User not found."));

        user.getRecipientEmails().remove(email);
        userRepository.save(user);

        return ResponseEntity.ok(user.getRecipientEmails());
    }
}
