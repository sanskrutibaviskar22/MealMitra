package com.tiffinwala.Repository;



import com.tiffinwala.Entity.Homemaker;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface HomemakerRepository extends JpaRepository<Homemaker, Long> {
    Optional<Homemaker> findByUserEmail(String email);

}