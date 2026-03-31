package com.example.demo_docker.repositories;

import com.example.demo_docker.models.Mascota;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MascotaRepository extends JpaRepository<Mascota, Long> {
    // Aquí ya tienes métodos como save(), findAll(), findById(), deleteById(), etc.
}