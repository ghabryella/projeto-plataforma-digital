package com.petvida.backend.controller;

import com.petvida.backend.dto.UserAuth;
import com.petvida.backend.model.Pet;
import com.petvida.backend.service.PetService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor

@RestController
@RequestMapping("/pets")

public class PetController {

    private final PetService petService;

    @PostMapping
    ResponseEntity<Pet> createPet(@AuthenticationPrincipal UserAuth user, @RequestBody Pet petAdd) {
        Pet petCreated = petService.createPet(petAdd, user);
        return ResponseEntity.ok(petCreated);
    }

    @GetMapping
    List<Pet> getPet(@AuthenticationPrincipal UserAuth user) {
        return petService.getPet(user);
    }

    @PutMapping("/{id}")
    Pet upgradePet(@AuthenticationPrincipal UserAuth user, @RequestBody Pet pet, @PathVariable Integer id) {
        return petService.upgradePet(user, pet, id);
    }

    @DeleteMapping("/{id}")
    void deletePet(@AuthenticationPrincipal UserAuth user, @PathVariable Integer id) {
        petService.deletePet(user, id);
    }

}

