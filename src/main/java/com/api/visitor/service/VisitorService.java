package com.api.visitor.service;

import com.api.visitor.dto.request.VisitorRequestDTO;
import com.api.visitor.dto.response.VisitorResponseDTO;

import java.util.List;

public interface VisitorService {
    VisitorResponseDTO addVisitor(Long userId, VisitorRequestDTO request);
    List<VisitorResponseDTO> getAllVisitors();
    VisitorResponseDTO getVisitorById(Long id);
    List<VisitorResponseDTO> getVisitorsByUserId(Long userId);
    VisitorResponseDTO updateVisitor(Long visitorId, Long userId, VisitorRequestDTO request);
    void deleteVisitor(Long visitorId, Long userId);
    VisitorResponseDTO checkOutVisitor(Long visitorId);
    List<VisitorResponseDTO> searchVisitorByName(String name);
    List<VisitorResponseDTO> filterByStatus(String status);
    List<VisitorResponseDTO> filterByDepartment(String department);
}