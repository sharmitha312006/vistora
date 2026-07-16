package com.api.visitor.repository;

import com.api.visitor.entity.Visitor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface VisitorRepository extends JpaRepository<Visitor, Long> {
    List<Visitor> findByCreatedById(Long userId);
    List<Visitor> findByDepartment(String department);
    List<Visitor> findByStatus(String status);
    
    @Query("SELECT v FROM Visitor v WHERE LOWER(v.visitorName) LIKE LOWER(CONCAT('%', :name, '%'))")
    List<Visitor> searchByName(@Param("name") String name);
}