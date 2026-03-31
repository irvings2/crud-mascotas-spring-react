package com.example.demo_docker.controllers;

import com.example.demo_docker.models.Mascota;
import com.example.demo_docker.repositories.MascotaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/mascotas")
@CrossOrigin(origins = "http://localhost:3000", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.DELETE, RequestMethod.PUT})
public class MascotaController {

    @Autowired
    private MascotaRepository repository;

    // Listar todas las mascotas
    @GetMapping
    public List<Mascota> listar() {
        return repository.findAll();
    }

    // Crear una nueva mascota
    @PostMapping
    public Mascota crear(@RequestBody Mascota mascota) {
        return repository.save(mascota);
    }

    // Obtener una mascota por ID
    @GetMapping("/{id}")
    public ResponseEntity<Mascota> obtenerPorId(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Eliminar una mascota
    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        repository.deleteById(id);
    }
}