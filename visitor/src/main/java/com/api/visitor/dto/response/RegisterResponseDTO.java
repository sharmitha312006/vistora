package com.api.visitor.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class RegisterResponseDTO {

    private Integer id;

    private String name;

    private String email;

    private String role;

    private String message;

}