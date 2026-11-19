package com.petvida.backend.repository;

import com.petvida.backend.model.Pet;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface PetRepository extends JpaRepository<Pet, Integer> {

    @Query(
            value = "SELECT * FROM pets WHERE user_id = :userId",
            nativeQuery = true
    )
    List<Pet> findPetByUserId(
            @Param("userId") Integer userId
    );


}
