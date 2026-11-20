package com.petvida.backend.service;

import com.petvida.backend.dto.UserAuth;
import com.petvida.backend.model.Pet;
import com.petvida.backend.model.User;
import com.petvida.backend.repository.PetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@RequiredArgsConstructor

@Service
public class PetService {

    private final PetRepository petRepository;
    private final UserService userService;

    public Pet findById(Integer id) {
        Pet pet = petRepository.findById(id).orElseThrow(() -> new RuntimeException("Pet não encontrado"));
        return pet;
    }

    public Pet createPet(Pet petAdd, UserAuth user) {
        User userPet = userService.findById(user.id());
        petAdd.setUser(userPet);
        petAdd.setCreatedAt(LocalDateTime.now());
        petAdd.setUpdatedAt(LocalDateTime.now());
        Pet pet = petRepository.save(petAdd);
        return pet;
    }

    public List<Pet> getPet(UserAuth user) {
        List<Pet> listedPet = petRepository.findPetByUserId(user.id());
        return listedPet;
    }

    public Pet upgradePet(UserAuth user, Pet pet, Integer id) {
        Optional<Pet> updatedPet = petRepository.findById(id);

        if (updatedPet.isPresent()) {

            Boolean isOwner = pet.getUser().getId() == user.id();
            if (isOwner == false) {
                throw new RuntimeException("Este pet não pertence a este usuário");
            }

            Pet existingPet = updatedPet.get();

            existingPet.setName(pet.getName());
            existingPet.setSpecie(pet.getSpecie());
            existingPet.setGender(pet.getGender());
            existingPet.setRace(pet.getRace());
            existingPet.setWeight(pet.getWeight());
            existingPet.setDateOfBirth(pet.getDateOfBirth());
            existingPet.setObservation(pet.getObservation());
            existingPet.setCastrated(pet.getCastrated());

            if (pet.getUser() != null) {
                existingPet.setUser(pet.getUser());
            }
            return petRepository.save(existingPet);
        } else {
            return null;

        }
    }

    public void deletePet(UserAuth user, Integer id) {
        Optional<Pet> pet = petRepository.findById(id);

        if (pet.isPresent()) {

            Boolean isOwner = pet.get().getUser().getId() == user.id();
            if (isOwner == false) {
                throw new RuntimeException("Este pet não pertence a este usuário");
            }
            petRepository.deleteById(id);
        }

    }

    public List<Pet> findPetByUserId(Integer userId) {
        return petRepository.findPetByUserId(userId);
    }
}
