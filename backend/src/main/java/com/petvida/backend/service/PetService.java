package com.petvida.backend.service;

import com.petvida.backend.dto.UserAuth;
import com.petvida.backend.model.Pet;
import com.petvida.backend.model.User;
import com.petvida.backend.repository.PetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;

@RequiredArgsConstructor

@Service
public class PetService {

    private final PetRepository petRepository;
    private final UserService userService;

    public Pet findById(Integer id) {
        Pet pet = petRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Pet não encontrado"));
        return pet;
    }

    public Pet createPet(Pet petAdd, UserAuth user) {
        checkPet(petAdd);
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
        checkPet(pet);
        Pet existingPet = petRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Pet não encontrado"));

        Boolean isOwner = existingPet.getUser().getId().equals(user.id());
        if (isOwner == false) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Este pet não pertence a este usuário");
        }

        existingPet.setName(pet.getName());
        existingPet.setSpecie(pet.getSpecie());
        existingPet.setGender(pet.getGender());
        existingPet.setRace(pet.getRace());
        existingPet.setWeight(pet.getWeight());
        existingPet.setDateOfBirth(pet.getDateOfBirth());
        existingPet.setObservation(pet.getObservation());
        existingPet.setCastrated(pet.getCastrated());

        return petRepository.save(existingPet);
    }

    public void deletePet(UserAuth user, Integer id) {
        Pet pet = petRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Pet não encontrado"
                ));

        Boolean isOwner = pet.getUser().getId().equals(user.id());
        if (isOwner == false) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Este pet não pertence a este usuário"
            );
        }
        petRepository.deleteById(id);
    }

    public List<Pet> findPetByUserId(Integer userId) {
        return petRepository.findPetByUserId(userId);
    }




    public List<Pet> getAllPets() {
        return petRepository.findAll();
    }

    public Pet upgradePetAdmin(Pet pet, Integer id) {
        checkPet(pet);
        Pet existingPet = petRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Pet não encontrado"));

        existingPet.setName(pet.getName());
        existingPet.setSpecie(pet.getSpecie());
        existingPet.setGender(pet.getGender());
        existingPet.setRace(pet.getRace());
        existingPet.setWeight(pet.getWeight());
        existingPet.setDateOfBirth(pet.getDateOfBirth());
        existingPet.setObservation(pet.getObservation());
        existingPet.setCastrated(pet.getCastrated());
        existingPet.setUpdatedAt(LocalDateTime.now());

        return petRepository.save(existingPet);
    }

    public void checkPet(Pet pet) {
        if (pet.getName() == null || pet.getName().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Nome do pet é obrigatório");
        }
        if (pet.getName().length() > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Nome do pet deve ter no máximo 100 caracteres");
        }
        if (pet.getSpecie() == null || (!pet.getSpecie().equals("Cachorro") && !pet.getSpecie().equals("Gato"))) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Espécie deve ser Cachorro ou Gato");
        }
        if (pet.getGender() == null || (!pet.getGender().equals("Macho") && !pet.getGender().equals("Fêmea"))) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Sexo deve ser Macho ou Fêmea");
        }
        if (pet.getRace() != null && pet.getRace().length() > 50) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Raça deve ter no máximo 50 caracteres");
        }
        if (pet.getWeight() != null && pet.getWeight() <= 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Peso deve ser maior que zero");
        }
        if (pet.getDateOfBirth() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Data de nascimento é obrigatória");
        }
        if (pet.getCastrated() == null) {
            pet.setCastrated(false);
        }
    }
}
