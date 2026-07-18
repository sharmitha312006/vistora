package com.api.visitor.controller;

import com.api.visitor.dto.request.VisitorRequestDTO;
import com.api.visitor.dto.response.VisitorResponseDTO;
import com.api.visitor.service.VisitorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/visitors")
@RequiredArgsConstructor
public class VisitorController {

    private final VisitorService visitorService;

    @PostMapping("/{userId}")
    public ResponseEntity<VisitorResponseDTO> addVisitor(@PathVariable Long userId,
                                                         @Valid @RequestBody VisitorRequestDTO request) {
        VisitorResponseDTO response = visitorService.addVisitor(userId, request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<VisitorResponseDTO>> getAllVisitors() {
        return new ResponseEntity<>(visitorService.getAllVisitors(), HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<VisitorResponseDTO> getVisitorById(@PathVariable Long id) {
        return new ResponseEntity<>(visitorService.getVisitorById(id), HttpStatus.OK);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<VisitorResponseDTO>> getVisitorsByUserId(@PathVariable Long userId) {
        return new ResponseEntity<>(visitorService.getVisitorsByUserId(userId), HttpStatus.OK);
    }

    @PutMapping("/{visitorId}/user/{userId}")
    public ResponseEntity<VisitorResponseDTO> updateVisitor(@PathVariable Long visitorId,
                                                            @PathVariable Long userId,
                                                            @Valid @RequestBody VisitorRequestDTO request) {
        return new ResponseEntity<>(visitorService.updateVisitor(visitorId, userId, request), HttpStatus.OK);
    }

    @DeleteMapping("/{visitorId}/user/{userId}")
    public ResponseEntity<String> deleteVisitor(@PathVariable Long visitorId, @PathVariable Long userId) {
        visitorService.deleteVisitor(visitorId, userId);
        return new ResponseEntity<>("Visitor deleted successfully", HttpStatus.OK);
    }

    @PutMapping("/checkout/{visitorId}")
    public ResponseEntity<VisitorResponseDTO> checkOutVisitor(@PathVariable Long visitorId) {
        return new ResponseEntity<>(visitorService.checkOutVisitor(visitorId), HttpStatus.OK);
    }

    @GetMapping("/search")
    public ResponseEntity<List<VisitorResponseDTO>> searchVisitorByName(@RequestParam("name") String name) {
        return new ResponseEntity<>(visitorService.searchVisitorByName(name), HttpStatus.OK);
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<VisitorResponseDTO>> filterByStatus(@PathVariable String status) {
        return new ResponseEntity<>(visitorService.filterByStatus(status), HttpStatus.OK);
    }

    @GetMapping("/department/{department}")
    public ResponseEntity<List<VisitorResponseDTO>> filterByDepartment(@PathVariable String department) {
        return new ResponseEntity<>(visitorService.filterByDepartment(department), HttpStatus.OK);
    }
}