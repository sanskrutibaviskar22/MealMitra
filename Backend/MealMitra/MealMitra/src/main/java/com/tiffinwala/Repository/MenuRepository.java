package com.tiffinwala.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.tiffinwala.Entity.Menu;

import java.time.LocalDateTime;          // ✅ ADDED
import java.util.List;

@Repository
public interface MenuRepository extends JpaRepository<Menu, Long> {

    // ❗ EXISTING (unchanged)
    List<Menu> findByHomemakerId(Long homemakerId);

    // ✅ ADDED: fetch only valid (non-expired) meals
    List<Menu> findByCreatedAtAfter(LocalDateTime time);

    // ✅ ADDED: delete expired meals (older than 12 hours)
    void deleteByCreatedAtBefore(LocalDateTime time);
}
