package com.api.visitor.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class VisitorResponseDTO {
    private Long id;
    private String visitorName;
    private String mobileNumber;
    private String email;
    private String address;
    private String purpose;
    private String hostName;
    private String department;
    private LocalDate visitDate;
    private LocalTime checkInTime;
    private LocalTime checkOutTime;
    private String status;
    private UserResponseDTO createdBy;
}