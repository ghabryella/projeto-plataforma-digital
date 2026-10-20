package com.petvida.backend.repository;

import com.petvida.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Integer> {

    boolean existsByCpf(String cpf);

    boolean existsByEmail(String email);

    boolean existsByCadunico(String cadunico);

    boolean existsByPhone(String phone);


}
