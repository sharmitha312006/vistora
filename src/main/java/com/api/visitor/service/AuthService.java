package com.api.visitor.service;

import com.api.visitor.dto.request.LoginRequestDTO;
import com.api.visitor.dto.request.RegisterRequestDTO;
import com.api.visitor.dto.response.UserResponseDTO;

public interface AuthService {
    UserResponseDTO register(RegisterRequestDTO request);
    UserResponseDTO login(LoginRequestDTO request);
}