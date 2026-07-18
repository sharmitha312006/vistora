package com.api.visitor.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class VisitorRequestDTO {

    @NotBlank(message = "Visitor name is required")
    private String visitorName;

    @NotBlank(message = "Mobile number is required")
    private String mobileNumber;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Address is required")
    private String address;

    @NotBlank(message = "Purpose is required")
    private String purpose;

    @NotBlank(message = "Host name is required")
    private String hostName;

    @NotBlank(message = "Department is required")
    private String department;

    @NotNull(message = "Visit date is required")
    private LocalDate visitDate;

    @NotNull(message = "Check-in time is required")
    private LocalTime checkInTime;

}