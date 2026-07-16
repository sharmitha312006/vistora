package com.api.visitor.controller;

import com.api.visitor.dto.request.LoginRequestDTO;
import com.api.visitor.dto.request.RegisterRequestDTO;
import com.api.visitor.dto.response.UserResponseDTO;
import com.api.visitor.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<UserResponseDTO> register(@Valid @RequestBody RegisterRequestDTO request) {
        UserResponseDTO response = authService.register(request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<UserResponseDTO> login(@Valid @RequestBody LoginRequestDTO request) {
        UserResponseDTO response = authService.login(request);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }
}