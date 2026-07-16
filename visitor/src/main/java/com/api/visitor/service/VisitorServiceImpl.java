package com.api.visitor.service;

import com.api.visitor.dto.request.VisitorRequestDTO;
import com.api.visitor.dto.response.UserResponseDTO;
import com.api.visitor.dto.response.VisitorResponseDTO;
import com.api.visitor.entity.User;
import com.api.visitor.entity.Visitor;
import com.api.visitor.exception.BadRequestException;
import com.api.visitor.exception.ResourceNotFoundException;
import com.api.visitor.repository.UserRepository;
import com.api.visitor.repository.VisitorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class VisitorServiceImpl implements VisitorService {

    private final VisitorRepository visitorRepository;
    private final UserRepository userRepository;

    @Override
    public VisitorResponseDTO addVisitor(Long userId, VisitorRequestDTO request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        Visitor visitor = mapToEntity(request);
        visitor.setStatus("Checked In");
        visitor.setCreatedBy(user);

        Visitor savedVisitor = visitorRepository.save(visitor);
        return mapToDTO(savedVisitor);
    }

    @Override
    public List<VisitorResponseDTO> getAllVisitors() {
        return visitorRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public VisitorResponseDTO getVisitorById(Long id) {
        Visitor visitor = visitorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Visitor not found with id: " + id));
        return mapToDTO(visitor);
    }

    @Override
    public List<VisitorResponseDTO> getVisitorsByUserId(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User not found with id: " + userId);
        }
        return visitorRepository.findByCreatedById(userId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public VisitorResponseDTO updateVisitor(Long visitorId, Long userId, VisitorRequestDTO request) {
        Visitor visitor = visitorRepository.findById(visitorId)
                .orElseThrow(() -> new ResourceNotFoundException("Visitor not found with id: " + visitorId));

        if (!visitor.getCreatedBy().getId().equals(userId)) {
            throw new BadRequestException("You don't have permission to update this visitor");
        }

        visitor.setVisitorName(request.getVisitorName());
        visitor.setMobileNumber(request.getMobileNumber());
        visitor.setEmail(request.getEmail());
        visitor.setAddress(request.getAddress());
        visitor.setPurpose(request.getPurpose());
        visitor.setHostName(request.getHostName());
        visitor.setDepartment(request.getDepartment());
        visitor.setVisitDate(request.getVisitDate());
        visitor.setCheckInTime(request.getCheckInTime());

        Visitor updatedVisitor = visitorRepository.save(visitor);
        return mapToDTO(updatedVisitor);
    }

    @Override
    public void deleteVisitor(Long visitorId, Long userId) {
        Visitor visitor = visitorRepository.findById(visitorId)
                .orElseThrow(() -> new ResourceNotFoundException("Visitor not found with id: " + visitorId));

        if (!visitor.getCreatedBy().getId().equals(userId)) {
            throw new BadRequestException("You don't have permission to delete this visitor");
        }

        visitorRepository.delete(visitor);
    }

    @Override
    public VisitorResponseDTO checkOutVisitor(Long visitorId) {
        Visitor visitor = visitorRepository.findById(visitorId)
                .orElseThrow(() -> new ResourceNotFoundException("Visitor not found with id: " + visitorId));

        if ("Checked Out".equals(visitor.getStatus())) {
            throw new BadRequestException("Visitor is already checked out");
        }

        visitor.setStatus("Checked Out");
        visitor.setCheckOutTime(LocalTime.now());

        Visitor updatedVisitor = visitorRepository.save(visitor);
        return mapToDTO(updatedVisitor);
    }

    @Override
    public List<VisitorResponseDTO> searchVisitorByName(String name) {
        return visitorRepository.searchByName(name).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<VisitorResponseDTO> filterByStatus(String status) {
        return visitorRepository.findByStatus(status).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<VisitorResponseDTO> filterByDepartment(String department) {
        return visitorRepository.findByDepartment(department).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    private Visitor mapToEntity(VisitorRequestDTO request) {
        Visitor visitor = new Visitor();
        visitor.setVisitorName(request.getVisitorName());
        visitor.setMobileNumber(request.getMobileNumber());
        visitor.setEmail(request.getEmail());
        visitor.setAddress(request.getAddress());
        visitor.setPurpose(request.getPurpose());
        visitor.setHostName(request.getHostName());
        visitor.setDepartment(request.getDepartment());
        visitor.setVisitDate(request.getVisitDate());
        visitor.setCheckInTime(request.getCheckInTime());
        return visitor;
    }

    private VisitorResponseDTO mapToDTO(Visitor visitor) {
        VisitorResponseDTO dto = new VisitorResponseDTO();
        dto.setId(visitor.getId());
        dto.setVisitorName(visitor.getVisitorName());
        dto.setMobileNumber(visitor.getMobileNumber());
        dto.setEmail(visitor.getEmail());
        dto.setAddress(visitor.getAddress());
        dto.setPurpose(visitor.getPurpose());
        dto.setHostName(visitor.getHostName());
        dto.setDepartment(visitor.getDepartment());
        dto.setVisitDate(visitor.getVisitDate());
        dto.setCheckInTime(visitor.getCheckInTime());
        dto.setCheckOutTime(visitor.getCheckOutTime());
        dto.setStatus(visitor.getStatus());

        UserResponseDTO userDTO = new UserResponseDTO(
                visitor.getCreatedBy().getId(),
                visitor.getCreatedBy().getName(),
                visitor.getCreatedBy().getEmail(),
                visitor.getCreatedBy().getRole()
        );
        dto.setCreatedBy(userDTO);

        return dto;
    }
}